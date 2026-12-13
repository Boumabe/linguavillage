#!/bin/bash
# LinguaVillage — Lot 1 : 6 nouvelles unités (famille, maison, vêtements, heure, temps, corps et santé)
set -e
git rm -q -f --ignore-unmatch legacy/assets/models/pharmacy.glb >/dev/null 2>&1 || true
rm -f linguavillage-*.zip
python3 tools/make_sw.py
git add -A
git commit -m "Lot 1 : 6 unités de plus (243 phrases, 17 unités)" || true
echo "✅ Terminé. Lance maintenant :  git push"
