// LinguaVillage — role_map.js
// Carte des rôles (remplace l'ancien village) : chaque personnage = un niveau à conquérir.
// Écran : #screen-roles. Compatibilité : goVillage() ouvre cette carte (anciens boutons, ?go=village, etc.).
// ================================================================
(function () {
'use strict';
var D = window.LV_ROLES, DEF = D.DEF, SCREEN = 'screen-roles';
function $(i) { return document.getElementById(i); }
function stars(n) { return '★'.repeat(n) + '☆'.repeat(3 - n); }

function render() {
  var wrap = $('rmWrap'); if (!wrap) return;
  var nlg = D.nl(), L = D.UI[nlg], goal = null, html = '';
  html += '<div class="rm-head"><b>' + L.title + '</b><span>' + L.sub + '</span><div class="rm-sum">⭐ ' + D.totalStars() + '/' + (D.ORDER.length * 3) + ' ' + L.stars + '</div></div><div class="rm-path">';
  D.ORDER.forEach(function (id, i) {
    var d = DEF[id], p = D.prog(id), un = D.unlocked(id), st = p.stars >= 1 ? 'done' : (un ? 'open' : 'lock');
    if (!goal && st === 'open') goal = id;
    html += '<button type="button" class="rm-node rm-' + st + (id === goal ? ' rm-next' : '') + ' ' + (i % 2 ? 'r' : 'l') + '" data-id="' + id + '" style="--c:' + d.color + '">' +
      '<span class="rm-badge">' + (st === 'lock' ? '🔒' : d.emoji) + '</span><span class="rm-info"><b>' + d.role[nlg] + '</b><small>' + d.place[nlg] + '</small>' +
      (st === 'lock' ? '<em>' + L.locked + ' ' + DEF[D.ORDER[i - 1]].role[nlg] + '</em>' : '<span class="rm-stars">' + stars(p.stars) + '</span>' + (id === goal ? '<em>' + L.go + ' ▶</em>' : '')) +
      '</span></button>';
  });
  html += '</div>';
  wrap.innerHTML = html;
  [].forEach.call(wrap.querySelectorAll('.rm-node'), function (b) {
    b.onclick = function () {
      if (b.classList.contains('rm-lock')) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); return; }
      if (window.LV_ROLE) LV_ROLE.play(b.dataset.id);
    };
  });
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
