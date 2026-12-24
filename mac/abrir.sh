#!/bin/bash
# HANA · abrir: baja actualizaciones, se asegura de que el servidor esté vivo
# y abre la app. Lo usan el ícono del escritorio y el inicio de sesión.
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
URL="http://localhost:8787/"
UIDN="$(id -u)"
echo "[$(date '+%F %T')] abrir"

# 1) Actualizaciones (si no hay internet, sigue con lo que hay)
if [[ -d "$REPO/.git" ]]; then
  # El instalador da permiso de ejecución a los scripts: que Git no lo cuente como cambio local.
  git -C "$REPO" config core.fileMode false 2>/dev/null
  ANTES="$(git -C "$REPO" rev-parse HEAD 2>/dev/null)"
  if GIT_HTTP_LOW_SPEED_LIMIT=1000 GIT_HTTP_LOW_SPEED_TIME=8 GIT_TERMINAL_PROMPT=0 \
     git -C "$REPO" fetch --quiet origin main 2>/dev/null; then
    if ! git -C "$REPO" merge --ff-only --quiet origin/main 2>/dev/null; then
      # El repo es sólo código (tus datos viven en ~/HANA/datos): se descartan cambios locales y se reintenta.
      echo "Cambios locales en el repo: los descarto y actualizo"
      git -C "$REPO" checkout -- . 2>/dev/null
      git -C "$REPO" merge --ff-only --quiet origin/main 2>/dev/null || echo "No se pudo actualizar"
    fi
  fi
  DESPUES="$(git -C "$REPO" rev-parse HEAD 2>/dev/null)"
  if [[ -n "$ANTES" && "$ANTES" != "$DESPUES" ]]; then
    echo "Actualizado: ${ANTES:0:7} → ${DESPUES:0:7}"
    CAMBIOS="$(git -C "$REPO" diff --name-only "$ANTES" "$DESPUES")"
    if grep -q '^mac/instalar.sh$' <<<"$CAMBIOS"; then
      /bin/bash "$REPO/mac/instalar.sh" --silencioso || true
    elif grep -q '^mac/' <<<"$CAMBIOS"; then
      launchctl kickstart -k "gui/$UIDN/com.hana.servidor" 2>/dev/null || true
    fi
  fi
fi

# 2) Servidor vivo (hasta ~10 s)
for i in $(seq 1 20); do
  curl -fs "${URL}api/ping" >/dev/null 2>&1 && break
  [[ $i == 4 ]] && launchctl kickstart "gui/$UIDN/com.hana.servidor" 2>/dev/null
  sleep 0.5
done

# 3) Abrir como app (ventana sin pestañas en Brave)
if [[ -d "/Applications/Brave Browser.app" || -d "$HOME/Applications/Brave Browser.app" ]]; then
  open -na "Brave Browser" --args --app="$URL"
else
  open "$URL"
fi
