// LinguaVillage — role_scene.js (moteur des niveaux « rôles »)
// Un personnage = un niveau : tu incarnes le rôle, les clients viennent à toi et parlent la langue cible.
// 6 clients par niveau ; 3 étoiles ; le niveau suivant se débloque dès 1 étoile.
// Contenu : js/roles_data.js · Carte : js/role_map.js · Écran : #screen-role
// ================================================================
(function () {
'use strict';
var SCREEN = 'screen-role';
var D = window.LV_ROLES, DEF = D.DEF;
var MAXL = 14;
var FACE = 0;            // si les modèles GLB marchent « à reculons », mets Math.PI
var BACKROT = 0;         // idem pour les bâtiments GLB
var CUST = ['baker', 'waiter', 'teacher', 'officeworker', 'busdriver', 'marketvendor'];
var SPEAK = { fr: 'fr-FR', en: 'en-US', es: 'es-ES', ht: 'ht-HT' };
var tl = D.tl, nl = D.nl;
function rc(a) { return a[Math.floor(Math.random() * a.length)]; }
function $(id) { return document.getElementById(id); }
function shuffle(a) { return a.slice().sort(function () { return Math.random() - .5; }); }

var built = false, running = false, failed = false, pending = null;
var R, scene, cam, root, canvas, clk;
var rid = null, run = null, stage = null, backG = null, curSign = null, oven = null, hsList = [], meBase = 0;
var lan = 3, streak = 0;
var timeMode = 0, TM = ['auto', 'gold', 'day', 'night'], TI = ['🕒', '🌅', '☀️', '🌙'];
var tg, cur, skyU, sunL, hemi, sunDisc, sunGlow, winMats = [], lanMats = [], lanGl = [], lans = [], order = [];
var palms = [], smoke = [], birds = [], dust, dg, seaP, seaB = [], chimPos, me;
var cust = [], amb = { list: [], bubs: [], t: 1.5, ev: null, evT: 0 }, active = null, spawnT = 1.5, lookY = 2.4, vOff = 0, px = 0, py = 0, resultT = 0;
var cache = {}, GL = null, loopId = 0, loadingThree = false;
var T = {
 gold:{top:0x4d5fa8,bot:0xffb36b,fog:0xf2b184,sun:0xffa65a,si:1.7,sp:[-18,10,9],hs:0xffd2a8,hi:.7,lamp:.8,dp:[-.35,.13,-1]},
 day:{top:0x3d9bff,bot:0xcdeaff,fog:0xcfe6f2,sun:0xfff2d6,si:2,sp:[8,24,12],hs:0xdff0ff,hi:.85,lamp:0,dp:[.2,.5,-1]},
 night:{top:0x080e2c,bot:0x35305f,fog:0x241f45,sun:0x9db4ff,si:.4,sp:[-10,18,10],hs:0x5560a0,hi:.55,lamp:1.5,dp:[.3,.38,-1]}
};

/* ───────── Modèles GLB (fit = hauteur cible, base au sol, centré) ───────── */
function fit(m, h) {
  m.updateMatrixWorld(true);
  var b = new THREE.Box3().setFromObject(m), s = b.getSize(new THREE.Vector3());
  m.scale.setScalar(h / Math.max(s.y, .001));
  m.updateMatrixWorld(true);
  b.setFromObject(m);
  var c = b.getCenter(new THREE.Vector3());
  m.position.x -= c.x; m.position.z -= c.z; m.position.y -= b.min.y;
  var g = new THREE.Group(); g.add(m); g.userData.glb = true; return g;
}
function glb(name, h, cb) {
  var key = name + '@' + h;
  if (cache[key]) { cb(cache[key]); return; }
  if (!GL) GL = new THREE.GLTFLoader();
  GL.load('assets/models/' + name + '.glb', function (g) {
    try {
      g.scene.traverse(function (o) { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      cache[key] = fit(g.scene, h); cb(cache[key]);
    } catch (e) { console.warn('role_scene GLB', name, e); cb(null); }
  }, undefined, function () { cb(null); });
}
function cached(name) { return cache[name + '@1.9']; }
function preloadCustomers() {
  var i = 0, list = CUST.filter(function (n) { return !rid || n !== DEF[rid].model; });
  (function next() { if (i >= list.length) return; glb(list[i++], 1.9, function () { setTimeout(next, 300); }); })();
}

/* ───────── Briques de construction ───────── */
var GTX;
function M(c, o) { o = o || {}; return new THREE.MeshStandardMaterial({ color: c, roughness: .9, metalness: 0, flatShading: true, emissive: o.e || 0 }); }
function add(g, geo, mat, x, y, z, sh) { var m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (sh !== false) { m.castShadow = true; m.receiveShadow = true; } g.add(m); return m; }
function BX(w, h, d) { return new THREE.BoxGeometry(w, h, d); }
function CY(a, b, h, s) { return new THREE.CylinderGeometry(a, b, h, s || 8); }
function SP(r, a, b) { return new THREE.SphereGeometry(r, a || 10, b || 8); }
function glowTex() {
  var c = document.createElement('canvas'); c.width = c.height = 64; var g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.35, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}
var GT;
function glow(col, s, op) {
  var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GT, color: col, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false, opacity: op }));
  sp.scale.set(s, s, 1); return sp;
}
function house(x, z, wall, roof, shut, ry, chim) {
  var g = new THREE.Group(), w = 4.6, h = 3, d = 3.8;
  add(g, BX(w, h, d), M(wall), 0, h / 2, 0);
  var r = add(g, new THREE.ConeGeometry(w * .78, 1.9, 4), M(roof), 0, h + .95, 0); r.rotation.y = Math.PI / 4; r.scale.z = d / w * 1.05;
  add(g, BX(.7, 1.7, .08), M(0x5a3420), 0, .85, d / 2 + .02);
  [-1.5, 1.5].forEach(function (s) {
    var wm = M(0x222233, { e: 0xffc766 }); winMats.push(wm);
    add(g, BX(.75, .85, .08), wm, s, 1.8, d / 2 + .03, false);
    add(g, BX(.28, .9, .08), M(shut), s - .52, 1.8, d / 2 + .05, false);
    add(g, BX(.28, .9, .08), M(shut), s + .52, 1.8, d / 2 + .05, false);
  });
  var wm2 = M(0x222233, { e: 0xffc766 }); winMats.push(wm2); add(g, BX(.6, .7, .08), wm2, 0, 3.5, d / 2 * .55, false);
  add(g, BX(w + .6, .14, 1.5), M(0xf4ead6), 0, 2.55, d / 2 + .75);
  [-w / 2 - .1, w / 2 + .1].forEach(function (px2) { add(g, CY(.07, .07, 2.5, 6), M(0xf4ead6), px2, 1.25, d / 2 + 1.4); });
  add(g, BX(w + .5, .09, .09), M(0xf4ead6), 0, 2.5, d / 2 + 1.4);
  if (chim) { add(g, BX(.55, 1.4, .55), M(0x8a4b3a), 1.3, h + 1.4, -.4); g.userData.chim = new THREE.Vector3(x + 1.3, h + 2.2, z - .4); }
  g.position.set(x, 0, z); g.rotation.y = ry || 0; scene.add(g); return g;
}
function palm(x, z, h, lean) {
  var g = new THREE.Group(), tx = -Math.sin(lean) * h, ty = Math.cos(lean) * h;
  var t = add(g, CY(.14, .26, h, 6), M(0x8a6a4a), tx / 2, ty / 2, 0); t.rotation.z = lean;
  for (var i = 0; i < 7; i++) {
    var lf = new THREE.Mesh(BX(2.4, .05, .5), M(0x2f9a3e)); lf.geometry.translate(1.2, 0, 0); lf.position.set(tx, ty, 0);
    lf.rotation.order = 'YZX'; lf.rotation.y = i * Math.PI * 2 / 7; lf.rotation.z = -.4 - (i % 2) * .25; lf.castShadow = true; g.add(lf);
  }
  for (var j = 0; j < 3; j++) add(g, SP(.17, 6, 5), M(0x6b4a2a), tx + (j - 1) * .2, ty - .25, (j % 2) * .2 - .1);
  g.position.set(x, 0, z); scene.add(g); g.userData.ph = Math.random() * 6; return g;
}
function person(cloth, skin, hat) {
  var g = new THREE.Group();
  var b = add(g, CY(.32, .42, 1.05, 8), M(cloth), 0, 1.05, 0);
  var hd = add(g, SP(.3, 12, 10), M(skin), 0, 1.86, 0);
  var l1 = add(g, CY(.12, .12, .6, 6), M(0x2b2430), -.16, .3, 0), l2 = add(g, CY(.12, .12, .6, 6), M(0x2b2430), .16, .3, 0);
  if (hat) { add(g, CY(.58, .58, .04, 12), M(0xe6c26a), 0, 2.08, 0); add(g, CY(.26, .32, .22, 10), M(0xe6c26a), 0, 2.2, 0); }
  else add(g, new THREE.SphereGeometry(.31, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(0x1c1410), 0, 1.9, 0);
  g.userData = { l: [l1, l2], b: b, h: hd }; return g;
}
var SK = [0x8d5a3b, 0x6b4028, 0xa5693f, 0x5a3622], CL = [0xd62839, 0x1d4e9e, 0xf4d03f, 0x3aa76d, 0xffffff, 0xe86a8f, 0x7a4bc4];

function actor() {
  var pool = CUST.filter(function (n) { return n !== DEF[rid].model && cached(n); });
  if (pool.length && Math.random() < .85) return cached(rc(pool)).clone();
  return person(rc(CL), rc(SK), Math.random() < .35);
}

/* ───────── Décors par rôle (construits en code, autour de l’origine) ───────── */
function drawSign() {
  if (!curSign) return;
  var d = DEF[rid], cx = curSign.cv.getContext('2d'), W = curSign.cv.width, H = curSign.cv.height;
  cx.fillStyle = curSign.bg; cx.fillRect(0, 0, W, H);
  cx.fillStyle = curSign.fg; cx.font = 'bold 34px sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
  cx.fillText(d.emoji + ' ' + d.sign[tl()], W / 2, H / 2 + 2);
  curSign.tex.needsUpdate = true;
}
function signBoard(g, x, y, z, w, bg, fg) {
  var cv = document.createElement('canvas'); cv.width = 320; cv.height = 80;
  var tex = new THREE.CanvasTexture(cv);
  var m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4), new THREE.MeshBasicMaterial({ map: tex }));
  m.position.set(x, y, z); g.add(m);
  curSign = { cv: cv, tex: tex, bg: bg || '#fff6e4', fg: fg || '#3a2418' };
}
function posts(g, pts, h, col) { pts.forEach(function (p) { add(g, CY(.07, .07, h, 6), M(col || 0x6b4a2a), p[0], h / 2, p[1]); }); }
function stripes(g, c1, c2, y, z, w, n, len) {
  for (var i = 0; i < n; i++) add(g, BX(w / n, .07, len), M(i % 2 ? c1 : c2), -w / 2 + w / n * (i + .5), y, z).rotation.x = .2;
}
var SETS = {
 market: function (g) {
  add(g, BX(3.8, 1, 1.3), M(0x9a6a3e), 0, .5, 0); add(g, BX(4, .12, 1.5), M(0xc89560), 0, 1.06, 0);
  [[-1.95, -.85], [1.95, -.85]].forEach(function (p) { add(g, CY(.07, .07, 3.3, 6), M(0x6b4a2a), p[0], 1.65, p[1]); });
  [[-1.95, .85], [1.95, .85]].forEach(function (p) { add(g, CY(.07, .07, 2.85, 6), M(0x6b4a2a), p[0], 1.42, p[1]); });
  stripes(g, 0xd62839, 0x1d4e9e, 3.02, .2, 4.16, 8, 2.6);
  signBoard(g, 0, 3.55, -.9, 2.2);
  function crate(x, col, n, sc) { add(g, BX(.9, .45, .8), M(0xb98354), x, .23, 1.35); for (var q = 0; q < n; q++) { var f = add(g, SP(.17, 8, 6), M(col), x - .25 + (q % 3) * .25, .55 + (q > 5 ? .2 : 0), 1.15 + Math.floor(q / 3) % 2 * .3); f.scale.set(1, sc || 1, 1); } }
  crate(-1.4, 0xf2a31b, 8); crate(0, 0x4d7a2a, 6, 1.2); crate(1.4, 0xf4d03f, 6, .8);
 },
 bakery: function (g) {
  add(g, BX(4.2, 1, 1.3), M(0xb98354), 0, .5, 0); add(g, BX(4.4, .12, 1.5), M(0xf4ead6), 0, 1.06, 0);
  add(g, BX(3.2, .7, .9), new THREE.MeshStandardMaterial({ color: 0xcfe9f2, transparent: true, opacity: .32, roughness: .1 }), 0, 1.47, .1, false);
  for (var i = 0; i < 5; i++) { var b = add(g, CY(.1, .1, 1.1, 6), M(0xd9a24a), -1.2 + i * .6, 1.25, .15); b.rotation.x = Math.PI / 2; b.rotation.z = (i - 2) * .06; }
  for (var j = 0; j < 3; j++) { var c = add(g, new THREE.TorusGeometry(.17, .07, 6, 10, Math.PI * 1.3), M(0xe0a040), -.8 + j * .8, 1.5, -.1); c.rotation.x = Math.PI / 2; }
  posts(g, [[-2.1, -.8], [2.1, -.8]], 3.3); posts(g, [[-2.1, .85], [2.1, .85]], 2.85);
  stripes(g, 0xf4ead6, 0xe8743b, 3.02, .2, 4.4, 8, 2.6);
  signBoard(g, 0, 3.55, -.9, 2.4);
  add(g, BX(1.4, 2, 1.2), M(0x8a4b3a), -3.4, 1, -.5);
  oven = add(g, BX(.8, .6, .1), M(0x331100, { e: 0xff7a2a }), -3.4, .8, .12, false);
  add(g, BX(.5, 1.2, .5), M(0x6a3a2c), -3.4, 2.6, -.6);
  chimPos = new THREE.Vector3(-3.4, 3.3, -.6);
  [-1.5, 0, 1.5].forEach(function (x, k) {
    add(g, CY(.45, .38, .45, 10), M(0xc89a52), x, .23, 1.4);
    for (var q = 0; q < 4; q++) { var s = add(g, CY(.06, .06, .9, 5), M(0xd9a24a), x - .15 + q * .1, .75, 1.4); s.rotation.z = (q - 1.5) * .12; }
  });
 },
 cafe: function (g) {
  add(g, BX(4, 1, 1), M(0x6b3a2a), 0, .5, 0); add(g, BX(4.2, .12, 1.2), M(0x9a6a3e), 0, 1.06, 0);
  [1.7, 2.45].forEach(function (y, k) {
    add(g, BX(3.6, .08, .4), M(0x6b4a2a), 0, y, -.7);
    for (var i = 0; i < 8; i++) add(g, CY(.09, .09, .42, 6), M([0x2fa4c9, 0xd62839, 0x3aa76d, 0xf4c20d][(i + k) % 4]), -1.5 + i * .43, y + .25, -.7);
  });
  posts(g, [[-2.1, -.7], [2.1, -.7]], 3.1); stripes(g, 0xf4ead6, 0x2fa4c9, 3.0, -.1, 4.4, 8, 1.8);
  signBoard(g, 0, 3.45, -.9, 2.2);
  [-4.6, 4.6].forEach(function (x) {
    add(g, CY(.7, .7, .06, 12), M(0xf4ead6), x, .85, 1.3); add(g, CY(.06, .06, .85, 6), M(0x333333), x, .42, 1.3);
    add(g, CY(.04, .04, 2.3, 6), M(0x6b4a2a), x, 1.15, 1.3);
    add(g, new THREE.ConeGeometry(1.4, .55, 8), M(x < 0 ? 0xd62839 : 0xf4c20d), x, 2.45, 1.3);
    [-.95, .95].forEach(function (o) { add(g, CY(.25, .25, .5, 8), M(0x2d6f8f), x + o, .25, 1.3); });
  });
  add(g, BX(.9, 1.2, .1), M(0x1f4d3a), 2.9, 1.1, 1.7).rotation.y = -.3;
  add(g, CY(.04, .04, .5, 5), M(0x6b4a2a), 2.9, .25, 1.7);
 },
 bus: function (g) {
  var col = DEF.bus.color ? new THREE.Color(DEF.bus.color).getHex() : 0xf4c20d;
  add(g, BX(7, .9, 2.3), M(col), 0, .55, 0); add(g, BX(7.2, .25, 2.5), M(col), 0, 2.85, 0);
  posts(g, [[-3.4, 1.1], [-1.9, 1.1], [1.3, 1.1], [2.3, 1.1], [3.4, 1.1], [-3.4, -1.1], [3.4, -1.1]], 1.9, 0x555555);
  g.children.slice(-7).forEach(function (p) { p.position.y = 1.9; });
  add(g, BX(7, 1.7, .1), M(col), 0, 1.8, -1.1);
  [-2.4, -.8, .8, 2.4].forEach(function (x) { add(g, BX(1, .6, .05), M(0x9fd3e8, { e: 0x3377aa }), x, 2.1, -1.04, false); });
  [.6, 1.8, 3].forEach(function (x) { add(g, BX(.8, .5, .6), M(0x2d6f8f), x, 1.2, -.7); });
  add(g, BX(6.8, .08, 2.1), M(0x444444), 0, 1.02, 0);
  [-2.4, 2.4].forEach(function (x) { [1.15, -1.15].forEach(function (z) { var w = add(g, CY(.5, .5, .35, 12), M(0x222222), x, .5, z); w.rotation.x = Math.PI / 2; }); });
  var wh = add(g, CY(.3, .3, .05, 12), M(0x222222), -2.6, 1.75, .25); wh.rotation.x = 1;
  signBoard(g, 0, 3.15, 1.27, 2, '#1d4e9e', '#ffffff');
  add(g, CY(.05, .05, 2.6, 6), M(0x555555), 4.9, 1.3, 1.7); add(g, CY(.4, .4, .05, 14), M(0x1d4e9e), 4.9, 2.7, 1.7).rotation.x = Math.PI / 2;
 },
 school: function (g) {
  posts(g, [[-3.9, -1.1], [3.9, -1.1], [-3.9, 1.3], [3.9, 1.3]], 3.2);
  var r1 = add(g, BX(8.6, .15, 2.1), M(0xb23a48), 0, 3.5, -.6); r1.rotation.x = -.2; var r2 = add(g, BX(8.6, .15, 2.1), M(0xb23a48), 0, 3.5, 1.1); r2.rotation.x = .2;
  add(g, BX(3.4, 1.7, .12), M(0x1f4d3a), 0, 2, -1.15); add(g, BX(3.6, .08, .16), M(0xb98354), 0, 1.1, -1.12);
  var cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; var c = cv.getContext('2d');
  c.fillStyle = 'rgba(0,0,0,0)'; c.clearRect(0, 0, 256, 128); c.fillStyle = '#f4f4f4'; c.font = '30px sans-serif'; c.fillText('A B C  1 2 3', 14, 50); c.font = '26px sans-serif'; c.fillText('2 + 2 = 4', 14, 100);
  var bd = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true })); bd.position.set(0, 2, -1.08); g.add(bd);
  add(g, BX(2.6, .95, 1), M(0x9a6a3e), 0, .48, .1); add(g, BX(2.8, .1, 1.2), M(0xc89560), 0, 1, .1);
  add(g, SP(.3, 12, 10), M(0x2d8fcf), .8, 1.4, .1); add(g, CY(.04, .04, .3, 5), M(0x333333), .8, 1.12, .1);
  add(g, SP(.12, 8, 6), M(0xd62839), -.9, 1.16, .2);
  [-3, 3].forEach(function (x) { add(g, BX(1.1, .1, .8), M(0xc89560), x, .8, 1.8); add(g, BX(1.1, .8, .05), M(0x9a6a3e), x, .4, 1.8); add(g, BX(.7, .08, .5), M(0x6b4a2a), x, .45, 2.4); });
  signBoard(g, 0, 3.05, 1.45, 2.2);
 },
 office: function (g) {
  posts(g, [[-3, -1], [3, -1], [-3, 1.3], [3, 1.3]], 3.1, 0xe8e0d0);
  add(g, BX(6.8, .2, 2.7), M(0x5b3a8c), 0, 3.2, .15);
  add(g, BX(3.8, 1.1, 1), M(0xe8e0d0), 0, .55, 0); add(g, BX(4, .1, 1.2), M(0x5b3a8c), 0, 1.15, 0);
  add(g, BX(.9, .6, .08), M(0x111111, { e: 0x3377cc }), -.9, 1.7, -.15, false); add(g, BX(.2, .25, .15), M(0x333333), -.9, 1.3, -.1);
  add(g, BX(.4, .1, .3), M(0x222222), .9, 1.25, .1);
  add(g, CY(.22, .18, .3, 8), M(0xb98354), 1.5, 1.35, .1); add(g, SP(.32, 8, 6), M(0x2f9a3e), 1.5, 1.8, .1);
  signBoard(g, 0, 3.7, .3, 2.4);
  [-4.2, 4.2].forEach(function (x) {
    add(g, CY(.05, .05, 4.4, 6), M(0xdddddd), x, 2.2, 0);
    var f1 = add(g, BX(1, .3, .03), M(0x1d4e9e), x + .55, 4.1, 0, false), f2 = add(g, BX(1, .3, .03), M(0xd62839), x + .55, 3.8, 0, false);
  });
 }
};
SETS.welcome = function (g) {
  posts(g, [[-2.6, -.6], [2.6, -.6]], 3.4);
  add(g, BX(6, .5, .22), M(0x2d8f6f), 0, 3.5, -.6);
  signBoard(g, 0, 3.5, -.47, 3.4, '#fff6e4', '#1f5c47');
  add(g, BX(3, .04, 1.4), M(0xc4511c), 0, .02, .3, false);
  [-3.4, 3.4].forEach(function (x) {
    add(g, CY(.32, .26, .4, 8), M(0xb98354), x, .2, .6);
    [0, 1, 2, 3].forEach(function (q) { add(g, SP(.15, 6, 5), M([0xe86a8f, 0xf4c20d, 0xffffff, 0xe86a8f][q]), x - .2 + q * .14, .6 + (q % 2) * .1, .6); });
  });
  add(g, BX(.8, .55, .35), M(0x8a3b1c), 1.6, .28, .9); add(g, BX(.3, .08, .08), M(0x333333), 1.6, .6, .9);
};
var MEPOS = { bus: [-2.5, .95, -.1], welcome: [0, 0, .2] };
var BACKPOS = { bus: { x: -7, z: 1.6, hide: false, ry: 0.5 }, def: { x: 0, z: -7.4, hide: true, ry: 0 } };

