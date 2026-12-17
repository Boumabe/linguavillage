#!/bin/bash
# LinguaVillage — Lot 3 : 8 unités de plus + mini-conversations à deux répliques
set -e
rm -f linguavillage-*.zip
python3 tools/make_sw.py
git add -A
git commit -m "Lot 3 : 32 unités, 425 phrases, mini-conversations" || true
echo "✅ Terminé. Lance maintenant :  git push"
