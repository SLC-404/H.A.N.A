#!/usr/bin/env bash
# Compila HANA: src/src.html + Tailwind -> index.html (en la raíz del repo)
# Uso: bash src/build.sh   (desde la raíz del repo)
# Recuerda subir la versión de CACHE en sw.js (hana-vN -> hana-vN+1) en cada cambio.
set -euo pipefail
cd "$(dirname "$0")"
npx --yes tailwindcss@3.4.17 -i in.css -o /tmp/hana-tw.css --minify
python3 - <<'PY'
s = open('src.html', encoding='utf-8').read()
css = open('/tmp/hana-tw.css', encoding='utf-8').read()
assert s.count('/*TAILWIND*/') == 1, 'Falta el marcador /*TAILWIND*/ en src.html'
open('../index.html', 'w', encoding='utf-8').write(s.replace('/*TAILWIND*/', css))
print('OK -> index.html')
PY
