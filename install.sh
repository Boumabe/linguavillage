#!/bin/bash
# LinguaVillage — paliers d'apprentissage + réponses libres + zone « Premiers pas »
set -e
python3 tools/make_sw.py
git add -A
git commit -m "Paliers (découvrir, comprendre, construire, parler), réponses libres, zone Premiers pas" || true
echo "✅ Terminé. Lance maintenant :  git push"
