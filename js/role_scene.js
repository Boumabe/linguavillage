// LinguaVillage — role_scene.js
// Scène « Le commerçant » : le joueur tient un étal, les PNJ viennent à lui.
// Les clients parlent la langue cible (S.targetLang) ; on choisit la bonne réponse.
// Le temps de réflexion est mesuré (bonus si rapide). Écran : #screen-role.
// Modèles : vendeur + clients = tes GLB (assets/models), fallback procédural si absent.
// ================================================================
(function () {
'use strict';
var SCREEN = 'screen-role';
var LANGS = ['fr', 'en', 'es', 'ht'];
var MAXL = 14;
var FACE = 0;            // si les modèles GLB marchent « à reculons », mets Math.PI
var CUST = ['baker', 'waiter', 'teacher', 'officeworker', 'busdriver'];

/* ───────── Contenu : 6 échanges × 4 langues (client dit / bonne réponse / 2 mauvaises) ───────── */
var EX = [
 { s:{fr:'Bonjour ! Je voudrais des mangues.',en:'Hi! I’d like some mangoes.',es:'¡Hola! Quisiera unos mangos.',ht:'Bonjou ! Mwen ta renmen kèk mango.'},
   ok:{fr:'Bien sûr ! Voilà vos mangues.',en:'Of course! Here are your mangoes.',es:'¡Claro! Aquí tiene sus mangos.',ht:'Byen sèten ! Men mango yo.'},
   b:[{fr:'Non, la boutique est fermée.',en:'No, the shop is closed.',es:'No, la tienda está cerrada.',ht:'Non, boutik la fèmen.'},
      {fr:'Je ne parle pas du tout.',en:'I can’t speak at all.',es:'No hablo para nada.',ht:'Mwen pa pale ditou.'}] },
 { s:{fr:'Combien coûtent les bananes ?',en:'How much are the bananas?',es:'¿Cuánto cuestan los plátanos?',ht:'Konbyen bannann yo koute ?'},
   ok:{fr:'Cinquante gourdes la main.',en:'Fifty gourdes a bunch.',es:'Cincuenta gourdes el racimo.',ht:'Senkant goud la men.'},
   b:[{fr:'Je m’appelle Marc.',en:'My name is Mark.',es:'Me llamo Marcos.',ht:'Mwen rele Mak.'},
      {fr:'Il est midi.',en:'It is noon.',es:'Es mediodía.',ht:'Li midi.'}] },
 { s:{fr:'Deux avocats, s’il vous plaît.',en:'Two avocados, please.',es:'Dos aguacates, por favor.',ht:'De zaboka, tanpri.'},
   ok:{fr:'Voilà, deux avocats bien mûrs.',en:'Here you go, two ripe avocados.',es:'Aquí tiene, dos aguacates maduros.',ht:'Men yo, de zaboka byen mi.'},
   b:[{fr:'Les oranges sont là-bas, en bas.',en:'The oranges are down there.',es:'Las naranjas están allá abajo.',ht:'Zoranj yo la a, anba.'},
      {fr:'Bonne nuit, à demain !',en:'Good night, see you tomorrow!',es:'¡Buenas noches, hasta mañana!',ht:'Bonswa, a demen !'}] },
 { s:{fr:'Je vous dois combien ?',en:'How much do I owe you?',es:'¿Cuánto le debo?',ht:'Konbyen mwen dwe ou ?'},
   ok:{fr:'Cela fait cent gourdes.',en:'That’s one hundred gourdes.',es:'Son cien gourdes.',ht:'Sa fè san goud.'},
   b:[{fr:'Oui, c’est très bon.',en:'Yes, it’s very good.',es:'Sí, está muy bueno.',ht:'Wi, li bon anpil.'},
      {fr:'Merci, je prends un taxi.',en:'Thanks, I’ll take a taxi.',es:'Gracias, tomaré un taxi.',ht:'Mèsi, mwen pran yon taksi.'}] },
 { s:{fr:'Est-ce que les fruits sont frais ?',en:'Is the fruit fresh?',es:'¿Las frutas están frescas?',ht:'Èske fwi yo fre ?'},
   ok:{fr:'Oui, ils sont cueillis ce matin.',en:'Yes, picked this morning.',es:'Sí, las cogimos esta mañana.',ht:'Wi, yo keyi yo maten an.'},
   b:[{fr:'Non, c’est un autobus.',en:'No, it’s a bus.',es:'No, es un autobús.',ht:'Non, se yon otobis.'},
      {fr:'Je ne sais pas conduire.',en:'I can’t drive.',es:'No sé conducir.',ht:'Mwen pa konn kondi.'}] },
 { s:{fr:'Merci ! Bonne journée !',en:'Thanks! Have a nice day!',es:'¡Gracias! ¡Buen día!',ht:'Mèsi ! Bon jounen !'},
   ok:{fr:'À vous aussi, à bientôt !',en:'You too, see you soon!',es:'¡Igualmente, hasta pronto!',ht:'Menm bagay pou ou, n a wè !'},
   b:[{fr:'Je voudrais un café.',en:'I’d like a coffee.',es:'Quisiera un café.',ht:'Mwen ta renmen yon kafe.'},
      {fr:'Combien coûte le pain ?',en:'How much is the bread?',es:'¿Cuánto cuesta el pan?',ht:'Konbyen pen an koute ?'}] }
];
var UI = {
 fr:{title:'Le commerçant',sub:'Marché de la plage',good:'Bien joué !',fast:'Rapide !',miss:'La bonne réponse :',lan:'lanternes',menu:'Commerçant',menud:'Les clients viennent à toi'},
 en:{title:'The vendor',sub:'Beach market',good:'Well done!',fast:'Fast!',miss:'The right answer:',lan:'lanterns',menu:'Vendor',menud:'Customers come to you'},
 es:{title:'El comerciante',sub:'Mercado de la playa',good:'¡Bien hecho!',fast:'¡Rápido!',miss:'La respuesta correcta:',lan:'faroles',menu:'Comerciante',menud:'Los clientes vienen a ti'},
 ht:{title:'Machann nan',sub:'Mache bò lanmè',good:'Bravo !',fast:'Rapid !',miss:'Bon repons lan :',lan:'lanp',menu:'Machann',menud:'Kliyan yo vin jwenn ou'}
};
var SPEAK = {fr:'fr-FR',en:'en-US',es:'es-ES',ht:'ht-HT'};
function tl() { var t = window.S && S.targetLang; return LANGS.indexOf(t) >= 0 ? t : 'en'; }
function nl() { var n = window.S && S.nativeLang; return LANGS.indexOf(n) >= 0 ? n : 'fr'; }
function rc(a) { return a[Math.floor(Math.random() * a.length)]; }
function $(id) { return document.getElementById(id); }

/* ───────── État ───────── */
var built = false, running = false, failed = false;
var R, scene, cam, root, canvas, clk;
var lan = 3, served = 0, rts = [], streak = 0, bag = [];
var timeMode = 0, TM = ['auto', 'gold', 'day', 'night'], TI = ['🕒', '🌅', '☀️', '🌙'];
var tg, cur, skyU, sunL, hemi, sunDisc, sunGlow, winMats = [], lanMats = [], lanGl = [], lans = [], order = [];
var palms = [], smoke = [], birds = [], dust, dg, seaP, seaB = [], chimPos, me;
var cust = [], passers = [], active = null, spawnT = 1.5, passT = 4, lookY = 2.4, px = 0, py = 0;
var cache = {}, GL = null;
var T = {
 gold:{top:0x4d5fa8,bot:0xffb36b,fog:0xf2b184,sun:0xffa65a,si:1.7,sp:[-18,10,9],hs:0xffd2a8,hi:.7,lamp:.8,dp:[-.35,.13,-1]},
 day:{top:0x3d9bff,bot:0xcdeaff,fog:0xcfe6f2,sun:0xfff2d6,si:2,sp:[8,24,12],hs:0xdff0ff,hi:.85,lamp:0,dp:[.2,.5,-1]},
 night:{top:0x080e2c,bot:0x35305f,fog:0x241f45,sun:0x9db4ff,si:.4,sp:[-10,18,10],hs:0x5560a0,hi:.55,lamp:1.5,dp:[.3,.38,-1]}
};

function load() {
  var sv = (window.S && S.role) || {};
  lan = Math.max(3, Math.min(MAXL, sv.lan || 3)); served = sv.served || 0; rts = (sv.rts || []).slice(-10);
}
function persist() {
  if (!window.S) return;
  S.role = { lan: lan, served: served, rts: rts.slice(-10) };
  if (typeof window.saveGame === 'function') window.saveGame();
}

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
  if (cache[name]) { cb(cache[name]); return; }
  if (!GL) GL = new THREE.GLTFLoader();
  GL.load('assets/models/' + name + '.glb', function (g) {
    try {
      g.scene.traverse(function (o) { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      cache[name] = fit(g.scene, h); cb(cache[name]);
    } catch (e) { console.warn('role_scene GLB', name, e); cb(null); }
  }, undefined, function () { cb(null); });
}
function preload() {
  glb('marketvendor', 1.95, function (g) {
    if (g && me) { var p = me.position.clone(); scene.remove(me); me = g.clone(); me.position.copy(p); me.rotation.y = FACE; scene.add(me); }
    var i = 0;
    (function next() { if (i >= CUST.length) return; glb(CUST[i++], 1.9, function () { setTimeout(next, 300); }); })();
  });
}

/* ───────── Construction de la scène ───────── */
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
  var n = rc(CUST);
  if (cache[n]) return cache[n].clone();
  return person(rc(CL), rc(SK), Math.random() < .35);
}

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
  function plane(w, h, col, y, z, rx) { var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M(col)); m.rotation.x = -Math.PI / 2; m.position.set(0, y, z); m.receiveShadow = true; scene.add(m); return m; }
  plane(220, 44, 0x7db356, 0, 0); plane(220, 6.5, 0xdca46a, .02, 3.6); plane(220, 9, 0xf0d9a0, .01, -24.5);
  var seaG = new THREE.PlaneGeometry(320, 110, 44, 22);
  var sea = new THREE.Mesh(seaG, new THREE.MeshStandardMaterial({ color: 0x1fa7b8, roughness: .35, metalness: .1, flatShading: true })); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -.12, -83); scene.add(sea);
  seaP = seaG.attributes.position; for (var i = 0; i < seaP.count; i++) seaB.push([seaP.getX(i), seaP.getY(i)]);
  [[-70, -120, 26, 20], [40, -130, 34, 24], [110, -125, 22, 14]].forEach(function (a) { var h = new THREE.Mesh(new THREE.ConeGeometry(a[2], a[3], 6), M(0x3c7a55)); h.position.set(a[0], a[3] / 2 - 1, a[1]); scene.add(h); });
  var hs = [house(-9.5, -4.5, 0x2fa4c9, 0xb23a48, 0xf4ead6, .08), house(-15.5, -2, 0xf2c14e, 0x2d6f8f, 0xd62839, -.06), house(10, -5, 0xe8743b, 0x2d6f8f, 0xf4ead6, -.07, true), house(16, -2.2, 0xe86a8f, 0x5b3a8c, 0xf4ead6, .05), house(0, -10.5, 0x7fcf8a, 0xb23a48, 0xf4ead6, 0)];
  chimPos = hs[2].userData.chim || new THREE.Vector3(11, 4, -5);
  palms = [palm(-6, -12, 6.5, .18), palm(5.5, -13, 7.2, -.2), palm(-19, -8, 6, .25), palm(20, -8, 6.8, -.15), palm(-3, -19, 6, .1), palm(13, -17, 6.4, -.12)];
  /* étal */
  var st = new THREE.Group();
  add(st, BX(3.8, 1, 1.3), M(0x9a6a3e), 0, .5, 0); add(st, BX(4, .12, 1.5), M(0xc89560), 0, 1.06, 0);
  [[-1.95, -.85], [1.95, -.85], [-1.95, .85], [1.95, .85]].forEach(function (p, i) { add(st, CY(.07, .07, i < 2 ? 3.3 : 2.85, 6), M(0x6b4a2a), p[0], i < 2 ? 1.65 : 1.42, p[1]); });
  for (var a = 0; a < 8; a++) add(st, BX(.52, .07, 2.6), M(a % 2 ? 0xd62839 : 0x1d4e9e), -1.82 + a * .52, 3.02, .2).rotation.x = .2;
  var cv = document.createElement('canvas'); cv.width = 256; cv.height = 64; var cx = cv.getContext('2d');
  cx.fillStyle = '#fff6e4'; cx.fillRect(0, 0, 256, 64); cx.fillStyle = '#3a2418'; cx.font = 'bold 34px sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText('🥭 Machann', 128, 34);
  var sign = new THREE.Mesh(new THREE.PlaneGeometry(2.2, .55), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv) })); sign.position.set(0, 3.55, -.9); st.add(sign);
  function crate(x, col, n, sc2) { add(st, BX(.9, .45, .8), M(0xb98354), x, .23, 1.35); for (var q = 0; q < n; q++) { var f = add(st, SP(.17, 8, 6), M(col), x - .25 + (q % 3) * .25, .55 + (q > 5 ? .2 : 0), 1.15 + Math.floor(q / 3) % 2 * .3); f.scale.set(1, sc2 || 1, 1); } }
  crate(-1.4, 0xf2a31b, 8); crate(0, 0x4d7a2a, 6, 1.2); crate(1.4, 0xf4d03f, 6, .8);
  scene.add(st);
  me = person(0x1d4e9e, 0x7a4a2e, true); me.position.set(0, 0, -.3); me.rotation.y = FACE; scene.add(me);
  /* lanternes */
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
  /* fumée, oiseaux, poussière */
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
  clk = new THREE.Clock(); showLans();
}
function showLans() { order.forEach(function (idx, rank) { lans[idx].visible = rank < lan; }); }

