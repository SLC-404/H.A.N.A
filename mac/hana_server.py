#!/usr/bin/env python3
"""HANA · servidor local.

Sirve la app en http://localhost:8787 y guarda tus registros en una base
SQLite (por defecto ~/HANA/datos/hana.db). Sólo usa la biblioteca estándar
de Python: no hay nada que instalar.

  python3 mac/hana_server.py            # arranca
  HANA_DATOS=/otra/carpeta python3 ...  # cambia dónde vive la base
  HANA_PUERTO=8787                      # cambia el puerto

La base de datos NUNCA está dentro del repositorio (que es público).
"""
import json
import os
import re
import sqlite3
import sys
import threading
from contextlib import contextmanager
from datetime import date, datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

APP_DIR = Path(__file__).resolve().parent.parent
DATOS = Path(os.environ.get("HANA_DATOS", Path.home() / "HANA" / "datos")).expanduser()
DB_PATH = DATOS / "hana.db"
RESPALDOS = DATOS / "respaldos"
PUERTO = int(os.environ.get("HANA_PUERTO", "8787"))
MAX_RESPALDOS = 30
MAX_BODY = 5 * 1024 * 1024
HOSTS_OK = {f"localhost:{PUERTO}", f"127.0.0.1:{PUERTO}"}

# tabla de la API -> (tabla SQL, columna llave)
TABLAS = {
    "registros": ("registros", "fecha"),
    "semanas": ("semanas", "lunes"),
    "habitos": ("habitos", "fecha"),
    "proyectos": ("proyectos", "clave"),
}
ID_OK = re.compile(r"^[A-Za-z0-9_\-]{1,40}$")

ESQUEMA = """
PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS registros (fecha TEXT PRIMARY KEY, datos TEXT NOT NULL, actualizado TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS semanas   (lunes TEXT PRIMARY KEY, datos TEXT NOT NULL, actualizado TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS habitos   (fecha TEXT PRIMARY KEY, datos TEXT NOT NULL, actualizado TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS proyectos (clave TEXT PRIMARY KEY, datos TEXT NOT NULL, actualizado TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS meta      (clave TEXT PRIMARY KEY, valor TEXT);

-- Vistas para consultar con SQL sin pelearte con el JSON
DROP VIEW IF EXISTS v_habitos;
CREATE VIEW v_habitos AS
  SELECT h.fecha, j.key AS habito,
         CASE j.value WHEN 1 THEN 'hecho' WHEN 0 THEN 'no' ELSE 'sin marcar' END AS estado
  FROM habitos h, json_each(h.datos) j
  WHERE j.key NOT LIKE '%#%';
DROP VIEW IF EXISTS v_habito_valores;
CREATE VIEW v_habito_valores AS
  SELECT h.fecha, substr(j.key, 1, instr(j.key, '#') - 1) AS habito,
         substr(j.key, instr(j.key, '#') + 1) AS campo, j.value AS valor
  FROM habitos h, json_each(h.datos) j
  WHERE j.key LIKE '%#%';
DROP VIEW IF EXISTS v_repeticiones;
CREATE VIEW v_repeticiones AS
  SELECT r.fecha, j.key AS ejercicio, j.value AS reps
  FROM registros r, json_each(r.datos, '$.reps') j;
DROP VIEW IF EXISTS v_dia;
CREATE VIEW v_dia AS
  SELECT fecha,
         json_extract(datos, '$.energia') AS energia,
         json_extract(datos, '$.espinillas') AS espinillas,
         json_extract(datos, '$.hombro') AS hombro,
         json_extract(datos, '$.pesoBarra') AS peso_barra,
         json_extract(datos, '$.notas') AS notas
  FROM registros;
DROP VIEW IF EXISTS v_medidas;
CREATE VIEW v_medidas AS
  SELECT lunes,
         json_extract(datos, '$.peso') AS peso, json_extract(datos, '$.cintura') AS cintura,
         json_extract(datos, '$.brazo') AS brazo, json_extract(datos, '$.pecho') AS pecho,
         json_extract(datos, '$.muslo') AS muslo, json_extract(datos, '$.banca') AS banca,
         json_extract(datos, '$.barra') AS barra, json_extract(datos, '$.aguante') AS aguante
  FROM semanas;
DROP VIEW IF EXISTS v_tareas;
CREATE VIEW v_tareas AS
  SELECT j.key AS tarea, json_extract(j.value, '$.s') AS estado, json_extract(j.value, '$.f') AS fecha
  FROM proyectos p, json_each(p.datos, '$.st') j
  WHERE p.clave = 'estado';
"""

_lock = threading.Lock()