function setRole(id) {
  rid = id; var d = DEF[id];
  if (stage) scene.remove(stage); if (backG) { scene.remove(backG); backG = null; }
  stage = new THREE.Group(); scene.add(stage); oven = null; curSign = null;
  chimPos = hsList[2].userData.chim || new THREE.Vector3(11, 4, -5);
  hsList[4].visible = true;
  var sc = d.scene || id; SETS[sc](stage, d); drawSign();
  var mp = MEPOS[sc] || [0, 0, -.3]; meBase = mp[1];
  if (me) scene.remove(me);
  me = (d.model && cached(d.model)) ? cached(d.model).clone() : person(0x1d4e9e, 0x7a4a2e, true);
  me.position.set(mp[0], mp[1], mp[2]); me.rotation.y = FACE; scene.add(me);
  if (d.model) glb(d.model, 1.95, function (g) {
    if (!g || rid !== id) return; var p = me.position.clone(); scene.remove(me); me = g.clone(); me.position.copy(p); me.rotation.y = FACE; scene.add(me);
  });
  var bp = BACKPOS[sc] || BACKPOS.def;
  if (d.back) glb(d.back.name, d.back.h, function (g) {
    if (!g || rid !== id) return;
    backG = new THREE.Group(); var b = g.clone(); backG.add(b); backG.position.set(bp.x, 0, bp.z); backG.rotation.y = (bp.ry || 0) + BACKROT; scene.add(backG);
    if (bp.hide) hsList[4].visible = false;
  });
  preloadCustomers();
  var st0 = D.stats(id); lan = 3 + Math.round(st0.seen / st0.n * (MAXL - 3)); showLans();
}
function showLans() { order.forEach(function (idx, rank) { lans[idx].visible = rank < lan; }); }

