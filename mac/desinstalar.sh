#!/bin/bash
# HANA · desinstalar: quita el arranque automático y el ícono.
# NO borra tus datos (~/HANA/datos) ni el repositorio.
UIDN="$(id -u)"
LA="$HOME/Library/LaunchAgents"
for a in com.hana.servidor com.hana.abrir; do
  launchctl bootout "gui/$UIDN/$a" 2>/dev/null || true
  rm -f "$LA/$a.plist"
done
rm -rf "$HOME/Desktop/HANA.app"
echo "HANA desinstalada. Tus datos siguen en ~/HANA/datos."