def conectar():
    DATOS.mkdir(parents=True, exist_ok=True)
    con = sqlite3.connect(DB_PATH, timeout=10)
    con.row_factory = sqlite3.Row
    return con


@contextmanager
def db():
    """Conexión con commit al final y cierre garantizado."""
    with _lock:
        con = conectar()
        try:
            yield con
            con.commit()
        finally:
            con.close()


def iniciar_db():
    with db() as con:
        con.executescript(ESQUEMA)


def ahora():
    return datetime.now().isoformat(timespec="seconds")


def respaldo_diario():
    """Una copia por día en datos/respaldos; conserva las últimas 30."""
    try:
        RESPALDOS.mkdir(parents=True, exist_ok=True)
        destino = RESPALDOS / f"hana-{date.today().isoformat()}.db"
        if destino.exists() or not DB_PATH.exists():
            return
        with db() as src:
            dst = sqlite3.connect(destino)
            try:
                src.backup(dst)
            finally:
                dst.close()
        viejos = sorted(RESPALDOS.glob("hana-*.db"))[:-MAX_RESPALDOS]
        for f in viejos:
            f.unlink(missing_ok=True)
    except Exception as e:  # un respaldo fallido no debe tumbar la app
        print(f"[HANA] respaldo falló: {e}", file=sys.stderr)


def leer_estado():
    out = {"logs": {}, "weeks": {}, "habits": {}, "proj": {}}
    with db() as con:
        for row in con.execute("SELECT fecha, datos FROM registros"):
            out["logs"][row["fecha"]] = json.loads(row["datos"])
        for row in con.execute("SELECT lunes, datos FROM semanas"):
            out["weeks"][row["lunes"]] = json.loads(row["datos"])
        for row in con.execute("SELECT fecha, datos FROM habitos"):
            out["habits"][row["fecha"]] = json.loads(row["datos"])
        row = con.execute("SELECT datos FROM proyectos WHERE clave='estado'").fetchone()
        if row:
            out["proj"] = json.loads(row["datos"])
    return out


def guardar(api, ident, valor):
    tabla, llave = TABLAS[api]
    with db() as con:
        if valor is None:
            con.execute(f"DELETE FROM {tabla} WHERE {llave}=?", (ident,))
        else:
            con.execute(
                f"INSERT INTO {tabla} ({llave}, datos, actualizado) VALUES (?,?,?) "
                f"ON CONFLICT({llave}) DO UPDATE SET datos=excluded.datos, actualizado=excluded.actualizado",
                (ident, json.dumps(valor, ensure_ascii=False), ahora()),
            )


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=str(APP_DIR), **kw)

    def log_message(self, fmt, *args):  # silencioso salvo errores
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _host_ok(self):
        return self.headers.get("Host", "") in HOSTS_OK

    def _json(self, code, obj):
        body = json.dumps(obj, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if not self._host_ok():
            return self._json(403, {"error": "host"})
        ruta = self.path.split("?")[0]
        if ruta == "/api/ping":
            return self._json(200, {"ok": True, "db": str(DB_PATH)})
        if ruta == "/api/estado":
            return self._json(200, leer_estado())
        if ruta.startswith("/api/"):
            return self._json(404, {"error": "no existe"})
        # no servir archivos ocultos ni la carpeta .git
        if any(p.startswith(".") for p in ruta.split("/") if p):
            return self._json(404, {"error": "no existe"})
        return super().do_GET()

    def do_PUT(self):
        if not self._host_ok():
            return self._json(403, {"error": "host"})
        origen = self.headers.get("Origin")
        if origen and origen.split("//")[-1] not in HOSTS_OK:
            return self._json(403, {"error": "origen"})
        partes = self.path.split("?")[0].strip("/").split("/")
        if len(partes) != 3 or partes[0] != "api" or partes[1] not in TABLAS or not ID_OK.match(partes[2]):
            return self._json(404, {"error": "ruta"})
        largo = int(self.headers.get("Content-Length") or 0)
        if largo <= 0 or largo > MAX_BODY:
            return self._json(413, {"error": "tamaño"})
        try:
            valor = json.loads(self.rfile.read(largo))
        except ValueError:
            return self._json(400, {"error": "json"})
        if valor is not None and not isinstance(valor, dict):
            return self._json(400, {"error": "debe ser objeto"})
        guardar(partes[1], partes[2], valor)
        respaldo_diario()
        return self._json(200, {"ok": True})


def main():
    iniciar_db()
    respaldo_diario()
    srv = ThreadingHTTPServer(("127.0.0.1", PUERTO), Handler)
    print(f"[HANA] http://localhost:{PUERTO}  ·  base: {DB_PATH}", flush=True)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