/* ───────── Monde commun ───────── */
function build() {
  var C = THREE.Color;
  R = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
  R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.15;
  scene = new THREE.Scene(); scene.fog = new THREE.Fog(0xf2b184, 26, 110);
  cam = new THREE.PerspectiveCamera(42, 1, .1, 400);
  for (var k in T) { var o = T[k]; ['top', 'bot', 'fog', 'sun', 'hs'].forEach(function (n) { if (!(o[n] instanceof C)) o[n] = new C(o[n]); }); if (!o.sp.isVector3) { o.sp = new THREE.Vector3().fromArray(o.sp); o.dp = new THREE.Vector3().fromArray(o.dp).normalize(); } }
  tg = T.gold;
  cur = { top: T.gold.top.clone(), bot: T.gold.bot.clone(), fog: T.gold.fog.clone(), sun: T.gold.sun.clone(), hs: T.gold.hs.clone(), si: T.gold.si, hi: T.gold.hi, lamp: T.gold.lamp, sp: T.gold.sp.clone(), dp: T.gold.dp.clone() };
  skyU = { top: { value: new C() }, bot: { value: new C() } };
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(300, 16, 12), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
    vertexShader: 'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 top;uniform vec3 bot;varying float h;void main(){gl_FragColor=vec4(mix(bot,top,smoothstep(-.05,.55,h)),1.);}' })));
  sunL = new THREE.DirectionalLight(0xffffff, 1.5); sunL.castShadow = true; sunL.shadow.mapSize.set(1024, 1024); sunL.shadow.bias = -.0007;
  var sc = sunL.shadow.camera; sc.left = -24; sc.right = 24; sc.top = 18; sc.bottom = -12; sc.near = 1; sc.far = 70; scene.add(sunL);
  hemi = new THREE.HemisphereLight(0xffffff, 0x7a5a3a, .7); scene.add(hemi);
  GT = glowTex();
  sunDisc = new THREE.Mesh(new THREE.SphereGeometry(7, 16, 12), new THREE.MeshBasicMaterial({ fog: false })); scene.add(sunDisc);
  sunGlow = glow(0xffffff, 90, .8); scene.add(sunGlow);
  function plane(w, h, col, y, z) { var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M(col)); m.rotation.x = -Math.PI / 2; m.position.set(0, y, z); m.receiveShadow = true; scene.add(m); return m; }
  plane(220, 44, 0x7db356, 0, 0); plane(220, 6.5, 0xdca46a, .02, 3.6); plane(220, 9, 0xf0d9a0, .01, -24.5);
  var seaG = new THREE.PlaneGeometry(320, 110, 44, 22);
  var sea = new THREE.Mesh(seaG, new THREE.MeshStandardMaterial({ color: 0x1fa7b8, roughness: .35, metalness: .1, flatShading: true })); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -.12, -83); scene.add(sea);
  seaP = seaG.attributes.position; for (var i = 0; i < seaP.count; i++) seaB.push([seaP.getX(i), seaP.getY(i)]);
  [[-70, -120, 26, 20], [40, -130, 34, 24], [110, -125, 22, 14]].forEach(function (a) { var h = new THREE.Mesh(new THREE.ConeGeometry(a[2], a[3], 6), M(0x3c7a55)); h.position.set(a[0], a[3] / 2 - 1, a[1]); scene.add(h); });
  hsList = [house(-9.5, -4.5, 0x2fa4c9, 0xb23a48, 0xf4ead6, .08), house(-15.5, -2, 0xf2c14e, 0x2d6f8f, 0xd62839, -.06), house(10, -5, 0xe8743b, 0x2d6f8f, 0xf4ead6, -.07, true), house(16, -2.2, 0xe86a8f, 0x5b3a8c, 0xf4ead6, .05), house(0, -10.5, 0x7fcf8a, 0xb23a48, 0xf4ead6, 0)];
  palms = [palm(-6, -12, 6.5, .18), palm(5.5, -13, 7.2, -.2), palm(-19, -8, 6, .25), palm(20, -8, 6.8, -.15), palm(-3, -19, 6, .1), palm(13, -17, 6.4, -.12)];
  [-12.6, 12.6].forEach(function (x) { var p = new THREE.Mesh(CY(.1, .12, 5.8, 6), M(0x6b4a2a)); p.position.set(x, 2.9, -1.4); p.castShadow = true; scene.add(p); });
  for (var n = 0; n < MAXL; n++) {
    var u = n / (MAXL - 1), x2 = -12.6 + 25.2 * u, y2 = 5.7 - 1.3 * (1 - Math.pow(2 * u - 1, 2));
    var g2 = new THREE.Group(), lm = new THREE.MeshStandardMaterial({ color: rc([0xff8a3c, 0xff4d5e, 0xffc23c]), emissive: 0xff9a3c, emissiveIntensity: .5, roughness: .6 });
    lanMats.push(lm); g2.add(new THREE.Mesh(SP(.22, 8, 6), lm)); var gl = glow(0xffa34a, 2.6, 0); g2.add(gl); lanGl.push(gl);
    g2.position.set(x2, y2 - .3, -1.4); scene.add(g2); lans.push(g2);
  }
  var cp = []; for (var m2 = 0; m2 <= MAXL * 2; m2++) { var u2 = m2 / (MAXL * 2); cp.push(new THREE.Vector3(-12.6 + 25.2 * u2, 5.7 - 1.3 * (1 - Math.pow(2 * u2 - 1, 2)), -1.4)); }
  scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(cp), new THREE.LineBasicMaterial({ color: 0x3a2418 })));
  order = lans.map(function (_, i) { return i; }).sort(function (a, b) { return Math.abs(a - 6.5) - Math.abs(b - 6.5); });
  for (var s = 0; s < 10; s++) { var sm = new THREE.Mesh(SP(.4, 8, 6), new THREE.MeshBasicMaterial({ color: 0xe8e0d8, transparent: true, opacity: 0, depthWrite: false })); sm.userData.t = s / 10; scene.add(sm); smoke.push(sm); }
  for (var bI = 0; bI < 5; bI++) {
    var b = new THREE.Group(), bm = new THREE.MeshBasicMaterial({ color: 0x2a1f2d, side: THREE.DoubleSide });
    var w1 = new THREE.Mesh(new THREE.PlaneGeometry(.7, .2), bm); w1.geometry.translate(-.35, 0, 0);
    var w2 = new THREE.Mesh(new THREE.PlaneGeometry(.7, .2), bm); w2.geometry.translate(.35, 0, 0); b.add(w1, w2);
    b.userData = { w1: w1, w2: w2, a: bI * 1.3, r: 12 + bI * 2.2, y: 10 + bI * .9 }; scene.add(b); birds.push(b);
  }
  dg = new THREE.BufferGeometry(); var dp = new Float32Array(90 * 3);
  for (var d = 0; d < 90; d++) { dp[d * 3] = (Math.random() - .5) * 34; dp[d * 3 + 1] = Math.random() * 8; dp[d * 3 + 2] = Math.random() * 14 - 4; }
  dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xffe2a8, size: .12, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(dust);
  clk = new THREE.Clock();
}