/* ───────── Interface ───────── */
function avgRt() { return rts.length ? rts.reduce(function (a, b) { return a + b; }, 0) / rts.length : 0; }
function hud() {
  var L = UI[nl()];
  $('rsTitle').textContent = L.title; $('rsSub').textContent = L.sub;
  $('rsXp').textContent = ((window.S && S.xp) || 0) + ' XP';
  $('rsBar').style.width = Math.round((lan - 3) / (MAXL - 3) * 100) + '%';
  $('rsStat').textContent = lan + ' ' + L.lan + (rts.length ? ' · ⏱ ' + avgRt().toFixed(1).replace('.', ',') + ' s' : '') + (streak > 1 ? ' · 🔥 ' + streak : '');
}
function domBuild() {
  root = $(SCREEN);
  root.innerHTML =
    '<canvas id="rsCanvas"></canvas><div class="rs-vig"></div>' +
    '<div class="rs-top"><div class="rs-row"><button type="button" class="rs-btn" id="rsBack" aria-label="Menu">←</button>' +
    '<div class="rs-title"><b id="rsTitle"></b><span id="rsSub"></span></div><span class="rs-chip" id="rsXp"></span>' +
    '<button type="button" class="rs-chip" id="rsTime" aria-label="Moment de la journée">🕒</button></div>' +
    '<div class="rs-prog"><i id="rsBar"></i></div><div class="rs-stat" id="rsStat"></div></div>' +
    '<div class="rs-sheet" id="rsSheet" hidden><div class="rs-say"><span id="rsSay"></span>' +
    '<button type="button" class="rs-mini" id="rsSpeak" aria-label="Écouter">🔊</button><button type="button" class="rs-mini" id="rsHint" aria-label="Traduction">?</button></div>' +
    '<div class="rs-hint" id="rsHintTxt"></div><div class="rs-opts" id="rsOpts"></div><div class="rs-fb" id="rsFb"></div></div>';
  canvas = $('rsCanvas');
  $('rsBack').onclick = function () { showScreen('screen-menu'); };
  $('rsTime').onclick = function () { timeMode = (timeMode + 1) % 4; $('rsTime').textContent = TI[timeMode]; applyTime(); };
  $('rsSpeak').onclick = function () { if (active) speak(EX[active.i].s[tl()]); };
  $('rsHint').onclick = function () { if (active) $('rsHintTxt').textContent = EX[active.i].s[nl()]; };
  root.addEventListener('pointermove', function (e) { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; });
}
function speak(txt) {
  if (typeof window.speakW === 'function') { try { window.speakW(txt); return; } catch (e) {} }
  try { var u = new SpeechSynthesisUtterance(txt); u.lang = SPEAK[tl()]; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {}
}
function applyTime() {
  var m = TM[timeMode];
  if (m === 'auto') { var h = new Date().getHours(); m = (h >= 7 && h < 16) ? 'day' : (h >= 16 && h < 19) || h === 6 ? 'gold' : 'night'; }
  tg = T[m];
}

/* ───────── Clients et conversation ───────── */
function nextEx() { if (!bag.length) { bag = EX.map(function (_, i) { return i; }).sort(function () { return Math.random() - .5; }); } return bag.pop(); }
function spawn() {
  var side = Math.random() < .5 ? -1 : 1, p = actor(); p.position.set(side * 21, 0, 4.5 + Math.random() * 1.2); scene.add(p);
  cust.push({ p: p, s: 'in', t: 0, i: nextEx(), side: side, tx: (Math.random() * 2 - 1) * 2.6, tz: 3.2 + Math.random() * .5 });
}
function ask(c) {
  active = c; var L = tl(), e = EX[c.i];
  var opts = [{ t: e.ok[L], ok: 1 }, { t: e.b[0][L] }, { t: e.b[1][L] }].sort(function () { return Math.random() - .5; });
  $('rsSay').textContent = e.s[L]; $('rsHintTxt').textContent = ''; $('rsFb').textContent = ''; $('rsFb').className = 'rs-fb';
  var box = $('rsOpts'); box.innerHTML = '';
  opts.forEach(function (o) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'rs-opt'; b.textContent = o.t;
    b.onclick = function () { answer(c, o, b, opts); }; b.dataset.ok = o.ok ? '1' : ''; box.appendChild(b);
  });
  $('rsSheet').hidden = false; c.t0 = performance.now(); lookY = .5;
  speak(e.s[L]);
}
function answer(c, o, btn) {
  if (c.done) return; c.done = true;
  var rt = (performance.now() - c.t0) / 1000, L = UI[nl()], fb = $('rsFb');
  [].forEach.call($('rsOpts').children, function (b) { b.disabled = true; if (b.dataset.ok) b.classList.add('ok'); });
  if (o.ok) {
    var fast = rt < 4; streak++; served++; rts.push(rt);
    if (served % 2 === 0 && lan < MAXL) lan++;
    showLans();
    if (typeof window.gainXP === 'function') window.gainXP(fast ? 15 : 10, btn);
    fb.textContent = '✓ ' + L.good + (fast ? ' ⚡ ' + L.fast : ''); fb.className = 'rs-fb good';
    c.s = 'happy'; c.t = 0; persist();
  } else {
    btn.classList.add('bad'); streak = 0;
    fb.textContent = L.miss + ' ' + EX[c.i].ok[tl()]; fb.className = 'rs-fb miss';
    c.s = 'sad'; c.t = 0;
  }
  hud();
  setTimeout(function () { if (active === c) { $('rsSheet').hidden = true; active = null; lookY = 2.4; c.s = 'out'; } }, o.ok ? 1700 : 2800);
}

