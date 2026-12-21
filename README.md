# HANA

**Hoy Avanzo, Nunca Abandono.**

App personal: rutina deportiva (básquet y pesas) y rutina diaria, con registro y estadísticas.

- Instalar en iPhone: abrir en Safari → Compartir → "Agregar a pantalla de inicio".
- Funciona sin internet.
- Los registros se guardan en el celular, no en este repositorio.

## Cómo hacer cambios

1. Edita `src/src.html`. No edites `index.html` a mano.
2. Compila: `bash src/build.sh` (necesita Node y Python 3). Genera `index.html`.
3. Sube el número de `CACHE` en `sw.js` (por ejemplo `hana-v4` → `hana-v5`).
4. `git add . && git commit -m "..." && git push`

## Proyectos (Maestría, Finanzas, etc.)

- El plan de cada proyecto vive en `proyectos.js`: tareas con fecha, tareas que HANA acomoda sola, estudio de fin de semana y lecturas. Para cambiarlo no hace falta compilar: edita `proyectos.js` y sube el `CACHE` de `sw.js`.
- El repositorio es público: en `proyectos.js` va sólo el plan. Montos o datos personales se capturan dentro de la app.

## HANA en tu Mac (local, con SQLite)

Instalación (una sola vez, en la Terminal de la Mac):

```bash
mkdir -p ~/HANA && git clone https://github.com/SLC-404/H.A.N.A.git ~/HANA/app && bash ~/HANA/app/mac/instalar.sh
```

- Base de datos: `~/HANA/datos/hana.db` (fuera del repo). Respaldo diario en `~/HANA/datos/respaldos` (últimos 30).
- Servidor: `http://localhost:8787`, arranca solo al iniciar sesión.
- Ícono **HANA** en el escritorio: baja actualizaciones del repo, revisa el servidor y abre HANA en Brave como app.
- Consultas útiles: `sqlite3 ~/HANA/datos/hana.db "select * from v_habitos;"`. También existen las vistas `v_habito_valores`, `v_repeticiones`, `v_dia`, `v_medidas` y `v_tareas`.
- Desinstalar (no borra tus datos): `bash ~/HANA/app/mac/desinstalar.sh`