/* ───────── Interface ───────── */
function tx(k) { return D.x(k); }
function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
var MODES = [{ xp: 8, fast: 4, tr: true }, { xp: 10, fast: 4, tr: false }, { xp: 12, fast: 10 }, { xp: 15, fast: 15 }];
var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function avg(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : 0; }
function r1(n) { return String(Math.round(n * 10) / 10).replace('.', ','); }
function kindKey(k) { return { 'new': 'sessnew', due: 'sessdue', mix: 'sessmix', free: 'sessfree' }[k] || 'sessnew'; }
function hud() {
  if (!rid) return; var L = D.UI[nl()], d = DEF[rid];
  $('rsTitle').textContent = d.emoji + ' ' + (d.title ? d.title[nl()] : d.role[nl()]);
  $('rsSub').textContent = d.role[nl()] + ' · ' + d.place[nl()] + (run ? ' · ' + tx(kindKey(run.kind)) : '');
  $('rsXp').textContent = ((window.S && S.xp) || 0) + ' XP';
  var n = run ? run.served : 0, tot = run ? run.n : 6; $('rsBar').style.width = Math.round(n / tot * 100) + '%';
  $('rsStat').textContent = (run ? L.client + ' ' + Math.min(n + (active ? 1 : 0), tot) + '/' + tot + ' · ✓ ' + r1(run.correct) : '') + (run && run.rts.length ? ' · ⏱ ' + r1(avg(run.rts)) + ' s' : '') + (streak > 1 ? ' · 🔥 ' + streak : '');
}
function domBuild() {
  root = $(SCREEN);
  root.innerHTML =
    '<canvas id="rsCanvas"></canvas><div class="rs-vig"></div><div class="rs-bubs" id="rsBubs"></div>' +
    '<div class="rs-top"><div class="rs-row"><button type="button" class="rs-btn" id="rsBack" aria-label="Carte">←</button>' +
    '<div class="rs-title"><b id="rsTitle"></b><span id="rsSub"></span></div><span class="rs-chip" id="rsXp"></span>' +
    '<button type="button" class="rs-chip" id="rsTime" aria-label="Moment de la journée">🕒</button></div>' +
    '<div class="rs-prog"><i id="rsBar"></i></div><div class="rs-stat" id="rsStat"></div></div>' +
    '<div class="rs-sheet" id="rsSheet" hidden><div class="rs-mode" id="rsMode"></div><div class="rs-say"><span id="rsSay"></span>' +
    '<button type="button" class="rs-mini" id="rsSpeak" aria-label="Écouter">🔊</button><button type="button" class="rs-mini" id="rsHint" aria-label="Traduction">?</button></div>' +
    '<div class="rs-hint" id="rsHintTxt"></div><div class="rs-think" id="rsThink" hidden><span id="rsThinkTxt"></span><i class="rs-thinkbar" id="rsThinkBar"></i><button type="button" class="rs-opt" id="rsThinkSkip"></button></div><div class="rs-opts" id="rsOpts"></div>' +
    '<div class="rs-build" id="rsBuild" hidden><div class="rs-line" id="rsLine"></div><div class="rs-bank" id="rsBank"></div>' +
    '<div class="rs-row2"><button type="button" class="rs-opt" id="rsClr"></button><button type="button" class="rs-opt rs-primary" id="rsChk"></button></div></div>' +
    '<div class="rs-type" id="rsType" hidden><input id="rsInp" type="text" autocomplete="off" autocapitalize="sentences" spellcheck="false">' +
    '<div class="rs-row2"><button type="button" class="rs-opt" id="rsHb"></button><button type="button" class="rs-opt" id="rsMic"></button><button type="button" class="rs-opt rs-primary" id="rsGo"></button></div></div>' +
    '<div class="rs-fb" id="rsFb"></div></div>' +
    '<div class="rs-sas" id="rsSas" hidden><div class="rs-saswrap"><div class="rs-saswave"></div><div class="rs-sastitle" id="rsSasT"></div><div class="rs-sasw" id="rsSasW"></div><button type="button" class="rs-opt" id="rsSasPause"></button><button type="button" class="rs-opt rs-primary" id="rsSasLight"></button></div></div>' +
    '<div class="rs-result" id="rsRes" hidden><div class="rs-card"><div class="rs-big" id="rsResTitle"></div><div class="rs-stars" id="rsResStars"></div>' +
    '<div class="rs-resstat" id="rsResStat"></div><div class="rs-resnote" id="rsResNote"></div><div class="rs-resbtn" id="rsResBtns"></div></div></div>';
  canvas = $('rsCanvas');
  $('rsBack').onclick = function () { showScreen('screen-roles'); };
  $('rsSasPause').onclick = function () { $('rsSas').hidden = true; if (window.S) S.breakUntil = Date.now() + 5 * 6e4; if (typeof window.saveGame === 'function') window.saveGame(); run.done = true; showScreen('screen-roles'); };
  $('rsSasLight').onclick = function () { run.adj = -1; run.light = true; run.paused = false; $('rsSas').hidden = true; spawnT = .6; };
  $('rsTime').onclick = function () { timeMode = (timeMode + 1) % 4; $('rsTime').textContent = TI[timeMode]; applyTime(); };
  $('rsSpeak').onclick = function () { if (active) speak(D.fill((active.cur || DEF[rid].ex[active.i])[0][tl()])); };
  $('rsHint').onclick = function () { if (!active) return; if (active.mode === 1 || active.mode === 2) active.peek = true; $('rsHintTxt').textContent = D.fill((active.cur || DEF[rid].ex[active.i])[0][nl()]); };
  root.addEventListener('pointermove', function (e) { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; });
}
function speak(txt) {
  if (typeof window.speakW === 'function') { try { window.speakW(txt); return; } catch (e) {} }
  try { var u = new SpeechSynthesisUtterance(txt); u.lang = SPEAK[tl()]; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {}
}
function applyTime() {
  var m = TM[timeMode];
  if (m === 'auto') { var h = new Date().getHours(); m = (h >= 7 && h < 16) ? 'day' : ((h >= 16 && h < 19) || h === 6) ? 'gold' : 'night'; }
  tg = T[m];
}

/* ───────── Niveau : déroulé d’un palier ───────── */
function medRt(mode) { var a = window.S && S.rts && S.rts[mode]; if (!a || a.length < 10) return null; var b = a.slice().sort(function (x, y) { return x - y; }); return b[Math.floor(b.length / 2)]; }
function noteRt(mode, cr, rt) { if (!window.S || cr < .75) return; S.rts = S.rts || {}; var a = S.rts[mode] = S.rts[mode] || []; a.push(rt); if (a.length > 30) a.shift(); }
function showSas(why) {
  run.paused = true; if (window.LV_LOG) LV_LOG.sas();
  $('rsSasT').textContent = tx('sas'); $('rsSasW').textContent = tx(why); $('rsSasPause').textContent = tx('pause5'); $('rsSasLight').textContent = tx('light'); $('rsSas').hidden = false;
}
/* Si… alors… : fatigue (ralentissement, erreurs, durée) → sas ; sous-charge (tout juste et très vite) → +1 cran */
function checkFatigue() {
  if (run.sasShown || run.i < 3) return false;
  var h5 = run.hist.slice(-5), h3 = run.hist.slice(-3), h6 = run.hist.slice(-6), mins = (performance.now() - run.t0) / 6e4, why = null;
  var errs = h5.filter(function (x) { return x.cr < .5; }).length;
  var slow3 = h3.length === 3 && h3.every(function (x) { var md = medRt(x.mode); return md && x.rt > 1.6 * md; });
  if (slow3) why = 'sas_slow'; else if (h5.length >= 5 && errs >= 2) why = 'sas_err'; else if (mins >= 12) why = 'sas_time';
  if (why) { run.sasShown = true; showSas(why); return true; }
  if (!run.boost && !run.light && h6.length === 6 && h6.every(function (x) { var md = medRt(x.mode); return x.cr >= 1 && md && x.rt < .6 * md; })) { run.adj = 1; run.boost = true; run.toast = tx('levelup'); }
  return false;
}
function hlModel(model, user) {
  var frag = document.createDocumentFragment(), ut = D.norm(user || '').split(' '), ws = model.split(' '), diff = [];
  ws.forEach(function (w, k) { var n = D.norm(w); if (n && ut.length > 1 && ut.indexOf(n) < 0) diff.push({ k: k, n: n.length }); });
  var keep = diff.sort(function (a, b) { return b.n - a.n; }).slice(0, 2).map(function (d) { return d.k; });
  ws.forEach(function (w, k) { if (k) frag.appendChild(document.createTextNode(' ')); if (keep.indexOf(k) >= 0) frag.appendChild(el('mark', 'rs-hl', w)); else frag.appendChild(document.createTextNode(w)); });
  return frag;
}
function startRun(sess) {
  cust.forEach(function (c) { scene.remove(c.p); }); cust = []; active = null; streak = 0;
  run = { i: 0, served: 0, items: sess.items, n: sess.items.length, correct: 0, rts: [], fast: 0, done: false, kind: sess.kind, hist: [], t0: performance.now(), adj: 0, paused: false, sasShown: false, lastFail: null, toast: null };
  $('rsSas').hidden = true;
  spawnT = 1.2; $('rsSheet').hidden = true; $('rsRes').hidden = true; hud();
}
function spawn() {
  var side = Math.random() < .5 ? -1 : 1, p = actor(); p.position.set(side * 14, 0, 4.5 + Math.random() * 1.2); scene.add(p);
  var it = run.items[run.i++]; cust.push({ p: p, s: 'in', t: 0, i: it.i, mode: Math.max(0, Math.min(3, it.mode + (run.adj || 0))), prac: it.prac, open: it.open, side: side, tx: (Math.random() * 2 - 1) * 2.4, tz: 3.2 + Math.random() * .5 });
}
function askName(c) {
  var inp = $('rsInp'); $('rsOpts').hidden = true; $('rsBuild').hidden = true; $('rsType').hidden = false;
  $('rsMode').textContent = tx('nameq'); inp.value = ''; inp.disabled = false; inp.placeholder = tx('nameph'); $('rsHb').hidden = true; $('rsMic').hidden = true;
  $('rsGo').textContent = tx('ok'); $('rsGo').disabled = false;
  function go() { var v = inp.value.trim().slice(0, 20); if (!v) return; window.S.playerName = v; if (typeof window.saveGame === 'function') window.saveGame(); ask(c); }
  $('rsGo').onclick = go; inp.onkeydown = function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); go(); } };
  setTimeout(function () { try { inp.focus(); } catch (err) {} }, 60);
}
function ask(c, e2) {
  active = c; var L = tl(), e = e2 || DEF[rid].ex[c.i], m = MODES[c.mode]; c.cur = e;
  if (!e2 && rid === 'welcome' && c.i === 1 && window.S && !S.playerName) {
    $('rsSay').textContent = D.fill(e[0][L]); $('rsHintTxt').textContent = m.tr ? D.fill(e[0][nl()]) : ''; $('rsFb').textContent = '';
    $('rsSheet').hidden = false; hud(); speak(D.fill(e[0][L])); askName(c); return;
  }
  c.hints = 0; c.peek = false; c.tries = 0;
  $('rsSay').textContent = D.fill(e[0][L]); $('rsHintTxt').textContent = m.tr ? D.fill(e[0][nl()]) : '';
  $('rsFb').textContent = ''; $('rsFb').className = 'rs-fb';
  var fq = D.frequent(rid, c.i) && !e2;
  $('rsMode').className = 'rs-mode' + (fq ? ' rs-warn' : '');
  $('rsMode').textContent = (run.toast ? '⬆ ' + run.toast + ' · ' : '') + (c.open && !e2 ? tx('openback') + ' · ' : '') + (fq ? '⚠ ' + tx('trapbadge') + ' · ' : '') + (e.em && c.mode <= 1 ? e.em + '  ' : '') + tx(c.mode <= 1 ? 'm1' : c.mode === 2 ? 'm3' : 'm4'); run.toast = null;
  $('rsOpts').hidden = true; $('rsBuild').hidden = true; $('rsType').hidden = true;
  if (c.mode <= 1) buildChoices(c, e, L, m); else if (c.mode === 2) buildBank(c, e, L); else buildType(c, e, L);
  $('rsSheet').hidden = false; c.t0 = performance.now(); hud();
  speak(D.fill(e[0][L]));
  /* effet de génération : réfléchir AVANT de voir les choix (modes de reconnaissance seulement, séances de 4 clients ou plus) */
  $('rsThink').hidden = true;
  if (c.mode <= 1 && run.n > 3 && !(window.S && S.gen === false)) {
    var ms = c.mode === 1 ? 2500 : 1500, box = $('rsOpts'); box.hidden = true; $('rsThink').hidden = false;
    $('rsThinkTxt').textContent = tx('think'); $('rsThinkSkip').textContent = tx('skip'); var bar = $('rsThinkBar'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = 'rsThink ' + ms + 'ms linear forwards';
    var go = function () { if (active !== c || c.done || c.shown) return; c.shown = true; $('rsThink').hidden = true; box.hidden = false; c.t0 = performance.now(); };
    c.shown = false; $('rsThinkSkip').onclick = go; setTimeout(go, ms);
  }
}
function buildChoices(c, e, L, m) {
  var gen = D.G[Math.floor(Math.random() * D.G.length)], nlg = nl();
  var opts = shuffle([{ t: e[1][L], n: e[1][nlg], ok: 1 }, { t: e[2][L], n: e[2][nlg] }, { t: gen[L], n: gen[nlg] }]);
  var box = $('rsOpts'); box.innerHTML = ''; box.hidden = false;
  opts.forEach(function (o) {
    var b = el('button', 'rs-opt', D.fill(o.t)); b.type = 'button'; b.dataset.ok = o.ok ? '1' : '';
    if (m.tr) b.appendChild(el('small', '', D.fill(o.n)));
    b.onclick = function () {
      var mdl = D.fill(e[1][L]), usr = D.fill(o.t);
      if (o.ok) resolve(c, { r: c.tries ? 'retry' : 'perfect', credit: c.tries ? .5 : 1, model: mdl, user: usr }, b);
      else if (!c.tries) { c.tries = 1; b.disabled = true; b.classList.add('bad'); $('rsFb').textContent = tx('tryagain'); $('rsFb').className = 'rs-fb part'; }
      else resolve(c, { r: 'wrong', credit: 0, model: mdl, user: usr }, b);
    };
    box.appendChild(b);
  });
}
function buildBank(c, e, L) {
  var okS = D.fill(e[1][L]), words = okS.split(' '), okN = words.map(D.norm);
  var pool = (D.fill(e[2][L]) + ' ' + D.fill(D.G[Math.floor(Math.random() * D.G.length)][L])).split(' ').filter(function (w) { return /[a-zà-ÿ0-9]/i.test(w) && okN.indexOf(D.norm(w)) < 0; });
  var all = shuffle(words.concat(shuffle(pool).slice(0, 2)).map(function (w, i) { return { t: w, i: i }; }));
  c.sel = []; var line = $('rsLine'), bank = $('rsBank'); line.innerHTML = ''; bank.innerHTML = ''; $('rsBuild').hidden = false;
  $('rsClr').textContent = tx('clr'); $('rsChk').textContent = tx('ok'); $('rsClr').disabled = false; $('rsChk').disabled = false;
  function redraw() {
    line.innerHTML = '';
    c.sel.forEach(function (w) { var b = el('button', 'rs-w on', w.t); b.type = 'button'; b.onclick = function () { if (c.done) return; c.sel.splice(c.sel.indexOf(w), 1); redraw(); }; line.appendChild(b); });
    [].forEach.call(bank.children, function (b) { b.disabled = c.done || c.sel.some(function (w) { return w.i === +b.dataset.i; }); });
  }
  all.forEach(function (w) { var b = el('button', 'rs-w', w.t); b.type = 'button'; b.dataset.i = w.i; b.onclick = function () { if (c.done) return; c.sel.push(w); redraw(); }; bank.appendChild(b); });
  $('rsClr').onclick = function () { if (c.done) return; c.sel = []; redraw(); };
  $('rsChk').onclick = function () { if (c.done || !c.sel.length) return; var sent = c.sel.map(function (w) { return w.t; }).join(' '), rj = D.judgeStrict(sent, e, L); rj.user = sent; resolve(c, rj, $('rsChk')); };
}
function buildType(c, e, L) {
  $('rsType').hidden = false; var inp = $('rsInp'); inp.value = ''; inp.disabled = false; inp.placeholder = tx('ph');
  $('rsHb').hidden = false; $('rsHb').textContent = tx('hint'); $('rsGo').textContent = tx('ok'); $('rsMic').textContent = tx('mic'); $('rsHb').disabled = false; $('rsGo').disabled = false;
  function go() { if (c.done) return; var v = inp.value.trim(); if (!v) return; var rj = D.judge(v, e, L); rj.user = v; resolve(c, rj, $('rsGo')); }
  $('rsGo').onclick = go; inp.onkeydown = function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); go(); } };
  $('rsHb').onclick = function () { if (c.done) return; var okS = D.fill(e[1][L]); c.hints = (c.hints || 0) + 1; if (c.hints === 1) $('rsHintTxt').textContent = D.maskHint(okS); else { $('rsHintTxt').textContent = okS; c.hints = 2; } };
  $('rsMic').hidden = !SR || L === 'ht';
  $('rsMic').onclick = function () { try { var r = new SR(); r.lang = SPEAK[L]; r.interimResults = false; r.onresult = function (ev) { inp.value = ev.results[0][0].transcript; }; r.start(); } catch (err) {} };
  setTimeout(function () { try { inp.focus(); } catch (err) {} }, 60);
}
function resolve(c, res, btn) {
  if (c.done) return; c.done = true;
  var rt = (performance.now() - c.t0) / 1000, L = D.UI[nl()], fb = $('rsFb'), m = MODES[c.mode], e1 = DEF[rid].ex[c.i], cur = c.cur || e1, chain = !!cur.next, nt = 1; for (var q = e1; q.next; q = q.next) nt++;
  [].forEach.call($('rsOpts').children, function (b) { b.disabled = true; if (b.dataset.ok) b.classList.add('ok'); else if (b === btn) b.classList.add('bad'); });
  [].forEach.call(document.querySelectorAll('#rsBank .rs-w,#rsLine .rs-w'), function (b) { b.disabled = true; });
  ['rsClr', 'rsChk', 'rsHb', 'rsGo', 'rsInp'].forEach(function (id) { var n = $(id); if (n) n.disabled = true; });
  if (!chain) run.served++; run.rts.push(rt);
  var cr = res.credit; if (cr > 0) { if (c.hints >= 2) cr *= .25; else if (c.hints === 1 || c.peek) cr *= .75; }
  run.hist.push({ cr: cr, rt: rt, mode: c.mode }); noteRt(c.mode, cr, rt); if (cr < .5 && !c.prac) run.lastFail = { i: c.i }; if (window.LV_LOG) LV_LOG.answer(cr < .5);
  run.correct += cr / nt; c.sum = (c.sum || 0) + cr; c.nn = (c.nn || 0) + 1;
  if (!c.prac && !chain) D.srsUpdate(rid, c.i, c.sum / c.nn);
  var xp = Math.round((m.xp * cr + (cr >= 1 && rt < m.fast ? 5 : 0)) * (c.prac ? .5 : 1)); if (cr >= 1 && rt < m.fast) run.fast++;
  if (xp > 0 && typeof window.gainXP === 'function') window.gainXP(xp, btn);
  if (cr >= .75) { streak++; } else { streak = 0; }
  var pre = { perfect: tx('perfect'), retry: tx('retry'), word: tx('word'), good: tx('good'), close: tx('close'), order: tx('order'), trap: tx('trap'), wrong: L.miss }[res.r] || '';
  fb.textContent = (cr >= 1 ? '✓ ' : '') + pre; if (res.r !== 'perfect') { fb.appendChild(document.createTextNode(' ')); fb.appendChild(hlModel(res.model, res.user)); } if (cr >= 1 && rt < m.fast) fb.appendChild(document.createTextNode(' ⚡')); fb.className = 'rs-fb ' + (cr >= 1 ? 'good' : cr > 0 ? 'part' : 'miss');
  var st1 = D.stats(rid); lan = Math.max(lan, 3 + Math.round(st1.seen / st1.n * (MAXL - 3))); showLans();
  if (typeof window.saveGame === 'function') window.saveGame();
  if (!chain) { c.s = cr > 0 ? 'happy' : 'sad'; c.t = 0; } hud();
  setTimeout(function () { if (active === c && chain) { c.done = false; ask(c, cur.next); return; } if (active === c) { $('rsSheet').hidden = true; active = null; c.s = 'out'; hud(); } }, res.r === 'perfect' ? 1700 : 3000);
}
function finish() {
  if (window.S) S.sessionsDone = (S.sessionsDone || 0) + 1;
  run.done = true; var L = D.UI[nl()], id = rid, cor = run.correct, st = D.stars(id);
  var bonus = run.kind === 'free' ? 0 : Math.round(cor * 3); if (bonus && typeof window.gainXP === 'function') window.gainXP(bonus);
  $('rsResTitle').textContent = tx('done') + ' · ' + tx(kindKey(run.kind));
  $('rsResStars').textContent = '★'.repeat(st) + '☆'.repeat(3 - st);
  $('rsResStat').textContent = r1(cor) + '/' + run.n + ' · ⏱ ' + r1(avg(run.rts)) + ' s' + (run.fast ? ' · ⚡ ' + run.fast : '') + (bonus ? ' · +' + bonus + ' XP' : '');
  var nd = D.dueLabel(D.nextDue()), note = run.kind === 'free' ? tx('freehint') : (nd ? tx('nextrev') + ' : ' + nd : '');
  if (window.LV_LOG) LV_LOG.session((performance.now() - run.t0) / 6e4);
  /* effet Zeigarnik : la dernière phrase ratée reste « ouverte » et revient en premier à la prochaine séance */
  if (run.lastFail && run.kind !== 'free' && window.S) { S.open = { u: id, i: run.lastFail.i }; var ox = DEF[id].ex[run.lastFail.i]; note += '\n' + tx('openwait') + ' ' + tx('openmore') + ' « ' + D.fill(ox[0][tl()]) + ' »'; }
  else if (window.S && S.open && S.open.u === id) S.open = null;
  $('rsResNote').textContent = note; $('rsResNote').style.whiteSpace = 'pre-line';
  var old = document.querySelector('#rsRes .rs-intent'); if (old) old.remove();
  var box = $('rsResBtns'); box.innerHTML = '';
  function btn(label, fn, cls) { var b = el('button', 'rs-opt ' + (cls || ''), label); b.type = 'button'; b.onclick = fn; box.appendChild(b); }
  /* intention d’implémentation : « Si [moment], alors 2 minutes de village » */
  if (window.S && !S.intent && run.kind !== 'free' && window.LV_INTENT) {
    var ib = el('div', 'rs-intent'); ib.appendChild(el('div', 'rs-intq', tx('intentq'))); var row = el('div', 'rs-introw');
    [0, 1, 2].forEach(function (k) { var c = el('button', 'rs-w', tx('cue' + k)); c.type = 'button'; c.onclick = function () { LV_INTENT.set(k); ib.innerHTML = ''; ib.appendChild(el('div', 'rs-intq', tx('intentset') + ' ' + tx('cue' + k) + ' → 2 min')); var cal = el('button', 'rs-opt', '📅 ' + tx('addcal')); cal.type = 'button'; cal.onclick = function () { LV_INTENT.ics(k); }; ib.appendChild(cal); }; row.appendChild(c); });
    ib.appendChild(row); box.parentNode.insertBefore(ib, box);
  }
  var sg = D.suggest();
  if (sg) btn('▶ ' + tx('cont') + ' — ' + (DEF[sg.id].title ? DEF[sg.id].title[nl()] : DEF[sg.id].role[nl()]), function () { play(sg.id); }, 'rs-primary');
  else btn('✓ ' + tx('allgood'), function () { showScreen('screen-roles'); }, 'rs-primary');
  var d = DEF[id]; if (st >= 1 && d.ai && typeof window.openDialogue === 'function' && window.LOCATIONS) btn('💬 ' + L.chat, function () { try { openDialogue(d.ai.loc, d.ai.npc); } catch (e) { console.warn(e); } });
  btn('🗺️ ' + L.map, function () { showScreen('screen-roles'); });
  $('rsRes').hidden = false;
}

