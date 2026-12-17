// LinguaVillage — lv_app.js
// Coque de l'application reconstruite : démarrage en 1 geste, onglets (Carte · Réviser · Duo · Profil),
// XP + série, révision des erreurs, profil. Les niveaux sont dans role_scene.js / role_map.js.
// ================================================================
(function () {
'use strict';
var D = window.LV_ROLES, DEF = D.DEF, S = window.S, G = window.S_game;
var LANGS = ['fr', 'en', 'es', 'ht'];
var NAMES = { fr: 'Français', en: 'English', es: 'Español', ht: 'Kreyòl' };
var CODE = { fr: 'FR', en: 'EN', es: 'ES', ht: 'HT' };
var COL = { fr: '#1d4e9e', en: '#2fa4c9', es: '#b07d00', ht: '#c4511c' };
function T(fr, en, es, ht) { return { fr: fr, en: en, es: es, ht: ht }; }
function $(i) { return document.getElementById(i); }
function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
var STR = {
 start_title: T('Quelle langue veux-tu apprendre ?', 'Which language do you want to learn?', '¿Qué idioma quieres aprender?', 'Ki lang ou vle aprann ?'),
 start_sub: T('Un seul geste. Ton premier client arrive tout de suite.', 'One tap. Your first customer arrives right away.', 'Un solo gesto. Tu primer cliente llega enseguida.', 'Yon sèl jès. Premye kliyan ou a ap vini touswit.'),
 your_lang: T('Ta langue :', 'Your language:', 'Tu idioma:', 'Lang ou :'), change: T('Changer', 'Change', 'Cambiar', 'Chanje'),
 nav_map: T('Carte', 'Map', 'Mapa', 'Kat'), nav_review: T('Réviser', 'Review', 'Repasar', 'Revize'), nav_duo: T('Duo', 'Duo', 'Dúo', 'Duo'), nav_profile: T('Profil', 'Profile', 'Perfil', 'Pwofil'),
 rv_title: T('Réviser', 'Review', 'Repasar', 'Revize'), rv_sub: T('Les clients te reposent les mots que tu as ratés.', 'Customers ask again what you missed.', 'Los clientes te preguntan de nuevo lo que fallaste.', 'Kliyan yo mande w ankò sa ou te rate yo.'),
 rv_count: T('À revoir', 'To review', 'Por repasar', 'Pou revize'), rv_go: T('Lancer 2 minutes de révision', 'Start a 2-minute review', 'Empezar 2 minutos de repaso', 'Kòmanse 2 minit revizyon'),
 rv_empty: T('Rien à réviser pour le moment. Joue un palier : tes erreurs reviendront ici.', 'Nothing to review yet. Play a step: your mistakes will come back here.', 'Nada que repasar aún. Juega un paso: tus errores volverán aquí.', 'Pa gen anyen pou revize ankò. Jwe yon palye : erè ou yo ap tounen isit la.'),
 rv_play: T('Aller à la carte', 'Go to the map', 'Ir al mapa', 'Ale sou kat la'), fragile: T('Les plus fragiles', 'Most fragile', 'Los más frágiles', 'Pi frajil yo'), week: T('Cette semaine', 'This week', 'Esta semana', 'Semèn sa a'),
 duo_title: T('Apprendre à deux', 'Learn together', 'Aprender en pareja', 'Aprann ansanm'), duo_soon: T('Bientôt', 'Soon', 'Pronto', 'Talè konsa'),
 duo_sub: T('Un ami, un village commun, une série qui ne se brise que si vous arrêtez tous les deux.', 'A friend, a shared village, a streak that only breaks if you both stop.', 'Un amigo, un pueblo común, una racha que solo se rompe si los dos paran.', 'Yon zanmi, yon vilaj ansanm, yon seri ki kase sèlman si nou toude sispann.'),
 duo_invite: T('Inviter un ami', 'Invite a friend', 'Invitar a un amigo', 'Envite yon zanmi'), duo_copied: T('Lien copié', 'Link copied', 'Enlace copiado', 'Lyen kopye'),
 duo_msg: T('Viens apprendre une langue avec moi sur LinguaVillage !', 'Come learn a language with me on LinguaVillage!', '¡Ven a aprender un idioma conmigo en LinguaVillage!', 'Vin aprann yon lang avè m sou LinguaVillage !'),
 pf_title: T('Profil', 'Profile', 'Perfil', 'Pwofil'), pf_name: T('Ton prénom', 'Your name', 'Tu nombre', 'Non ou'), pf_learn: T('Langue apprise', 'Language you learn', 'Idioma que aprendes', 'Lang ou ap aprann'), pf_mine: T('Ma langue', 'My language', 'Mi idioma', 'Lang mwen'),
 pf_sound: T('Sons', 'Sounds', 'Sonidos', 'Son'), pf_on: T('Activés', 'On', 'Activados', 'Aktive'), pf_off: T('Coupés', 'Off', 'Silenciados', 'Koupe'),
 pf_pace: T('Nouveautés par jour', 'New phrases per day', 'Novedades por día', 'Nouvote chak jou'), pf_p8: T('Tranquille', 'Relaxed', 'Tranquilo', 'Dousman'), pf_p12: T('Normal', 'Normal', 'Normal', 'Nòmal'), pf_p20: T('Intense', 'Intense', 'Intenso', 'Entans'),
 pf_gen: T('Pause de réflexion avant les choix', 'Think-first pause before choices', 'Pausa de reflexión antes de las opciones', 'Poz refleksyon anvan chwa yo'), pf_stats: T('Copier mes statistiques', 'Copy my stats', 'Copiar mis estadísticas', 'Kopye estatistik mwen'), pf_copied: T('Copié ✓', 'Copied ✓', 'Copiado ✓', 'Kopye ✓'), pf_intent: T('Mon rappel (si… alors 2 minutes)', 'My reminder (if… then 2 minutes)', 'Mi recordatorio (si… entonces 2 minutos)', 'Rapèl mwen (si… alò 2 minit)'), pf_none: T('Aucun', 'None', 'Ninguno', 'Okenn'),
 pf_streak: T('Série', 'Streak', 'Racha', 'Seri'), pf_steps: T('Maîtrisées', 'Mastered', 'Dominadas', 'Metrize'),
 pf_reset: T('Effacer ma progression', 'Erase my progress', 'Borrar mi progreso', 'Efase pwogrè mwen'), pf_reset2: T('Touche encore pour confirmer', 'Tap again to confirm', 'Toca otra vez para confirmar', 'Tape ankò pou konfime')
};
function nlg() { return LANGS.indexOf(S.nativeLang) >= 0 ? S.nativeLang : 'fr'; }
function t(k) { return STR[k][nlg()]; }

/* ───────── XP, série, jours actifs ───────── */
function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function touchDay() {
  var k = dayKey(), y = dayKey(new Date(Date.now() - 864e5));
  S.days = S.days || {}; S.days[k] = 1;
  var keys = Object.keys(S.days).sort(); while (keys.length > 21) delete S.days[keys.shift()];
  if (G.lastPlayDate === k) return;
  G.streak = G.lastPlayDate === y ? (G.streak || 0) + 1 : 1; G.bestStreak = Math.max(G.bestStreak || 0, G.streak); G.lastPlayDate = k;
}
function streakNow() { var k = dayKey(), y = dayKey(new Date(Date.now() - 864e5)); return (G.lastPlayDate === k || G.lastPlayDate === y) ? (G.streak || 0) : 0; }
function updateHud() { var x = $('hudXP'); if (x) x.textContent = (S.xp || 0) + ' XP'; var s = $('streakDisplay'); if (s) s.textContent = '🔥 ' + streakNow(); }
function floatXP(elm, txt) {
  try {
    var r = elm && elm.getBoundingClientRect ? elm.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0 };
    var f = el('div', 'lv-float', txt); f.style.left = (r.left + r.width / 2) + 'px'; f.style.top = r.top + 'px'; document.body.appendChild(f); setTimeout(function () { if (f.remove) f.remove(); }, 1100);
  } catch (e) {}
}
window.gainXP = function (n, elm) {
  if (!n) return; S.xp = (S.xp || 0) + n; touchDay();
  try { if (window.LV_SOUND) LV_SOUND.play('xp'); } catch (e) {}
  floatXP(elm, '+' + n); updateHud(); if (typeof window.saveGame === 'function') window.saveGame();
};

/* ───────── Journal local (pour mesurer l’effet des règles : retour à J+7, phrases maîtrisées par semaine) ───────── */
window.LV_LOG = {
  _d: function () { S.log = S.log || {}; var k = dayKey(), d = S.log[k] = S.log[k] || { n: 0, e: 0, s: 0, m: 0, sas: 0 }; var keys = Object.keys(S.log).sort(); while (keys.length > 30) delete S.log[keys.shift()]; return d; },
  answer: function (err) { var d = this._d(); d.n++; if (err) d.e++; },
  session: function (min) { var d = this._d(); d.s++; d.m = Math.round((d.m + min) * 10) / 10; },
  sas: function () { this._d().sas++; }
};
/* ───────── Intention d’implémentation : « Si [moment], alors 2 minutes de village » ───────── */
var CUE_H = [8, 13, 21];
window.LV_INTENT = {
  set: function (k) { S.intent = { cue: k, h: CUE_H[k] }; if (typeof window.saveGame === 'function') window.saveGame(); },
  clear: function () { S.intent = null; if (typeof window.saveGame === 'function') window.saveGame(); },
  due: function () { var i = S.intent; if (!i) return false; var h = new Date().getHours(); return h >= i.h - 1 && h <= i.h + 3 && G.lastPlayDate !== dayKey(); },
  ics: function (k) {
    try {
      var d = new Date(), pad = function (n) { return String(n).padStart(2, '0'); }, day = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
      var txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LinguaVillage//FR', 'BEGIN:VEVENT', 'UID:lv-intent@linguavillage', 'DTSTAMP:' + day + 'T000000Z', 'DTSTART:' + day + 'T' + pad(CUE_H[k]) + '0000', 'DURATION:PT5M', 'RRULE:FREQ=DAILY', 'SUMMARY:LinguaVillage - 2 minutes de village', 'DESCRIPTION:' + location.origin + location.pathname, 'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:2 minutes de village', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/calendar' })); a.download = 'linguavillage.ics'; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 500);
    } catch (e) {}
  }
};

/* ───────── Écran de démarrage : un seul geste ───────── */
function detectNative(target) {
  var nav = (navigator.language || 'fr').slice(0, 2).toLowerCase(), pref = [nav, 'fr', 'en', 'es', 'ht'];
  for (var i = 0; i < pref.length; i++) if (LANGS.indexOf(pref[i]) >= 0 && pref[i] !== target) return pref[i];
  return 'fr';
}
function renderStart() {
  var nat = LANGS.indexOf(S.nativeLang) >= 0 ? S.nativeLang : detectNative(null);
  if (LANGS.indexOf(S.nativeLang) < 0) S.nativeLang = nat;
  $('stTitle').textContent = t('start_title'); $('stSub').textContent = t('start_sub');
  var box = $('stCards'); box.innerHTML = '';
  LANGS.forEach(function (l) {
    var b = el('button', 'st-card'); b.type = 'button';
    b.appendChild(el('span', 'st-badge', CODE[l])); b.lastChild.style.background = COL[l]; b.appendChild(el('span', 'st-name', NAMES[l]));
    b.onclick = function () { chooseTarget(l); }; box.appendChild(b);
  });
  $('stNat').textContent = t('your_lang') + ' ' + NAMES[S.nativeLang]; $('stChange').textContent = t('change');
  $('stChange').onclick = function () { var i = LANGS.indexOf(S.nativeLang); S.nativeLang = LANGS[(i + 1) % 4]; renderStart(); };
}
function chooseTarget(l) {
  S.targetLang = l; if (S.nativeLang === l || LANGS.indexOf(S.nativeLang) < 0) S.nativeLang = detectNative(l);
  if (typeof window.saveGameNow === 'function') window.saveGameNow();
  if (window.LV_ROLE) LV_ROLE.play('welcome', 0);
}

/* ───────── Réviser ───────── */
function renderReview() {
  var box = $('rvBody'); box.innerHTML = '';
  $('rvTitle').textContent = t('rv_title'); $('rvSub').textContent = t('rv_sub');
  var items = D.dueItems(), tl = LANGS.indexOf(S.targetLang) >= 0 ? S.targetLang : 'en';
  var hero = el('div', 'lv-hero');
  if (items.length) {
    hero.appendChild(el('div', 'lv-small', t('rv_count'))); hero.appendChild(el('div', 'lv-big', String(items.length)));
    var go = el('button', 'lv-btn lv-primary', t('rv_go')); go.type = 'button'; go.onclick = function () { if (window.LV_ROLE) LV_ROLE.review(); }; hero.appendChild(go);
  } else {
    var nd = D.dueLabel(D.nextDue()); hero.appendChild(el('div', 'lv-small', t('rv_empty') + (nd ? ' — ' + D.x('nextrev') + ' : ' + nd : '')));
    var m = el('button', 'lv-btn lv-primary', t('rv_play')); m.type = 'button'; m.onclick = function () { showScreen('screen-roles'); }; hero.appendChild(m);
  }
  box.appendChild(hero);
  if (items.length) {
    box.appendChild(el('div', 'lv-h', t('fragile')));
    items.slice(0, 6).forEach(function (e) {
      var d = DEF[e.r], ex = d && d.ex[e.i]; if (!ex) return;
      var row = el('div', 'lv-row'), tx = el('div', 'lv-rowtxt');
      tx.appendChild(el('b', '', D.fill(ex[0][tl]))); tx.appendChild(el('small', '', D.fill(ex[0][nlg()]) + ' · ' + (d.title ? d.title[nlg()] : d.role[nlg()])));
      row.appendChild(tx); var dots = el('div', 'lv-dots');
      for (var k = 0; k < 6; k++) dots.appendChild(el('i', k < e.b ? 'on' : ''));
      row.appendChild(dots); box.appendChild(row);
    });
  }
  box.appendChild(el('div', 'lv-h', t('week')));
  var wk = el('div', 'lv-week'); S.days = S.days || {};
  for (var i = 6; i >= 0; i--) { var d2 = new Date(Date.now() - i * 864e5), dot = el('span', S.days[dayKey(d2)] ? 'on' : '', ['D', 'L', 'M', 'M', 'J', 'V', 'S'][d2.getDay()]); wk.appendChild(dot); }
  box.appendChild(wk);
}

/* ───────── Duo (aperçu) ───────── */
function renderDuo() {
  $('duoTitle').textContent = t('duo_title'); $('duoSoon').textContent = t('duo_soon'); $('duoSub').textContent = t('duo_sub');
  var b = $('duoInvite'); b.textContent = t('duo_invite');
  b.onclick = function () {
    var url = location.origin + location.pathname, msg = t('duo_msg');
    if (navigator.share) { navigator.share({ title: 'LinguaVillage', text: msg, url: url }).catch(function () {}); }
    else { try { navigator.clipboard.writeText(msg + ' ' + url); b.textContent = t('duo_copied'); } catch (e) {} }
  };
}

/* ───────── Profil ───────── */
function renderProfile() {
  var box = $('pfBody'); box.innerHTML = ''; $('pfTitle').textContent = t('pf_title');
  var stats = el('div', 'lv-stats');
  [[(S.xp || 0), 'XP'], [streakNow(), t('pf_streak')], [D.totals().mastered + '/' + D.totals().total, t('pf_steps')]].forEach(function (p) { var c = el('div', 'lv-stat'); c.appendChild(el('b', '', String(p[0]))); c.appendChild(el('small', '', p[1])); stats.appendChild(c); });
  box.appendChild(stats);
  box.appendChild(el('div', 'lv-h', t('pf_name')));
  var inp = el('input', 'lv-input'); inp.type = 'text'; inp.maxLength = 20; inp.value = S.playerName || ''; inp.autocomplete = 'off';
  inp.onchange = function () { S.playerName = inp.value.trim().slice(0, 20); saveGame(); }; box.appendChild(inp);
  function langRow(title, key) {
    box.appendChild(el('div', 'lv-h', title)); var row = el('div', 'lv-chips');
    LANGS.forEach(function (l) {
      var b = el('button', 'lv-chip' + (S[key] === l ? ' on' : ''), NAMES[l]); b.type = 'button';
      b.onclick = function () {
        if (key === 'targetLang' && S.nativeLang === l) S.nativeLang = S.targetLang; if (key === 'nativeLang' && S.targetLang === l) S.targetLang = S.nativeLang;
        S[key] = l; saveGame(); renderProfile(); applyNavText();
      };
      row.appendChild(b);
    }); box.appendChild(row);
  }
  langRow(t('pf_learn'), 'targetLang'); langRow(t('pf_mine'), 'nativeLang');
  box.appendChild(el('div', 'lv-h', t('pf_pace'))); var pr = el('div', 'lv-chips');
  [8, 12, 20].forEach(function (n) { var b = el('button', 'lv-chip' + ((S.pace || 12) === n ? ' on' : ''), t('pf_p' + n) + ' · ' + n); b.type = 'button'; b.onclick = function () { S.pace = n; saveGame(); renderProfile(); }; pr.appendChild(b); }); box.appendChild(pr);
  box.appendChild(el('div', 'lv-h', t('pf_gen'))); var gb = el('button', 'lv-chip on', S.gen === false ? t('pf_off') : t('pf_on')); gb.type = 'button'; gb.onclick = function () { S.gen = S.gen === false; saveGame(); renderProfile(); }; box.appendChild(gb);
  box.appendChild(el('div', 'lv-h', t('pf_intent'))); var ir = el('div', 'lv-chips');
  [0, 1, 2].forEach(function (k) { var b = el('button', 'lv-chip' + (S.intent && S.intent.cue === k ? ' on' : ''), D.x('cue' + k)); b.type = 'button'; b.onclick = function () { LV_INTENT.set(k); renderProfile(); }; ir.appendChild(b); });
  var no = el('button', 'lv-chip' + (!S.intent ? ' on' : ''), t('pf_none')); no.type = 'button'; no.onclick = function () { LV_INTENT.clear(); renderProfile(); }; ir.appendChild(no); box.appendChild(ir);
  box.appendChild(el('div', 'lv-h', t('pf_sound')));
  var on = !(window.LV_SOUND && LV_SOUND.isEnabled && !LV_SOUND.isEnabled());
  var sb = el('button', 'lv-chip on', on ? t('pf_on') : t('pf_off')); sb.type = 'button';
  sb.onclick = function () { try { LV_SOUND.toggle(); } catch (e) {} renderProfile(); }; box.appendChild(sb);
  var st = el('button', 'lv-btn', t('pf_stats')); st.type = 'button'; st.onclick = function () { try { navigator.clipboard.writeText(JSON.stringify({ log: S.log || {}, xp: S.xp || 0, mastered: D.totals().mastered, total: D.totals().total })); st.textContent = t('pf_copied'); } catch (e) {} }; box.appendChild(st);
  var rs = el('button', 'lv-btn lv-danger', t('pf_reset')); rs.type = 'button';
  rs.onclick = function () { if (!rs.dataset.sure) { rs.dataset.sure = '1'; rs.textContent = t('pf_reset2'); return; } if (typeof resetSave === 'function') resetSave(); location.reload(); };
  box.appendChild(rs);
}

/* ───────── Navigation (onglets) ───────── */
var TABS = { 'screen-roles': 'nav_map', 'screen-review': 'nav_review', 'screen-duo': 'nav_duo', 'screen-profile': 'nav_profile' };
function applyNavText() { [].forEach.call(document.querySelectorAll('#lvNav [data-go]'), function (b) { var k = TABS[b.dataset.go]; b.querySelector('span').textContent = t(k); b.classList.toggle('on', b.dataset.go === (window.LV && LV.currentScreen && LV.currentScreen())); }); }
function initNav() { [].forEach.call(document.querySelectorAll('#lvNav [data-go]'), function (b) { b.onclick = function () { showScreen(b.dataset.go); }; }); }

function boot() {
  initNav(); updateHud();
  LV.on('screen', function (d) {
    applyNavText(); updateHud();
    if (d.id === 'screen-review') renderReview(); else if (d.id === 'screen-duo') renderDuo(); else if (d.id === 'screen-profile') renderProfile(); else if (d.id === 'screen-start') renderStart();
  });
  var ok = LANGS.indexOf(S.targetLang) >= 0 && LANGS.indexOf(S.nativeLang) >= 0;
  if (!ok) { showScreen('screen-start', { replace: true }); }
  else {
    var go = (new URLSearchParams(location.search)).get('go');
    showScreen('screen-roles', { replace: true }); if (go === 'review') showScreen('screen-review');
  }
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
