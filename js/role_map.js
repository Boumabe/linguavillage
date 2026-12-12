// LinguaVillage — role_map.js
// Carte des rôles : 3 zones, chaque personnage = un niveau, 4 paliers par niveau
// (découvrir → comprendre → construire → parler). Remplace l'ancien village.
// Écran : #screen-roles. Compatibilité : goVillage() ouvre cette carte.
// ================================================================
(function () {
'use strict';
var D = window.LV_ROLES, DEF = D.DEF, SCREEN = 'screen-roles';
function $(i) { return document.getElementById(i); }
function stars(n) { return '★'.repeat(n) + '☆'.repeat(3 - n); }

function render() {
  var wrap = $('rmWrap'); if (!wrap) return;
  var nlg = D.nl(), L = D.UI[nlg], tx = D.x, goal = null, html = '', idx = 0;
  var total = D.ORDER.length * D.NPAL;
  html += '<div class="rm-head"><b>' + L.title + '</b><span>' + L.sub + '</span><div class="rm-sums"><span class="rm-sum">' + tx('level') + ' : ' + tx(D.levelKey()) + '</span><span class="rm-sum">' + D.stepsDone() + '/' + total + ' ' + tx('steps') + '</span></div></div>';
  D.ZONES.forEach(function (z, zi) {
    html += '<div class="rm-zone">' + tx('zone') + ' ' + (zi + 1) + ' · ' + tx(z.k) + '</div><div class="rm-path">';
    z.ids.forEach(function (id) {
      var d = DEF[id], un = D.unlocked(id), done = 0, sum = 0, k;
      for (k = 0; k < D.NPAL; k++) { var p = D.palier(id, k); if (p.s >= 1) done++; sum += p.s; }
      var st = !un ? 'lock' : (D.roleDone(id) ? 'done' : 'open');
      if (!goal && st === 'open') goal = id;
      var side = idx++ % 2 ? 'r' : 'l';
      var prev = D.ORDER[D.ORDER.indexOf(id) - 1];
      var chips = '';
      for (k = 0; k < D.NPAL; k++) {
        var pu = D.palUnlocked(id, k), ps = D.palier(id, k).s;
        chips += '<button type="button" class="rm-chip ' + (ps >= 1 ? 'done' : pu ? 'open' : 'lock') + '" data-id="' + id + '" data-k="' + k + '"' + (pu ? '' : ' disabled') + '><i>' + (ps >= 1 ? '★'.repeat(ps) : (k + 1)) + '</i><span>' + tx('pal' + (k + 1)) + '</span></button>';
      }
      html += '<div class="rm-node rm-' + st + (id === goal ? ' rm-next' : '') + ' ' + side + '" style="--c:' + d.color + '">' +
        '<button type="button" class="rm-main" data-id="' + id + '"><span class="rm-badge">' + (st === 'lock' ? '🔒' : d.emoji) + '</span><span class="rm-info"><b>' + d.role[nlg] + '</b><small>' + d.place[nlg] + '</small>' +
        (st === 'lock' ? '<em>' + L.locked + ' ' + DEF[prev].role[nlg] + '</em>' : '<span class="rm-stars">' + stars(Math.floor(sum / D.NPAL + .001)) + ' · ' + done + '/' + D.NPAL + '</span>') + '</span></button>' +
        '<div class="rm-chips">' + chips + '</div></div>';
    });
    html += '</div>';
  });
  wrap.innerHTML = html;
  [].forEach.call(wrap.querySelectorAll('.rm-main'), function (b) {
    b.onclick = function () {
      var node = b.parentNode;
      if (node.classList.contains('rm-lock')) { node.classList.remove('shake'); void node.offsetWidth; node.classList.add('shake'); return; }
      if (window.LV_ROLE) LV_ROLE.play(b.dataset.id, null);
    };
  });
  [].forEach.call(wrap.querySelectorAll('.rm-chip'), function (b) { b.onclick = function () { if (window.LV_ROLE) LV_ROLE.play(b.dataset.id, +b.dataset.k); }; });
  var xp = $('hudXP'); if (xp && window.S) xp.textContent = (S.xp || 0) + ' XP';
}
function labelMenu() {
  var L = D.UI[D.nl()], a = $('mb-role'), b = $('mb-role-d');
  if (a) a.textContent = ({ fr: 'Village', en: 'Village', es: 'Pueblo', ht: 'Vilaj' })[D.nl()];
  if (b) b.textContent = L.menud;
}
// Compatibilité avec tout le code qui appelait l'ancien village
window.goVillage = function () { if (typeof showScreen === 'function') showScreen(SCREEN); };

function init() {
  if (window.LV && LV.on) LV.on('screen', function (d) { if (d.id === SCREEN) render(); if (d.id === 'screen-menu') labelMenu(); });
  document.addEventListener('DOMContentLoaded', labelMenu);
  labelMenu();
}
init();
window.LV_ROLEMAP = { render: render };
})();
