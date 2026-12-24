#!/bin/bash
# HANA · instalador para Mac (se corre una sola vez; repetirlo es seguro).
#   - Servidor local que arranca solo (LaunchAgent com.hana.servidor)
#   - HANA se abre sola al iniciar sesión (LaunchAgent com.hana.abrir)
#   - Ícono "HANA" en el escritorio
# Tus datos quedan en ~/HANA/datos (fuera del repositorio).
set -euo pipefail

SILENCIOSO=0; [[ "${1:-}" == "--silencioso" ]] && SILENCIOSO=1
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BASE="$HOME/HANA"
DATOS="$BASE/datos"
LOGS="$BASE/logs"
LA="$HOME/Library/LaunchAgents"
PY="/usr/bin/python3"
UIDN="$(id -u)"
say(){ [[ $SILENCIOSO == 1 ]] || echo "$@"; }

[[ "$(uname)" == "Darwin" ]] || { echo "Este instalador es para macOS."; exit 1; }
case "$REPO/" in
  "$HOME/Documents/"*|"$HOME/Desktop/"*|"$HOME/Downloads/"*|"$HOME/Library/Mobile Documents/"*)
    echo "⚠️  El repo está en $REPO"
    echo "   macOS no deja que el servidor en segundo plano lea Documentos, Escritorio, Descargas ni iCloud."
    echo "   Clónalo en ~/HANA/app e instala desde ahí:"
    echo "   mkdir -p ~/HANA && git clone https://github.com/SLC-404/H.A.N.A.git ~/HANA/app && bash ~/HANA/app/mac/instalar.sh"
    exit 1;;
esac
if ! "$PY" -c 'import sqlite3, json; sqlite3.connect(":memory:").execute("select json(1)")' >/dev/null 2>&1; then
  echo "Falta Python 3 con SQLite. Instala las herramientas de Apple con:  xcode-select --install"; exit 1
fi

say "→ Carpetas de datos en $DATOS"
mkdir -p "$DATOS/respaldos" "$LOGS" "$LA"
git -C "$REPO" config core.fileMode false 2>/dev/null || true
chmod +x "$REPO/mac/"*.sh

say "→ Servidor local (arranca solo)"
cat > "$LA/com.hana.servidor.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>com.hana.servidor</string>
  <key>ProgramArguments</key><array><string>$PY</string><string>$REPO/mac/hana_server.py</string></array>
  <key>EnvironmentVariables</key><dict><key>HANA_DATOS</key><string>$DATOS</string></dict>
  <key>RunAtLoad</key><true/>
  <key>KeepAlive</key><true/>
  <key>StandardOutPath</key><string>$LOGS/servidor.log</string>
  <key>StandardErrorPath</key><string>$LOGS/servidor.log</string>
</dict></plist>
PLIST

say "→ Abrir HANA al iniciar sesión"
cat > "$LA/com.hana.abrir.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>com.hana.abrir</string>
  <key>ProgramArguments</key><array><string>/bin/bash</string><string>$REPO/mac/abrir.sh</string></array>
  <key>RunAtLoad</key><true/>
  <key>StandardOutPath</key><string>$LOGS/abrir.log</string>
  <key>StandardErrorPath</key><string>$LOGS/abrir.log</string>
</dict></plist>
PLIST

launchctl bootout "gui/$UIDN/com.hana.servidor" 2>/dev/null || true
launchctl bootstrap "gui/$UIDN" "$LA/com.hana.servidor.plist"
# El de "abrir" se registra para el próximo inicio de sesión sin abrir nada ahora.
launchctl bootout "gui/$UIDN/com.hana.abrir" 2>/dev/null || true

say "→ Ícono HANA en el escritorio"
APP="$HOME/Desktop/HANA.app"
TMP="$(mktemp -d)"
osacompile -o "$TMP/HANA.app" -e "do shell script \"/bin/bash '$REPO/mac/abrir.sh' >> '$LOGS/abrir.log' 2>&1 &\""
ICONSET="$TMP/hana.iconset"; mkdir -p "$ICONSET"
SRC="$REPO/icons/hana-1024.png"
for s in 16 32 128 256 512; do
  sips -z $s $s "$SRC" --out "$ICONSET/icon_${s}x${s}.png" >/dev/null
  d=$((s*2)); sips -z $d $d "$SRC" --out "$ICONSET/icon_${s}x${s}@2x.png" >/dev/null
done
iconutil -c icns "$ICONSET" -o "$TMP/HANA.app/Contents/Resources/applet.icns"
if [[ -d "$APP" ]]; then mv "$APP" "$TMP/HANA-anterior.app"; fi
mv "$TMP/HANA.app" "$APP"
touch "$APP"

say ""
say "✅ HANA instalada."
say "   Datos:      $DATOS/hana.db (respaldo diario en $DATOS/respaldos)"
say "   Ícono:      escritorio → HANA"
say "   Al prender: se abre sola en Brave (o en tu navegador si no tienes Brave)"
if [[ $SILENCIOSO == 0 ]]; then
  say "→ Abriendo HANA…"
  /bin/bash "$REPO/mac/abrir.sh" >> "$LOGS/abrir.log" 2>&1 &
fi
