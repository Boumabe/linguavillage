// LinguaVillage — role_map.js
// Carte du village : 3 zones, 11 unités (un personnage = un lieu = un thème).
// La progression suit la MÉMOIRE (révisions espacées), pas le simple passage : chaque phrase revient au bon moment.
// Écran : #screen-roles. Compatibilité : goVillage() ouvre cette carte.
// ================================================================
(function () {
'use strict';
var D = window.LV_ROLES, DEF = D.DEF, SCREEN = 'screen-roles';
function $(i) { return document.getElementById(i); }
function stars(n) { return '★'.repeat(n) + '☆'.repeat(3 - n); }
function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }

function render() {
  var wrap = $('rmWrap'); if (!wrap) return;
  var nlg = D.nl(), L = D.UI[nlg], tx = D.x, tot = D.totals(), sg = D.suggest(), html = '';
  html += '<div class="rm-head"><b>' + L.title + '</b><span>' + L.sub + '</span><div class="rm-sums"><span class="rm-sum">' + tx('level') + ' : ' + tx(D.levelKey()) + '</span><span class="rm-sum">' + tot.mastered + '/' + tot.total + ' ' + tx('mastered') + '</span></div></div>';
  var S_ = window.S || {}, G_ = window.S_game || {}, hh = new Date().getHours(), dk = (function (d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); })(new Date());
  html += '<div class="rm-today"><div class="rm-tt">' + tx('today') + '</div><div class="rm-ts">' + tot.due + ' ' + tx('due') + ' · ' + tot.left + ' ' + tx('newn') + '</div>';
  if (S_.intent && hh >= S_.intent.h - 1 && hh <= S_.intent.h + 3 && G_.lastPlayDate !== dk) html += '<div class="rm-intent">🔔 ' + tx('intenttime') + ' ' + tx('cue' + S_.intent.cue) + ' → 2 min</div>';
  if (S_.breakUntil && S_.breakUntil > Date.now()) html += '<div class="rm-ts">🌿 ' + tx('onbreak') + '</div>';
  if (sg) html += '<button type="button" class="rm-cta" data-id="' + sg.id + '">▶ ' + tx('cont') + ' — ' + (DEF[sg.id].title ? DEF[sg.id].title[nlg] : DEF[sg.id].role[nlg]) + '</button>';
  else { var nd = D.dueLabel(D.nextDue()); html += '<div class="rm-ts">' + tx('allgood') + (nd ? ' · ' + tx('nextrev') + ' : ' + nd : '') + '</div>'; }
  html += '</div>';
  D.ZONES.forEach(function (z, zi) {
    html += '<div class="rm-zone">' + tx('zone') + ' ' + (zi + 1) + ' · ' + tx(z.k) + '</div><div class="rm-path">';
    z.ids.forEach(function (id, k) {
      var d = DEF[id], un = D.unlocked(id), s = D.stats(id), st = D.stars(id), state = !un ? 'lock' : (st >= 1 ? 'done' : 'open');
      var prev = D.ORDER[D.ORDER.indexOf(id) - 1];
      html += '<div class="rm-node rm-' + state + ' ' + (k % 2 ? 'r' : 'l') + '" style="--c:' + d.color + '"><button type="button" class="rm-main" data-id="' + id + '">' +
        '<span class="rm-badge">' + (un ? d.emoji : '🔒') + '</span><span class="rm-info"><b>' + (d.title ? d.title[nlg] : d.role[nlg]) + '</b><small>' + d.role[nlg] + ' · ' + d.place[nlg] + '</small>' +
        (un ? '<span class="rm-meter"><i style="width:' + pct(s.seen, s.n) + '%"></i><i class="m3" style="width:' + pct(s.b3, s.n) + '%"></i></span>' +
          '<span class="rm-meta"><span class="rm-stars">' + stars(st) + '</span>' + (s.due ? '<em>' + s.due + ' ' + tx('due') + '</em>' : '') + (s.unseen ? '<span>' + s.unseen + ' ' + tx('newn') + '</span>' : '') + (S_.open && S_.open.u === id ? '<span class="rm-open">✋ Marie</span>' : '') + '</span>'
          : '<em>' + L.locked + ' ' + (DEF[prev].title ? DEF[prev].title[nlg] : DEF[prev].role[nlg]) + '</em>') + '</span></button></div>';
    });
    html += '</div>';
  });
  wrap.innerHTML = html;
  [].forEach.call(wrap.querySelectorAll('.rm-main'), function (b) {
    b.onclick = function () {
      var node = b.parentNode;
      if (node.classList.contains('rm-lock')) { node.classList.remove('shake'); void node.offsetWidth; node.classList.add('shake'); return; }
      if (window.LV_ROLE) LV_ROLE.play(b.dataset.id);
    };
  });
  var cta = wrap.querySelector('.rm-cta'); if (cta) cta.onclick = function () { if (window.LV_ROLE) LV_ROLE.play(cta.dataset.id); };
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
