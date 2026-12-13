#!/bin/bash
# LinguaVillage — programme de 11 unités + mémorisation espacée (phrases qui reviennent au bon moment)
set -e
rm -f linguavillage-*.zip
git rm -q -f --ignore-unmatch linguavillage-reconstruction.zip >/dev/null 2>&1 || true
python3 tools/make_sw.py
git add -A
git commit -m "Programme de 11 unités (168 phrases), mémorisation espacée, modes adaptatifs, 4 langues" || true
echo "✅ Terminé. Lance maintenant :  git push"
