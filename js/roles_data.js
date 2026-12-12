// LinguaVillage — roles_data.js
// Données des rôles (niveaux) : un personnage = un niveau = un lieu.
// 4 langues : fr, en, es, ht. Chaque niveau = 6 clients (6 échanges), progression sauvegardée dans S.roles.
// ================================================================
(function () {
'use strict';
function T(fr, en, es, ht) { return { fr: fr, en: en, es: es, ht: ht }; }

/* Phrases hors-sujet réutilisables comme mauvaise réponse */
var G = [
 T('Il est midi.', 'It is noon.', 'Es mediodía.', 'Li midi.'),
 T('Je m’appelle Marc.', 'My name is Mark.', 'Me llamo Marcos.', 'Mwen rele Mak.'),
 T('Bonne nuit, à demain !', 'Good night, see you tomorrow!', '¡Buenas noches, hasta mañana!', 'Bonswa, a demen !'),
 T('Je ne sais pas conduire.', 'I can’t drive.', 'No sé conducir.', 'Mwen pa konn kondi.'),
 T('Il pleut beaucoup aujourd’hui.', 'It’s raining a lot today.', 'Llueve mucho hoy.', 'Lapli ap tonbe anpil jodi a.'),
 T('J’habite près de la mer.', 'I live near the sea.', 'Vivo cerca del mar.', 'Mwen rete bò lanmè.'),
 T('Mon frère est médecin.', 'My brother is a doctor.', 'Mi hermano es médico.', 'Frè mwen se doktè.'),
 T('J’aime beaucoup la musique.', 'I really like music.', 'Me gusta mucho la música.', 'Mwen renmen mizik anpil.')
];

var DEF = {
 market: {
  emoji: '🥭', color: '#e8743b', model: 'marketvendor', back: { name: 'marketshop', h: 5.2 },
  role: T('Commerçant', 'Vendor', 'Comerciante', 'Machann'),
  place: T('Marché de la plage', 'Beach market', 'Mercado de la playa', 'Mache bò lanmè'),
  sign: T('Marché', 'Market', 'Mercado', 'Mache'), ai: { loc: 'market', npc: 'merchant' },
  ex: [
   [T('Bonjour ! Je voudrais des mangues.', 'Hi! I’d like some mangoes.', '¡Hola! Quisiera unos mangos.', 'Bonjou ! Mwen ta renmen kèk mango.'),
    T('Bien sûr ! Voilà vos mangues.', 'Of course! Here are your mangoes.', '¡Claro! Aquí tiene sus mangos.', 'Byen sèten ! Men mango yo.'),
    T('Bien sûr ! Voilà vos bananes.', 'Of course! Here are your bananas.', '¡Claro! Aquí tiene sus plátanos.', 'Byen sèten ! Men bannann yo.')],
   [T('Combien coûtent les bananes ?', 'How much are the bananas?', '¿Cuánto cuestan los plátanos?', 'Konbyen bannann yo koute ?'),
    T('Cinquante gourdes la main.', 'Fifty gourdes a bunch.', 'Cincuenta gourdes el racimo.', 'Senkant goud la men.'),
    T('Elles viennent de la montagne.', 'They come from the mountains.', 'Vienen de la montaña.', 'Yo soti nan mòn.')],
   [T('Deux avocats, s’il vous plaît.', 'Two avocados, please.', 'Dos aguacates, por favor.', 'De zaboka, tanpri.'),
    T('Voilà, deux avocats bien mûrs.', 'Here you go, two ripe avocados.', 'Aquí tiene, dos aguacates maduros.', 'Men yo, de zaboka byen mi.'),
    T('Voilà, deux oranges bien mûres.', 'Here you go, two ripe oranges.', 'Aquí tiene, dos naranjas maduras.', 'Men yo, de zoranj byen mi.')],
   [T('Je vous dois combien ?', 'How much do I owe you?', '¿Cuánto le debo?', 'Konbyen mwen dwe ou ?'),
    T('Cela fait cent gourdes.', 'That’s one hundred gourdes.', 'Son cien gourdes.', 'Sa fè san goud.'),
    T('Oui, c’est très bon.', 'Yes, it’s very good.', 'Sí, está muy bueno.', 'Wi, li bon anpil.')],
   [T('Est-ce que les fruits sont frais ?', 'Is the fruit fresh?', '¿Las frutas están frescas?', 'Èske fwi yo fre ?'),
    T('Oui, ils sont cueillis ce matin.', 'Yes, picked this morning.', 'Sí, las cogimos esta mañana.', 'Wi, yo keyi yo maten an.'),
    T('Non, nous fermons à cinq heures.', 'No, we close at five.', 'No, cerramos a las cinco.', 'Non, nou fèmen a senk è.')],
   [T('Merci ! Bonne journée !', 'Thanks! Have a nice day!', '¡Gracias! ¡Buen día!', 'Mèsi ! Bon jounen !'),
    T('À vous aussi, à bientôt !', 'You too, see you soon!', '¡Igualmente, hasta pronto!', 'Menm bagay pou ou, n a wè !'),
    T('Combien coûte le pain ?', 'How much is the bread?', '¿Cuánto cuesta el pan?', 'Konbyen pen an koute ?')]
  ]},
 bakery: {
  emoji: '🥖', color: '#c98a3c', model: 'baker', back: { name: 'bakerybuilding', h: 6 },
  role: T('Boulanger', 'Baker', 'Panadero', 'Boulanje'),
  place: T('Boulangerie', 'Bakery', 'Panadería', 'Boulanjri'),
  sign: T('Boulangerie', 'Bakery', 'Panadería', 'Boulanjri'), ai: null,
  ex: [
   [T('Je voudrais une baguette, s’il vous plaît.', 'I’d like a baguette, please.', 'Quisiera una baguette, por favor.', 'Mwen ta renmen yon bagèt, tanpri.'),
    T('Voilà votre baguette toute chaude.', 'Here’s your baguette, still warm.', 'Aquí tiene su baguette, aún caliente.', 'Men bagèt ou a, li toujou cho.'),
    T('La boulangerie ouvre demain matin.', 'The bakery opens tomorrow morning.', 'La panadería abre mañana por la mañana.', 'Boulanjri a ouvè demen maten.')],
   [T('Avez-vous des croissants ?', 'Do you have any croissants?', '¿Tienen cruasanes?', 'Èske ou gen kwasan ?'),
    T('Oui, ils sortent du four.', 'Yes, they’re fresh from the oven.', 'Sí, acaban de salir del horno.', 'Wi, yo fenk sòti nan fou a.'),
    T('Oui, nous avons des mangues fraîches.', 'Yes, we have fresh mangoes.', 'Sí, tenemos mangos frescos.', 'Wi, nou gen mango fre.')],
   [T('C’est combien, le pain ?', 'How much is the bread?', '¿Cuánto cuesta el pan?', 'Konbyen pen an koute ?'),
    T('Vingt-cinq gourdes pièce.', 'Twenty-five gourdes each.', 'Veinticinco gourdes cada uno.', 'Venn-senk goud chak.'),
    T('Il est fait avec de la farine.', 'It’s made with flour.', 'Está hecho con harina.', 'Li fèt ak farin.')],
   [T('Pouvez-vous le couper en deux ?', 'Can you cut it in half?', '¿Puede cortarlo por la mitad?', 'Èske ou ka koupe l an de ?'),
    T('Bien sûr, un instant.', 'Of course, one moment.', 'Claro, un momento.', 'Byen sèten, yon ti moman.'),
    T('Oui, il y a beaucoup de monde ce matin.', 'Yes, there are lots of people this morning.', 'Sí, hay mucha gente esta mañana.', 'Wi, gen anpil moun maten an.')],
   [T('Est-ce que c’est sans sucre ?', 'Is it sugar-free?', '¿Es sin azúcar?', 'Èske li san sik ?'),
    T('Oui, celui-ci est sans sucre.', 'Yes, this one has no sugar.', 'Sí, este no lleva azúcar.', 'Wi, sa a pa gen sik.'),
    T('Oui, la boulangerie est derrière vous.', 'Yes, the bakery is behind you.', 'Sí, la panadería está detrás de usted.', 'Wi, boulanjri a dèyè ou.')],
   [T('Merci, à demain !', 'Thank you, see you tomorrow!', '¡Gracias, hasta mañana!', 'Mèsi, a demen !'),
    T('À demain, bonne soirée !', 'See you tomorrow, have a nice evening!', '¡Hasta mañana, buena tarde!', 'A demen, bon swa !'),
    T('Je voudrais trois baguettes.', 'I’d like three baguettes.', 'Quisiera tres baguettes.', 'Mwen ta renmen twa bagèt.')]
  ]},
 cafe: {
  emoji: '🍽️', color: '#2fa4c9', model: 'waiter', back: { name: 'cafebuilding', h: 6 },
  role: T('Serveur', 'Waiter', 'Camarero', 'Sèvè'),
  place: T('Café-terrasse', 'Café terrace', 'Terraza café', 'Kafe teras'),
  sign: T('Café', 'Café', 'Café', 'Kafe'), ai: { loc: 'tavern', npc: 'bartender' },
  ex: [
   [T('Une table pour deux, s’il vous plaît.', 'A table for two, please.', 'Una mesa para dos, por favor.', 'Yon tab pou de moun, tanpri.'),
    T('Bien sûr, suivez-moi.', 'Of course, follow me.', 'Claro, sígame.', 'Byen sèten, swiv mwen.'),
    T('Le menu est sur le mur.', 'The menu is on the wall.', 'El menú está en la pared.', 'Meni an sou mi an.')],
   [T('Qu’est-ce que vous me conseillez ?', 'What do you recommend?', '¿Qué me recomienda?', 'Kisa ou rekòmande m ?'),
    T('Le poisson grillé est excellent.', 'The grilled fish is excellent.', 'El pescado a la parrilla es excelente.', 'Pwason boukannen an ekselan.'),
    T('Je recommande de prendre un taxi.', 'I recommend taking a taxi.', 'Le recomiendo tomar un taxi.', 'Mwen rekòmande pran yon taksi.')],
   [T('Je voudrais un jus d’orange.', 'I’d like an orange juice.', 'Quisiera un jugo de naranja.', 'Mwen ta renmen yon ji zoranj.'),
    T('Très bien, un jus d’orange.', 'Very well, one orange juice.', 'Muy bien, un jugo de naranja.', 'Trè byen, yon ji zoranj.'),
    T('Très bien, un café noir.', 'Very well, one black coffee.', 'Muy bien, un café solo.', 'Trè byen, yon kafe nwa.')],
   [T('L’addition, s’il vous plaît.', 'The bill, please.', 'La cuenta, por favor.', 'Bòdwo a, tanpri.'),
    T('Tout de suite, voici l’addition.', 'Right away, here’s the bill.', 'Enseguida, aquí tiene la cuenta.', 'Touswit, men bòdwo a.'),
    T('Tout de suite, voici le menu.', 'Right away, here’s the menu.', 'Enseguida, aquí tiene el menú.', 'Touswit, men meni an.')],
   [T('Est-ce que vous acceptez les cartes ?', 'Do you accept cards?', '¿Aceptan tarjetas?', 'Èske nou aksepte kat ?'),
    T('Oui, nous acceptons les cartes.', 'Yes, we accept cards.', 'Sí, aceptamos tarjetas.', 'Wi, nou aksepte kat.'),
    T('Non, nous n’avons pas de tables.', 'No, we don’t have any tables.', 'No, no tenemos mesas.', 'Non, nou pa gen tab.')],
   [T('C’était délicieux, merci !', 'It was delicious, thank you!', '¡Estaba delicioso, gracias!', 'Li te delisye, mèsi !'),
    T('Avec plaisir, revenez bientôt !', 'My pleasure, come back soon!', 'Con gusto, ¡vuelva pronto!', 'Avèk plezi, tounen byento !'),
    T('Je voudrais un autre dessert.', 'I’d like another dessert.', 'Quisiera otro postre.', 'Mwen ta renmen yon lòt desè.')]
  ]},
 bus: {
  emoji: '🚌', color: '#f4c20d', model: 'busdriver', back: { name: 'busstop', h: 3 },
  role: T('Chauffeur de bus', 'Bus driver', 'Conductor de autobús', 'Chofè bis'),
  place: T('Arrêt de bus', 'Bus stop', 'Parada de autobús', 'Estasyon bis'),
  sign: T('Bus', 'Bus', 'Autobús', 'Bis'), ai: null,
  ex: [
   [T('Un ticket pour le centre-ville, s’il vous plaît.', 'A ticket to downtown, please.', 'Un boleto al centro, por favor.', 'Yon tikè pou santral vil la, tanpri.'),
    T('Voilà votre ticket pour le centre-ville.', 'Here’s your ticket to downtown.', 'Aquí tiene su boleto al centro.', 'Men tikè ou pou santral vil la.'),
    T('Voilà votre ticket pour la plage.', 'Here’s your ticket to the beach.', 'Aquí tiene su boleto a la playa.', 'Men tikè ou pou plaj la.')],
   [T('À quelle heure part le prochain bus ?', 'What time does the next bus leave?', '¿A qué hora sale el próximo autobús?', 'A ki lè pwochen bis la ap pati ?'),
    T('Dans dix minutes, à trois heures.', 'In ten minutes, at three o’clock.', 'En diez minutos, a las tres.', 'Nan dis minit, a twa è.'),
    T('Le ticket coûte vingt gourdes.', 'The ticket costs twenty gourdes.', 'El boleto cuesta veinte gourdes.', 'Tikè a koute ven goud.')],
   [T('C’est combien pour l’aéroport ?', 'How much is it to the airport?', '¿Cuánto cuesta ir al aeropuerto?', 'Konbyen li koute pou ale nan ayewopò a ?'),
    T('Cinquante gourdes.', 'Fifty gourdes.', 'Cincuenta gourdes.', 'Senkant goud.'),
    T('Dans cinquante minutes.', 'In fifty minutes.', 'En cincuenta minutos.', 'Nan senkant minit.')],
   [T('Pouvez-vous m’arrêter près de la banque ?', 'Can you drop me near the bank?', '¿Puede dejarme cerca del banco?', 'Èske ou ka kite m toupre bank la ?'),
    T('Oui, je vous préviens à l’arrêt.', 'Yes, I’ll tell you at the stop.', 'Sí, le aviso en la parada.', 'Wi, m ap di ou lè nou rive.'),
    T('Oui, le bus est jaune.', 'Yes, the bus is yellow.', 'Sí, el autobús es amarillo.', 'Wi, bis la jòn.')],
   [T('Cette place est libre ?', 'Is this seat free?', '¿Este asiento está libre?', 'Plas sa a lib ?'),
    T('Oui, asseyez-vous, je vous en prie.', 'Yes, please sit down.', 'Sí, siéntese, por favor.', 'Wi, chita, tanpri.'),
    T('Oui, je conduis très vite.', 'Yes, I drive very fast.', 'Sí, conduzco muy rápido.', 'Wi, mwen kondi trè vit.')],
   [T('Merci, bonne route !', 'Thanks, safe travels!', '¡Gracias, buen viaje!', 'Mèsi, bon wout !'),
    T('Merci, bonne journée à vous !', 'Thank you, have a nice day!', 'Gracias, ¡que tenga un buen día!', 'Mèsi, bon jounen pou ou !'),
    T('Un ticket pour l’aéroport, s’il vous plaît.', 'A ticket to the airport, please.', 'Un boleto al aeropuerto, por favor.', 'Yon tikè pou ayewopò a, tanpri.')]
  ]},
 school: {
  emoji: '🏫', color: '#3aa76d', model: 'teacher', back: { name: 'ecole', h: 6 },
  role: T('Enseignant', 'Teacher', 'Profesor', 'Pwofesè'),
  place: T('École', 'School', 'Escuela', 'Lekòl'),
  sign: T('École', 'School', 'Escuela', 'Lekòl'), ai: { loc: 'school', npc: 'teacher' },
  ex: [
   [T('Bonjour madame, je peux entrer ?', 'Good morning, may I come in?', 'Buenos días, ¿puedo pasar?', 'Bonjou, èske m ka antre ?'),
    T('Bonjour, oui, entre et assieds-toi.', 'Good morning, yes, come in and sit down.', 'Buenos días, sí, pasa y siéntate.', 'Bonjou, wi, antre epi chita.'),
    T('Bonjour, il fait très chaud dehors.', 'Good morning, it’s very hot outside.', 'Buenos días, hace mucho calor fuera.', 'Bonjou, li cho anpil deyò a.')],
   [T('Quel est le devoir pour demain ?', 'What’s the homework for tomorrow?', '¿Cuál es la tarea para mañana?', 'Kisa devwa a pou demen ye ?'),
    T('Lisez la page dix et répondez.', 'Read page ten and answer.', 'Lean la página diez y respondan.', 'Li paj dis la epi reponn.'),
    T('Mangez à la cantine à midi.', 'Eat at the canteen at noon.', 'Coman en el comedor al mediodía.', 'Manje nan kantin nan a midi.')],
   [T('Pouvez-vous répéter, s’il vous plaît ?', 'Could you repeat that, please?', '¿Puede repetir, por favor?', 'Èske ou ka repete, tanpri ?'),
    T('Bien sûr, j’explique encore une fois.', 'Of course, I’ll explain once more.', 'Claro, lo explico una vez más.', 'Byen sèten, m ap eksplike yon lòt fwa.'),
    T('Oui, voici votre sandwich.', 'Yes, here’s your sandwich.', 'Sí, aquí tiene su sándwich.', 'Wi, men sandwich ou.')],
   [T('Je n’ai pas de crayon.', 'I don’t have a pencil.', 'No tengo lápiz.', 'Mwen pa gen kreyon.'),
    T('Tiens, prends celui-ci.', 'Here, take this one.', 'Toma, coge este.', 'Pran sa a.'),
    T('Tiens, voici ton ticket de bus.', 'Here, this is your bus ticket.', 'Toma, aquí tienes tu boleto.', 'Pran, men tikè bis ou.')],
   [T('Puis-je aller aux toilettes ?', 'May I go to the restroom?', '¿Puedo ir al baño?', 'Èske m ka ale nan twalèt ?'),
    T('Oui, mais reviens vite.', 'Yes, but come back quickly.', 'Sí, pero vuelve rápido.', 'Wi, men tounen vit.'),
    T('Oui, le tableau est vert.', 'Yes, the board is green.', 'Sí, la pizarra es verde.', 'Wi, tablo a vèt.')],
   [T('Merci madame, à demain !', 'Thank you, teacher, see you tomorrow!', '¡Gracias, profesora, hasta mañana!', 'Mèsi pwofesè, a demen !'),
    T('À demain, travaille bien !', 'See you tomorrow, study well!', 'Hasta mañana, ¡estudia mucho!', 'A demen, travay byen !'),
    T('Pouvez-vous répéter, s’il vous plaît ?', 'Could you repeat that, please?', '¿Puede repetir, por favor?', 'Èske ou ka repete, tanpri ?')]
  ]},
 office: {
  emoji: '💼', color: '#5b3a8c', model: 'officeworker', back: { name: 'mairie', h: 6.5 },
  role: T('Réceptionniste', 'Receptionist', 'Recepcionista', 'Resepsyonis'),
  place: T('Mairie', 'Town hall', 'Ayuntamiento', 'Mari'),
  sign: T('Mairie', 'Town hall', 'Ayuntamiento', 'Mari'), ai: null,
  ex: [
   [T('Bonjour, j’ai un rendez-vous à dix heures.', 'Hello, I have an appointment at ten o’clock.', 'Hola, tengo una cita a las diez.', 'Bonjou, mwen gen yon randevou a dis è.'),
    T('Bonjour, quel est votre nom ?', 'Hello, what’s your name?', 'Hola, ¿cuál es su nombre?', 'Bonjou, ki non ou ?'),
    T('Bonjour, nous sommes en décembre.', 'Hello, it’s December.', 'Hola, estamos en diciembre.', 'Bonjou, nou nan desanm.')],
   [T('Où est le bureau du maire ?', 'Where is the mayor’s office?', '¿Dónde está la oficina del alcalde?', 'Ki kote biwo majistra a ye ?'),
    T('Au deuxième étage, à gauche.', 'On the second floor, on the left.', 'En el segundo piso, a la izquierda.', 'Nan dezyèm etaj la, sou bò goch.'),
    T('Il est huit heures et demie.', 'It’s half past eight.', 'Son las ocho y media.', 'Li uit è edmi.')],
   [T('Pouvez-vous me donner ce formulaire ?', 'Can you give me this form?', '¿Puede darme este formulario?', 'Èske ou ka ban m fòm sa a ?'),
    T('Voici le formulaire, remplissez-le ici.', 'Here’s the form, fill it in here.', 'Aquí está el formulario, rellénelo aquí.', 'Men fòm lan, ranpli l isit la.'),
    T('Voici le menu, choisissez ici.', 'Here’s the menu, choose here.', 'Aquí está el menú, elija aquí.', 'Men meni an, chwazi isit la.')],
   [T('Quand sera-t-il prêt ?', 'When will it be ready?', '¿Cuándo estará listo?', 'Kilè l ap pare ?'),
    T('Revenez jeudi après-midi.', 'Come back Thursday afternoon.', 'Vuelva el jueves por la tarde.', 'Tounen jedi apremidi.'),
    T('Il se trouve près de la porte.', 'It’s near the door.', 'Está cerca de la puerta.', 'Li toupre pòt la.')],
   [T('Avez-vous besoin de ma carte d’identité ?', 'Do you need my ID card?', '¿Necesita mi documento de identidad?', 'Èske ou bezwen kat idantite m ?'),
    T('Oui, et une photocopie, s’il vous plaît.', 'Yes, and a photocopy, please.', 'Sí, y una fotocopia, por favor.', 'Wi, ak yon fotokopi, tanpri.'),
    T('Oui, j’adore le jus d’orange.', 'Yes, I love orange juice.', 'Sí, me encanta el jugo de naranja.', 'Wi, mwen renmen ji zoranj anpil.')],
   [T('Merci beaucoup, au revoir !', 'Thank you very much, goodbye!', '¡Muchas gracias, adiós!', 'Mèsi anpil, orevwa !'),
    T('Je vous en prie, bonne journée !', 'You’re welcome, have a nice day!', 'De nada, ¡que tenga buen día!', 'Pa dekwa, bon jounen !'),
    T('Bonjour, j’ai un rendez-vous.', 'Hello, I have an appointment.', 'Hola, tengo una cita.', 'Bonjou, mwen gen yon randevou.')]
  ]}
};

/* Zone 1 : Premiers pas — avant tout vocabulaire de métier : saluer, se présenter, remercier */
DEF.welcome = {
  emoji: '👋', color: '#2d8f6f', model: null, back: null,
  role: T('Nouvel arrivant', 'Newcomer', 'Recién llegado', 'Nouvo vini'),
  place: T('Place du village', 'Village square', 'Plaza del pueblo', 'Plas vilaj la'),
  sign: T('Bienvenue', 'Welcome', 'Bienvenido', 'Byenveni'), ai: null,
  ex: [
   [T('Bonjour !', 'Hello!', '¡Hola!', 'Bonjou !'),
    T('Bonjour !', 'Hello!', '¡Hola!', 'Bonjou !'),
    T('Au revoir !', 'Goodbye!', '¡Adiós!', 'Orevwa !'),
    { fr: ['Salut !', 'Bonsoir !'], en: ['Hi!', 'Hey!'], es: ['¡Buenas!', 'Hola'], ht: ['Alo !', 'Bonswa !'] }],
   [T('Comment tu t’appelles ?', 'What’s your name?', '¿Cómo te llamas?', 'Kijan ou rele ?'),
    T('Je m’appelle {name}.', 'My name is {name}.', 'Me llamo {name}.', 'Mwen rele {name}.'),
    T('J’ai vingt ans.', 'I’m twenty years old.', 'Tengo veinte años.', 'Mwen gen ven an.'),
    { fr: ['Moi, c’est {name}.', 'Mon nom est {name}.'], en: ['I’m {name}.', 'I am {name}.', 'It’s {name}.'], es: ['Soy {name}.', 'Mi nombre es {name}.'], ht: ['Se {name}.', 'Non mwen se {name}.', 'M rele {name}.'] }],
   [T('Comment ça va ?', 'How are you?', '¿Cómo estás?', 'Kijan ou ye ?'),
    T('Ça va bien, merci !', 'I’m fine, thanks!', '¡Estoy bien, gracias!', 'M byen, mèsi !'),
    T('Au revoir, à demain !', 'Goodbye, see you tomorrow!', '¡Adiós, hasta mañana!', 'Orevwa, a demen !'),
    { fr: ['Très bien, merci !', 'Bien, et toi ?'], en: ['Good, thank you!', 'I’m good, and you?'], es: ['Muy bien, gracias.', 'Bien, ¿y tú?'], ht: ['Mwen byen, mèsi !', 'Byen, e ou menm ?'] }],
   [T('Tu parles français ?', 'Do you speak English?', '¿Hablas español?', 'Èske ou pale kreyòl ?'),
    T('Un peu, j’apprends.', 'A little, I’m learning.', 'Un poco, estoy aprendiendo.', 'Yon ti kras, m ap aprann.'),
    T('Il fait très chaud.', 'It’s very hot.', 'Hace mucho calor.', 'Li cho anpil.'),
    { fr: ['Oui, un peu.', 'Un petit peu.'], en: ['Yes, a little.', 'A bit.'], es: ['Sí, un poquito.', 'Un poquito.'], ht: ['Wi, yon ti kras.', 'Yon ti jan.'] }],
   [T('Merci beaucoup !', 'Thank you very much!', '¡Muchas gracias!', 'Mèsi anpil !'),
    T('De rien !', 'You’re welcome!', '¡De nada!', 'Pa dekwa !'),
    T('S’il vous plaît.', 'Please.', 'Por favor.', 'Tanpri.'),
    { fr: ['Je t’en prie !', 'Avec plaisir !'], en: ['No problem!', 'My pleasure!'], es: ['¡No hay de qué!', 'Con gusto.'], ht: ['Pa gen pwoblèm !', 'Avèk plezi !'] }],
   [T('Au revoir, à bientôt !', 'Goodbye, see you soon!', '¡Adiós, hasta pronto!', 'Orevwa, n a wè byento !'),
    T('Au revoir, à bientôt !', 'Goodbye, see you soon!', '¡Adiós, hasta pronto!', 'Orevwa, n a wè byento !'),
    T('Bonjour, enchanté !', 'Hello, nice to meet you!', '¡Hola, mucho gusto!', 'Bonjou, mwen kontan konnen ou !'),
    { fr: ['À bientôt !', 'À la prochaine !'], en: ['See you soon!', 'Bye!'], es: ['¡Hasta pronto!', '¡Chao!'], ht: ['A byento !', 'N a wè !'] }]
  ]
};

var ORDER = ['welcome', 'market', 'bakery', 'cafe', 'bus', 'school', 'office'];
var ZONES = [{ k: 'zone1', ids: ['welcome'] }, { k: 'zone2', ids: ['market', 'bakery', 'cafe'] }, { k: 'zone3', ids: ['bus', 'school', 'office'] }];
var LANGS = ['fr', 'en', 'es', 'ht'];
function tl() { var t = window.S && S.targetLang; return LANGS.indexOf(t) >= 0 ? t : 'en'; }
function nl() { var n = window.S && S.nativeLang; return LANGS.indexOf(n) >= 0 ? n : 'fr'; }

var UI = {
 fr: { title: 'Les rôles du village', sub: 'Chaque personnage est un niveau à conquérir', won: 'Palier réussi !', almost: 'Presque ! Réessaie', replay: 'Rejouer', next: 'Rôle suivant', map: 'Carte', chat: 'Parler librement avec l’IA', client: 'Client', locked: 'Termine d’abord :', go: 'Jouer', stars: 'étoiles', good: 'Bien joué !', fast: 'Rapide !', miss: 'La bonne réponse :', lan: 'lanternes', menud: 'Apprends pas à pas, en parlant' },
 en: { title: 'Village roles', sub: 'Each character is a level to conquer', won: 'Step complete!', almost: 'Almost! Try again', replay: 'Replay', next: 'Next role', map: 'Map', chat: 'Chat freely with the AI', client: 'Customer', locked: 'Finish first:', go: 'Play', stars: 'stars', good: 'Well done!', fast: 'Fast!', miss: 'The right answer:', lan: 'lanterns', menud: 'Learn step by step, by speaking' },
 es: { title: 'Los roles del pueblo', sub: 'Cada personaje es un nivel por conquistar', won: '¡Paso superado!', almost: '¡Casi! Inténtalo de nuevo', replay: 'Repetir', next: 'Siguiente rol', map: 'Mapa', chat: 'Hablar libremente con la IA', client: 'Cliente', locked: 'Termina primero:', go: 'Jugar', stars: 'estrellas', good: '¡Bien hecho!', fast: '¡Rápido!', miss: 'La respuesta correcta:', lan: 'faroles', menud: 'Aprende paso a paso, hablando' },
 ht: { title: 'Wòl vilaj la', sub: 'Chak pèsonaj se yon nivo pou konkeri', won: 'Palye reyisi !', almost: 'Prèske ! Eseye ankò', replay: 'Rejwe', next: 'Pwochen wòl', map: 'Kat', chat: 'Pale lib ak IA a', client: 'Kliyan', locked: 'Fini anvan :', go: 'Jwe', stars: 'zetwal', good: 'Bravo !', fast: 'Rapid !', miss: 'Bon repons lan :', lan: 'lanp', menud: 'Aprann pa etap, ap pale' }
};
var X = {
 pal1: T('Découvrir', 'Discover', 'Descubrir', 'Dekouvri'), pal2: T('Comprendre', 'Understand', 'Entender', 'Konprann'),
 pal3: T('Construire', 'Build', 'Construir', 'Konstwi'), pal4: T('Parler', 'Speak', 'Hablar', 'Pale'),
 palier: T('Palier', 'Step', 'Paso', 'Palye'), nextpal: T('Palier suivant', 'Next step', 'Siguiente paso', 'Pwochen palye'),
 zone1: T('Premiers pas', 'First steps', 'Primeros pasos', 'Premye pa'), zone2: T('Le village', 'The village', 'El pueblo', 'Vilaj la'), zone3: T('La ville', 'The town', 'La ciudad', 'Vil la'),
 zone: T('Zone', 'Zone', 'Zona', 'Zòn'),
 level: T('Niveau', 'Level', 'Nivel', 'Nivo'), lvl0: T('Découverte', 'Discovery', 'Descubrimiento', 'Dekouvèt'), lvl1: T('Débutant', 'Beginner', 'Principiante', 'Kòmansan'), lvl2: T('Élémentaire', 'Elementary', 'Elemental', 'Eleman'),
 steps: T('paliers', 'steps', 'pasos', 'palye'),
 m1: T('Choisis la bonne réponse', 'Choose the right answer', 'Elige la respuesta correcta', 'Chwazi bon repons lan'),
 m3: T('Construis ta réponse avec les mots', 'Build your answer with the words', 'Construye tu respuesta con las palabras', 'Konstwi repons ou ak mo yo'),
 m4: T('Réponds avec tes propres mots', 'Answer in your own words', 'Responde con tus propias palabras', 'Reponn ak pwòp mo ou yo'),
 ok: T('Valider', 'Check', 'Comprobar', 'Verifye'), clr: T('Effacer', 'Clear', 'Borrar', 'Efase'), hint: T('Indice', 'Hint', 'Pista', 'Endis'),
 ph: T('Écris ta réponse…', 'Write your answer…', 'Escribe tu respuesta…', 'Ekri repons ou…'), mic: T('Parler', 'Speak', 'Hablar', 'Pale'),
 perfect: T('Parfait !', 'Perfect!', '¡Perfecto!', 'Pafè !'), good: T('Bien ! On peut aussi dire :', 'Good! You can also say:', '¡Bien! También se puede decir:', 'Byen ! Ou ka di tou :'),
 close: T('Presque. Modèle :', 'Almost. Model:', 'Casi. Modelo:', 'Prèske. Modèl :'), order: T('Bons mots, mauvais ordre. Modèle :', 'Right words, wrong order. Model:', 'Palabras correctas, orden incorrecto. Modelo:', 'Bon mo, move lòd. Modèl :'),
 review: T('Révision', 'Review', 'Repaso', 'Revizyon'), nameq: T('Pour répondre, écris d’abord ton prénom :', 'To answer, first write your name:', 'Para responder, escribe primero tu nombre:', 'Pou reponn, ekri non ou anvan :'),
 nameph: T('Ton prénom…', 'Your name…', 'Tu nombre…', 'Non ou…'), again: T('Réviser encore', 'Review again', 'Repasar otra vez', 'Revize ankò'),
 trap: T('Attention au piège. Modèle :', 'Careful, a trap. Model:', 'Cuidado, es una trampa. Modelo:', 'Atansyon, se yon pèlen. Modèl :')
};
function x(k) { return X[k][nl()]; }
function fill(str) { return String(str).replace(/\{name\}/g, (window.S && S.playerName) || 'Marc'); }

/* ───────── Évaluation des réponses libres (sans IA, tolérante aux accents, fautes légères, reformulations simples) ───────── */
function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘`´]/g, "'").replace(/[^a-z0-9'\s]/g, ' ').replace(/'/g, ' ').replace(/\s+/g, ' ').trim(); }
function lev(a, b) { var m = a.length, n = b.length, d = [], i, j; for (i = 0; i <= m; i++) d[i] = [i]; for (j = 0; j <= n; j++) d[0][j] = j; for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n]; }
function tokMatch(a, b) { if (a === b) return true; var m = Math.max(a.length, b.length); if (m < 4) return false; var d = lev(a, b); return m <= 5 ? d <= 1 : 1 - d / m >= .78; }
var FILL = 'bien sur tres alors aussi vous votre vos nous pour cela fait voici course sure very well here your you the this that for are have claro muy aqui tiene usted sus para estoy byen seten anpil tre pou nou'.split(' ');
function content(toks) { var c = toks.filter(function (t) { return (t.length >= 4 || /\d/.test(t)) && FILL.indexOf(t) < 0; }); return c.length ? c : toks.filter(function (t) { return t.length >= 2; }); }
function cands(ex, L) { return [fill(ex[1][L])].concat(((ex[3] && ex[3][L]) || []).map(fill)); }
function stripName(s) { return s.replace(/\{name\}/g, ' '); }
function judge(input, ex, L) {
  var okS = fill(ex[1][L]), inN = norm(input);
  if (!inN) return { r: 'wrong', credit: 0, model: okS };
  var cs = cands(ex, L), i;
  for (i = 0; i < cs.length; i++) if (norm(cs[i]) === inN) return { r: 'perfect', credit: 1, model: okS };
  var inTok = inN.split(' '), okTok = norm(okS).split(' ');
  var neg = norm(fill(ex[2][L])).split(' ').filter(function (t) { return t.length >= 4 && !okTok.some(function (o) { return tokMatch(o, t); }); });
  if (neg.some(function (n) { return inTok.some(function (t) { return tokMatch(t, n); }); })) return { r: 'trap', credit: 0, model: okS };
  var best = 0;
  cs.forEach(function (c) {
    var ct = content(norm(c).split(' ').filter(function (t) { return t !== norm((window.S && S.playerName) || 'Marc'); }));
    if (!ct.length) return;
    var hit = ct.filter(function (k) { return inTok.some(function (t) { return tokMatch(t, k); }); }).length;
    best = Math.max(best, hit / ct.length);
  });
  if (best >= .66) return { r: 'good', credit: 1, model: okS };
  if (best >= .5) return { r: 'close', credit: .5, model: okS };
  return { r: 'wrong', credit: 0, model: okS };
}
function judgeStrict(sentence, ex, L) {
  var okS = fill(ex[1][L]), n = norm(sentence), cs = cands(ex, L), i;
  for (i = 0; i < cs.length; i++) if (norm(cs[i]) === n) return { r: 'perfect', credit: 1, model: okS };
  var sortS = function (t) { return t.split(' ').sort().join(' '); };
  for (i = 0; i < cs.length; i++) if (sortS(norm(cs[i])) === sortS(n)) return { r: 'order', credit: .5, model: okS };
  return { r: 'wrong', credit: 0, model: okS };
}
function maskHint(str) { return str.split(' ').map(function (w) { return w.charAt(0) + w.slice(1).replace(/[^\s.,!?;:¡¿]/g, '·'); }).join(' '); }

/* ───────── Progression : 4 paliers par rôle (découvrir → comprendre → construire → parler) ───────── */
/* S.roles[id] = { p:[{s,b,t},{s,b,t},{s,b,t},{s,b,t}], rt } */
var EMPTY = function () { return { s: 0, b: 0, t: 0 }; };
function rec(id) {
  if (!window.S) return { p: [EMPTY(), EMPTY(), EMPTY(), EMPTY()], rt: 0 };
  if (!S.roles) S.roles = {};
  var r = S.roles[id];
  if (!r) return { p: [EMPTY(), EMPTY(), EMPTY(), EMPTY()], rt: 0 };
  if (!r.p) r = S.roles[id] = { p: [{ s: r.stars || 0, b: r.best || 0, t: r.tries || 0 }, EMPTY(), EMPTY(), EMPTY()], rt: r.rt || 0 };
  return r;
}
function palier(id, k) { return rec(id).p[k] || EMPTY(); }
function savePal(id, k, v, rt) { if (!window.S) return; var r = rec(id); r.p[k] = v; if (rt) r.rt = rt; S.roles[id] = r; if (typeof window.saveGame === 'function') window.saveGame(); }
function roleDone(id) { return palier(id, 0).s >= 1 && palier(id, 1).s >= 1; }
function unlocked(id) { var i = ORDER.indexOf(id); return i <= 0 || roleDone(ORDER[i - 1]); }
function palUnlocked(id, k) { return unlocked(id) && (k === 0 || palier(id, k - 1).s >= 1); }
function recommended(id) { for (var k = 0; k < 4; k++) if (palUnlocked(id, k) && palier(id, k).s < 1) return k; return 3; }
function bestOf(id) { var b = 0; for (var k = 0; k < 4; k++) b = Math.max(b, palier(id, k).b); return b; }
function stepsDone() { var n = 0; ORDER.forEach(function (id) { for (var k = 0; k < 4; k++) if (palier(id, k).s >= 1) n++; }); return n; }
function levelKey() { var n = stepsDone(); return n < 4 ? 'lvl0' : n < 14 ? 'lvl1' : 'lvl2'; }
function nextId(id) { var i = ORDER.indexOf(id); return i >= 0 && i < ORDER.length - 1 ? ORDER[i + 1] : null; }
function starsFor(c) { return c >= 6 ? 3 : c >= 5 ? 2 : c >= 3 ? 1 : 0; }

window.LV_ROLES = { DEF: DEF, ORDER: ORDER, ZONES: ZONES, G: G, UI: UI, X: X, x: x, fill: fill, tl: tl, nl: nl, judge: judge, judgeStrict: judgeStrict, maskHint: maskHint, norm: norm,
  palier: palier, savePal: savePal, unlocked: unlocked, palUnlocked: palUnlocked, recommended: recommended, bestOf: bestOf, stepsDone: stepsDone, levelKey: levelKey, nextId: nextId, starsFor: starsFor, roleDone: roleDone, LEN: 6, NPAL: 4 };
})();
