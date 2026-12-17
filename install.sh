#!/bin/bash
# LinguaVillage — Moteur d'adaptation (phase gratuite) : réflexion, seconde chance, pièges surlignés, fatigue + sas, clôture ouverte, intention
set -e
rm -f linguavillage-*.zip
python3 tools/make_sw.py
git add -A
git commit -m "Moteur d'adaptation (phase gratuite)" || true
echo "✅ Terminé. Lance maintenant :  git push"