/* ───────── Village vivant : les habitants marchent, discutent et réagissent à toi, même quand tu réponds ───────── */
var LANES = [1.9, 2.4, 4.9, 5.7];
function nameSet() { return !!(window.S && S.playerName); }
function ambBubble(a, line, dur, me) {
  if (!line || amb.bubs.length >= 3) return;
  var b = el('div', 'rs-bub' + (me ? ' me' : '')); b.appendChild(el('span', '', line.t)); b.appendChild(el('small', '', line.n));
  b.onclick = function () { b.classList.toggle('tr'); }; $('rsBubs').appendChild(b); amb.bubs.push({ a: a, el: b, t: dur });
}
function ambSpawn(o) {
  o = o || {}; var side = o.side || (Math.random() < .5 ? -1 : 1), lane = o.lane != null ? o.lane : LANES[Math.floor(Math.random() * LANES.length)];
  var p = actor(); p.position.set(side * 21 + (o.off || 0) * side, 0, lane); scene.add(p);
  var a = { p: p, d: -side, z: lane, sp: o.sp || 1.3 + Math.random() * .7, s: 'walk', t: 0, kind: o.kind || 'solo', stopX: o.stopX, said: false, partner: null, lines: o.lines || null, k: 0 };
  amb.list.push(a); return a;
}
function ambSpawnPair() {
  var side = Math.random() < .5 ? -1 : 1, lane = LANES[Math.floor(Math.random() * LANES.length)], sp = 1.2 + Math.random() * .4, sx = (Math.random() < .5 ? -1 : 1) * (4 + Math.random() * 4);
  var a = ambSpawn({ side: side, lane: lane, sp: sp, kind: 'pair', stopX: sx }), b = ambSpawn({ side: side, lane: lane, sp: sp, kind: 'pair', stopX: sx, off: 1.2 });
  a.partner = b; b.partner = a; a.lead = true;
}
function ambGreet(kind) {
  var side = Math.random() < .5 ? -1 : 1, seq = kind === 'new' ? [ambLineIdx('newc', 0), ambLineIdx('newc', 2)] : kind === 'away2' ? [ambLineIdx('away2', 0), ambLineIdx('away2', 1)] : [ambLineIdx('away1', 0), ambLineIdx('away1', 1)];
  var a = ambSpawn({ side: side, lane: 1.9, sp: 2.1, kind: 'greet', lines: seq }); a.target = side * 3.9; return a;
}
function ambLineIdx(k, i) { return D.ambLine(k, i); }
function ambRemove(a) { scene.remove(a.p); amb.list.splice(amb.list.indexOf(a), 1); amb.bubs = amb.bubs.filter(function (b) { if (b.a === a) { b.el.remove(); return false; } return true; }); }
function ambClear() { amb.list.slice().forEach(ambRemove); amb.bubs.forEach(function (b) { b.el.remove(); }); amb.bubs = []; amb.ev = null; }
function ambStart() {
  ambClear(); amb.t = 1.2; amb.evT = 0; if (!window.S) return;
  var last = window.S_game && S_game.lastPlayDate, days = null, now = new Date(), kind = null, tk = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  if (last) { var q = String(last).split('-'); if (q.length === 3) days = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - new Date(+q[0], +q[1] - 1, +q[2])) / 864e5); }
  if (days !== null && days >= 14) kind = 'away2'; else if (days !== null && days >= 3) kind = 'away1'; else if ((S.sessionsDone || 0) < 3) kind = 'new';
  if (kind && kind !== 'new' && S.lastGreet === tk) kind = null;
  if (kind) { amb.ev = kind; if (kind !== 'new') S.lastGreet = tk; }
}
function ambUpdate(dt, t) {
  if (amb.ev) { amb.evT += dt; if (amb.evT >= 2.4) { ambGreet(amb.ev); amb.ev = null; } }
  amb.t -= dt;
  if (amb.t <= 0 && amb.list.length < 5) { if (Math.random() < .35 && amb.list.length < 3) ambSpawnPair(); else ambSpawn(); amb.t = 3 + Math.random() * 3.5; }
  for (var i = amb.list.length - 1; i >= 0; i--) {
    var a = amb.list[i], p = a.p, mv = false; a.t += dt;
    if (a.s === 'walk') {
      p.position.x += a.d * a.sp * dt; p.rotation.y = (a.d > 0 ? Math.PI / 2 : -Math.PI / 2) + FACE; mv = true;
      if (a.kind === 'solo' && !a.said && Math.abs(p.position.x) < 6) { a.said = true; if (Math.random() < .55) ambBubble(a, (nameSet() && Math.random() < .15) ? D.ambLine('call') : D.chatLine(), 3.8, false); }
      if (a.kind === 'pair' && !a.chatted && a.stopX != null && (a.d > 0 ? p.position.x >= a.stopX : p.position.x <= a.stopX) && a.partner && a.partner.s === 'walk' && Math.abs(a.partner.p.position.x - p.position.x) < 2.2) { a.s = 'chat'; a.t = 0; a.chatted = true; if (a.lead) { a.next = 0; a.dur = 7 + Math.random() * 3; } }
      if (a.kind === 'greet' && (a.d > 0 ? p.position.x >= a.target : p.position.x <= a.target)) { a.s = 'talk'; a.t = 0; a.k = 0; p.rotation.y = (p.position.x > 0 ? -Math.PI / 2 : Math.PI / 2) + FACE; ambBubble(a, a.lines[0], 5.5, true); }
    } else if (a.s === 'chat') {
      var q = a.partner; if (!q || amb.list.indexOf(q) < 0) { a.s = 'walk'; continue; }
      p.rotation.y = (q.p.position.x > p.position.x ? Math.PI / 2 : -Math.PI / 2) + FACE + Math.sin(t * 2 + i) * .06;
      if (a.lead) { a.next -= dt; if (a.next <= 0) { ambBubble(a.k % 2 ? q : a, D.chatLine(), 3.4, false); a.k++; a.next = 3.4; } if (a.t > a.dur) { a.s = 'walk'; q.s = 'walk'; } }
    } else if (a.s === 'talk') {
      if (a.t > 5.6 && a.k === 0) { a.k = 1; ambBubble(a, a.lines[1], 5.5, true); }
      if (a.t > 11.4) { a.s = 'walk'; a.d = p.position.x > 0 ? 1 : -1; }
    }
    walk(p, mv, t, i + 7);
    if (Math.abs(p.position.x) > 23) ambRemove(a);
  }
  /* bulles : suivent la tête de l’habitant, masquées si elles passent sous le panneau de réponse */
  var W = root.clientWidth || innerWidth, H = root.clientHeight || innerHeight, sheet = $('rsSheet'), limit = sheet && !sheet.hidden ? H - sheet.offsetHeight - 6 : H - 6;
  for (var j = amb.bubs.length - 1; j >= 0; j--) {
    var bb = amb.bubs[j]; bb.t -= dt;
    if (bb.t <= 0 || amb.list.indexOf(bb.a) < 0) { bb.el.remove(); amb.bubs.splice(j, 1); continue; }
    var v = new THREE.Vector3(bb.a.p.position.x, 2.75, bb.a.p.position.z).project(cam), sx = (v.x + 1) / 2 * W, sy = (1 - v.y) / 2 * H;
    bb.el.style.left = Math.max(70, Math.min(W - 70, sx)) + 'px'; bb.el.style.top = sy + 'px'; bb.el.style.visibility = (v.z < 1 && sy < limit && sy > 60) ? 'visible' : 'hidden';
  }
}