/* ───────── Boucle ───────── */
function resize() { if (!R || !root) return; var w = root.clientWidth || innerWidth, h = root.clientHeight || innerHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
function walk(p, mv, t, n) {
  var ud = p.userData;
  if (ud.glb) { p.position.y = mv ? Math.abs(Math.sin(t * 9 + n)) * .07 : 0; return; }
  ud.l[0].rotation.x = mv ? Math.sin(t * 9) * .55 : 0; ud.l[1].rotation.x = mv ? -Math.sin(t * 9) * .55 : 0;
  ud.b.position.y = 1.05 + (mv ? Math.abs(Math.sin(t * 9)) * .05 : 0);
}
function frame() {
  if (!running) return;
  requestAnimationFrame(frame);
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
  birds.forEach(function (b) { var u = b.userData; u.a += dt * .35; b.position.set(Math.cos(u.a) * u.r, u.y + Math.sin(u.a * 2) * .6, -14 + Math.sin(u.a) * 8); b.rotation.y = -u.a; var f = Math.sin(t * 9 + u.a * 3) * .7; u.w1.rotation.z = f; u.w2.rotation.z = -f; });
  var dpA = dg.attributes.position; for (var d = 0; d < 90; d++) { var y = dpA.getY(d) + dt * .12; dpA.setY(d, y > 8 ? 0 : y); dpA.setX(d, dpA.getX(d) + Math.sin(t + d) * dt * .1); } dpA.needsUpdate = true;
  dust.material.opacity = .15 + Math.max(0, 1 - cur.lamp) * .4;
  if (me.userData.glb) { me.position.y = Math.sin(t * 2) * .015; } else { me.userData.b.position.y = 1.05 + Math.sin(t * 2) * .02; me.userData.h.rotation.z = Math.sin(t * .9) * .08; }
  /* clients */
  spawnT -= dt; if (spawnT <= 0 && !cust.length) { spawn(); spawnT = 1.2; }
  passT -= dt; if (passT <= 0 && passers.length < 2) { var sd = Math.random() < .5 ? -1 : 1, pp = actor(); pp.position.set(sd * 24, 0, 6.9 + Math.random() * .4); scene.add(pp); passers.push({ p: pp, d: -sd }); passT = 7 + Math.random() * 6; }
  for (var q = passers.length - 1; q >= 0; q--) { var ps = passers[q]; ps.p.position.x += ps.d * 1.7 * dt; ps.p.rotation.y = (ps.d > 0 ? Math.PI / 2 : -Math.PI / 2) + FACE; walk(ps.p, true, t, q); if (Math.abs(ps.p.position.x) > 25) { scene.remove(ps.p); passers.splice(q, 1); } }
  for (var n = cust.length - 1; n >= 0; n--) {
    var c = cust[n], p = c.p, mv = false, sp = 2.3; c.t += dt;
    if (c.s === 'in') { var dx = c.tx - p.position.x, dz = c.tz - p.position.z, dl = Math.hypot(dx, dz); if (dl < .15) { c.s = 'wait'; c.t = 0; p.rotation.y = Math.PI + FACE; ask(c); } else { p.position.x += dx / dl * sp * dt; p.position.z += dz / dl * sp * dt; p.rotation.y = Math.atan2(dx, dz) + FACE; mv = true; } }
    else if (c.s === 'wait') { p.rotation.y = Math.PI + FACE + Math.sin(t * 1.2 + n) * .12; }
    else if (c.s === 'happy') { p.position.y = Math.abs(Math.sin(c.t * 7)) * .35; }
    else if (c.s === 'sad') { p.rotation.z = Math.sin(c.t * 14) * .06 * Math.max(0, 1 - c.t / 1.2); }
    else { var ox = c.side * 24, dx2 = ox - p.position.x; p.position.y = 0; p.rotation.z = 0; p.position.x += Math.sign(dx2) * sp * dt; p.position.z += (5 - p.position.z) * dt * .8; p.rotation.y = Math.atan2(dx2, 0) + FACE; mv = true; if (Math.abs(dx2) < .5) { scene.remove(p); cust.splice(n, 1); continue; } }
    if (c.s === 'in' || c.s === 'out') walk(p, mv, t, n);
  }
  var asp = cam.aspect, bz = asp < 1 ? 21 : 15.5;
  cam.position.set(px * 2.4 + Math.sin(t * .15) * .6, 5.2 - py * .8, bz + Math.cos(t * .12) * .3);
  cam.lookAt(0, lookY + py * .3, 0);
  R.render(scene, cam);
}

/* ───────── Ouverture / fermeture ───────── */
function open() {
  if (failed) return;
  try {
    if (!built) { if (typeof THREE === 'undefined') throw new Error('THREE manquant'); load(); domBuild(); build(); built = true; applyTime(); preload(); addEventListener('resize', resize); }
    applyTime(); hud(); resize(); setTimeout(resize, 120);
    running = true; clk.getDelta(); lookY = 2.4; frame();
  } catch (e) {
    failed = true; console.error('role_scene', e);
    (root || $(SCREEN)).innerHTML = '<div class="rs-fail">3D indisponible sur cet appareil.<br><button type="button" class="rs-opt" onclick="showScreen(\'screen-menu\')">← Menu</button></div>';
  }
}
function close() {
  running = false; active = null;
  if (built) {
    $('rsSheet').hidden = true;
    cust.forEach(function (c) { scene.remove(c.p); }); cust = [];
    passers.forEach(function (c) { scene.remove(c.p); }); passers = [];
  }
}
function labelMenu() { var L = UI[nl()], a = $('mb-role'), b = $('mb-role-d'); if (a) a.textContent = L.menu; if (b) b.textContent = L.menud; }
function init() {
  if (!window.LV || !LV.on) return;
  LV.on('screen', function (d) {
    if (d.id === SCREEN) open();
    else if (d.prev === SCREEN) close();
    if (d.id === 'screen-menu') labelMenu();
  });
}
init();
window.LV_ROLE = { open: function () { showScreen(SCREEN); } };
})();
