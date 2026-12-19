#!/bin/bash
# LinguaVillage — Village vivant : habitants qui marchent et bavardent, accueil, « ça fait longtemps », prénom, panneau compact
set -e
rm -f linguavillage-*.zip
python3 tools/make_sw.py
git add -A
git commit -m "Village vivant : habitants, bavardage, accueil, absence, panneau compact" || true
echo "✅ Terminé. Lance maintenant :  git push"
