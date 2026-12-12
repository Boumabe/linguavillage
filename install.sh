#!/bin/bash
# LinguaVillage — reconstruction : démarrage en 1 geste, 4 onglets, ancien code archivé dans legacy/
set -e
mkdir -p legacy/js legacy/css legacy/assets/models
git show HEAD:index.html > legacy/index_old.html 2>/dev/null || true
keepjs=" core.js save.js sound.js pwa.js roles_data.js role_scene.js role_map.js lv_app.js "
for f in js/*.js; do b=$(basename "$f"); case "$keepjs" in *" $b "*) ;; *) git mv -f "$f" legacy/js/ 2>/dev/null || mv "$f" legacy/js/;; esac; done
for f in css/*.css; do b=$(basename "$f"); case "$b" in lv.css|role_scene.css) ;; *) git mv -f "$f" legacy/css/ 2>/dev/null || mv "$f" legacy/css/;; esac; done
usedm=" marketvendor baker waiter teacher officeworker busdriver marketshop bakerybuilding cafebuilding ecole mairie busstop "
for f in assets/models/*.glb; do b=$(basename "$f" .glb); case "$usedm" in *" $b "*) ;; *) git mv -f "$f" legacy/assets/models/ 2>/dev/null || mv "$f" legacy/assets/models/;; esac; done
for f in *.patch; do [ -f "$f" ] && (git mv -f "$f" legacy/ 2>/dev/null || mv "$f" legacy/); done
git rm -q -f --ignore-unmatch linguavillage-roles.zip linguavillage-paliers.zip >/dev/null 2>&1 || true
rm -f linguavillage-*.zip
python3 tools/make_sw.py
git add -A
git commit -m "Reconstruction : démarrage en 1 geste, 4 onglets, ancien code archivé dans legacy/" || true
echo "✅ Terminé. Lance maintenant :  git push"
