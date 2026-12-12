#!/bin/bash
# LinguaVillage — installe le système des rôles et retire l'ancien village
set -e
git rm -f --ignore-unmatch js/village_3d.js js/citizens.js js/ambient_dialogue.js
python3 tools/make_sw.py
git add -A
git commit -m "LinguaVillage : l'ancien village est remplacé par les 6 rôles (niveaux)" || true
echo "✅ Terminé. Lance maintenant :  git push"