/* ───────── Boucle ───────── */
function resize() { if (!R || !root) return; var w = root.clientWidth || innerWidth, h = root.clientHeight || innerHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
function walk(p, mv, t, n) {
  var ud = p.userData;
  if (ud.glb) { p.position.y = mv ? Math.abs(Math.sin(t * 9 + n)) * .07 : 0; return; }
  ud.l[0].rotation.x = mv ? Math.sin(t * 9) * .55 : 0; ud.l[1].rotation.x = mv ? -Math.sin(t * 9) * .55 : 0;
  ud.b.position.y = 1.05 + (mv ? Math.abs(Math.sin(t * 9)) * .05 : 0);
}
function frame(my) {
  if (!running || my !== loopId) return;
  requestAnimationFrame(function () { frame(my); });
  var dt = Math.min(clk.getDelta(), .05), t = clk.elapsedTime, k = Math.min(1, dt * 2);
  cur.top.lerp(tg.top, k); cur.bot.lerp(tg.bot, k); cur.fog.lerp(tg.fog, k); cur.sun.lerp(tg.sun, k); cur.hs.lerp(tg.hs, k); cur.sp.lerp(tg.sp, k); cur.dp.lerp(tg.dp, k);
  cur.si += (tg.si - cur.si) * k; cur.hi += (tg.hi - cur.hi) * k; cur.lamp += (tg.lamp - cur.lamp) * k;
  skyU.top.value.copy(cur.top); skyU.bot.value.copy(cur.bot); scene.fog.color.copy(cur.fog);
  sunL.color.copy(cur.sun); sunL.intensity = cur.si; sunL.position.copy(cur.sp); hemi.color.copy(cur.hs); hemi.intensity = cur.hi;
  var dd = cur.dp.clone().normalize().multiplyScalar(230); sunDisc.position.copy(dd); sunDisc.material.color.copy(cur.sun); sunGlow.position.copy(dd); sunGlow.material.color.copy(cur.sun);
  winMats.forEach(function (m) { m.emissiveIntensity = cur.lamp * 1.4; });
  lanMats.forEach(function (m) { m.emissiveIntensity = .5 + cur.lamp * 1.1; });
  lanGl.forEach(function (g) { g.material.opacity = Math.min(1, cur.lamp * .6); });
  for (var i = 0; i < seaP.count; i++) { var b = seaB[i]; seaP.setZ(i, Math.sin(b[0] * .13 + t * 1.1) * .28 + Math.cos(b[1] * .22 + t * 1.5) * .22); } seaP.needsUpdate = true;
  palms.forEach(function (p) { p.rotation.z = Math.sin(t * .8 + p.userData.ph) * .012; });
  smoke.forEach(function (m) { var u = m.userData; u.t = (u.t + dt * .14) % 1; m.position.set(chimPos.x + u.t * 1.6 + Math.sin(u.t * 6) * .2, chimPos.y + u.t * 4, chimPos.z); m.scale.setScalar(.5 + u.t * 1.8); m.material.opacity = Math.sin(u.t * Math.PI) * .35; });
  if (oven) oven.material.emissiveIntensity = 1.1 + Math.sin(t * 6) * .35;
  birds.forEach(function (b) { var u = b.userData; u.a += dt * .35; b.position.set(Math.cos(u.a) * u.r, u.y + Math.sin(u.a * 2) * .6, -14 + Math.sin(u.a) * 8); b.rotation.y = -u.a; var f = Math.sin(t * 9 + u.a * 3) * .7; u.w1.rotation.z = f; u.w2.rotation.z = -f; });
  var dpA = dg.attributes.position; for (var d = 0; d < 90; d++) { var y = dpA.getY(d) + dt * .12; dpA.setY(d, y > 8 ? 0 : y); dpA.setX(d, dpA.getX(d) + Math.sin(t + d) * dt * .1); } dpA.needsUpdate = true;
  dust.material.opacity = .15 + Math.max(0, 1 - cur.lamp) * .4;
  if (me.userData.glb) { me.position.y = meBase + Math.sin(t * 2) * .015; } else { me.userData.b.position.y = 1.05 + Math.sin(t * 2) * .02; me.userData.h.rotation.z = Math.sin(t * .9) * .08; }
  /* clients */
  if (run && !run.done) {
    spawnT -= dt;
    if (spawnT <= 0 && !cust.some(function (c) { return c.s !== 'out'; }) && run.i < run.n && !run.paused) { if (!checkFatigue()) { spawn(); spawnT = 1; } }
    if (run.i >= run.n && !cust.length && run.served >= run.n) { finish(); }
  }
  ambUpdate(dt, t);
  for (var n = cust.length - 1; n >= 0; n--) {
    var c = cust[n], p = c.p, mv = false, sp = 3.2; c.t += dt;
    if (c.s === 'in') { var dx = c.tx - p.position.x, dz = c.tz - p.position.z, dl = Math.hypot(dx, dz); if (dl < .15) { c.s = 'wait'; c.t = 0; p.rotation.y = Math.PI + FACE; ask(c); } else { p.position.x += dx / dl * sp * dt; p.position.z += dz / dl * sp * dt; p.rotation.y = Math.atan2(dx, dz) + FACE; mv = true; } }
    else if (c.s === 'wait') { p.rotation.y = Math.PI + FACE + Math.sin(t * 1.2 + n) * .12; }
    else if (c.s === 'happy') { p.position.y = Math.abs(Math.sin(c.t * 7)) * .35; }
    else if (c.s === 'sad') { p.rotation.z = Math.sin(c.t * 14) * .06 * Math.max(0, 1 - c.t / 1.2); }
    else { var ox = c.side * 17, dx2 = ox - p.position.x; p.position.y = 0; p.rotation.z = 0; p.position.x += Math.sign(dx2) * sp * dt; p.position.z += (5 - p.position.z) * dt * .8; p.rotation.y = Math.atan2(dx2, 0) + FACE; mv = true; if (Math.abs(dx2) < .5) { scene.remove(p); cust.splice(n, 1); continue; } }
    if (c.s === 'in' || c.s === 'out') walk(p, mv, t, n);
  }
  var asp = cam.aspect, bz = asp < 1 ? 21 : 15.5;
  cam.position.set(px * 2.4 + Math.sin(t * .15) * .6, 5.2 - py * .8, bz + Math.cos(t * .12) * .3);
  cam.lookAt(0, lookY + py * .3, 0);
  /* le village reste visible au-dessus du panneau : l’image est recentrée sur la partie libre de l’écran */
  var shEl = $('rsSheet'), shUp = shEl && !shEl.hidden ? shEl.offsetHeight * .5 : 0, VW = root.clientWidth || innerWidth, VH = root.clientHeight || innerHeight;
  vOff += (shUp - vOff) * Math.min(1, dt * 6);
  if (vOff > .5) cam.setViewOffset(VW, VH, 0, Math.round(vOff), VW, VH); else if (cam.view) cam.clearViewOffset();
  R.render(scene, cam);
}

/* ───────── Ouverture / fermeture ───────── */
function review() {
  var sess = D.reviewSession(); if (!sess) return false;
  play(sess.uid, { sess: sess }); return true;
}
function play(id, opts) { pending = { id: id, opts: opts || null }; if (window.LV && LV.currentScreen && LV.currentScreen() === SCREEN) open(); else showScreen(SCREEN); }
function loadThree(cb) {
  if (loadingThree) return; loadingThree = true;
  var r = $(SCREEN); if (r) r.innerHTML = '<div class="rs-fail">…</div>';
  function add(src, next) { var s = document.createElement('script'); s.src = src; s.onload = next; s.onerror = function () { failed = true; loadingThree = false; if (r) r.innerHTML = '<div class="rs-fail">3D indisponible.<br><button type="button" class="rs-opt" onclick="showScreen(\'screen-roles\')">← Carte</button></div>'; }; document.head.appendChild(s); }
  add('vendor/three/three.min.js', function () { add('vendor/three/GLTFLoader.js', function () { loadingThree = false; cb(); }); });
}
function open() {
  if (failed) return;
  if (typeof THREE === 'undefined') { loadThree(function () { if (window.LV && LV.currentScreen && LV.currentScreen() === SCREEN) open(); }); return; }
  try {
    if (!built) { if (typeof THREE === 'undefined') throw new Error('THREE manquant'); domBuild(); build(); built = true; addEventListener('resize', resize); }
    var pd = pending; pending = null;
    var id = (pd && pd.id) || rid || D.ORDER[0];
    if (!D.unlocked(id)) id = D.ORDER[0];
    var sess = (pd && pd.opts && pd.opts.sess) || D.session(id);
    if (!sess) { showScreen('screen-roles'); return; }
    setRole(id); applyTime(); resize(); setTimeout(resize, 120);
    startRun(sess); ambStart();
    running = true; clk.getDelta(); frame(++loopId);
  } catch (e) {
    failed = true; console.error('role_scene', e);
    (root || $(SCREEN)).innerHTML = '<div class="rs-fail">3D indisponible sur cet appareil.<br><button type="button" class="rs-opt" onclick="showScreen(\'screen-roles\')">← Carte</button></div>';
  }
}
function close() {
  running = false; active = null;
  if (built) {
    $('rsSheet').hidden = true; $('rsRes').hidden = true;
    cust.forEach(function (c) { scene.remove(c.p); }); cust = [];
    ambClear();
  }
}
function init() {
  if (!window.LV || !LV.on) return;
  LV.on('screen', function (d) { if (d.id === SCREEN) open(); else if (d.prev === SCREEN) close(); });
}
init();
window.LV_ROLE = { play: play, review: review, _amb: function () { return { n: amb.list.length, bubs: amb.bubs.length, ev: amb.ev, vOff: vOff, view: !!cam.view, x0: amb.list[0] && amb.list[0].p.position.x, texts: amb.bubs.map(function (b) { return b.el.firstChild.textContent; }) }; }, _sas: function (w) { showSas(w || 'sas_slow'); }, _fatigue: function () { return checkFatigue(); }, _run: function () { return run; }, _state: function () { return { rid: rid, run: run, cust: cust.map(function (c) { return c.s + "@" + c.p.position.x.toFixed(1); }), running: running }; } };
})();
