#!/bin/bash
# LinguaVillage — Lot 4 : passé, futur proche, vouloir/pouvoir, « vous », mois, saisons, conversations à trois répliques
set -e
rm -f linguavillage-*.zip
python3 tools/make_sw.py
git add -A
git commit -m "Lot 4 : 39 unités, 520 phrases, conversations à trois répliques" || true
echo "✅ Terminé. Lance maintenant :  git push"
