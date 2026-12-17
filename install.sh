#!/bin/bash
# LinguaVillage — Lot 2 : 7 unités de plus (sensations, prix, restaurant, directions, métiers, actions, loisirs)
set -e
rm -f linguavillage-*.zip
python3 tools/make_sw.py
git add -A
git commit -m "Lot 2 : 24 unités, 339 phrases" || true
echo "✅ Terminé. Lance maintenant :  git push"
