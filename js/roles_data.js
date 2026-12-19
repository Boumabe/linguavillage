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

/* ═══════════════ PROGRAMME : 11 unités, ~170 échanges, mémorisation espacée ═══════════════ */
var LANGS = ['fr', 'en', 'es', 'ht'];
function tl() { var t = window.S && S.targetLang; return LANGS.indexOf(t) >= 0 ? t : 'en'; }
function nl() { var n = window.S && S.nativeLang; return LANGS.indexOf(n) >= 0 ? n : 'fr'; }

/* Unités ajoutées : réutilisent une scène existante (scene) avec un autre thème */
DEF.numbers = { scene: 'bus', emoji: '🔢', color: '#6a5acd', model: 'busdriver', back: { name: 'busstop', h: 3 }, role: T('Chauffeur de bus', 'Bus driver', 'Conductor de autobús', 'Chofè bis'), place: T('Arrêt de bus', 'Bus stop', 'Parada de autobús', 'Estasyon bis'), sign: T('Bus', 'Bus', 'Autobús', 'Bis'), ai: null, ex: [] };
DEF.numbers2 = { scene: 'bus', emoji: '💯', color: '#4b3fa0', model: 'busdriver', back: { name: 'busstop', h: 3 }, role: T('Chauffeur de bus', 'Bus driver', 'Conductor de autobús', 'Chofè bis'), place: T('Arrêt de bus', 'Bus stop', 'Parada de autobús', 'Estasyon bis'), sign: T('Bus', 'Bus', 'Autobús', 'Bis'), ai: null, ex: [] };
DEF.days = { scene: 'office', emoji: '📅', color: '#8a4a7e', model: 'officeworker', back: { name: 'mairie', h: 6.5 }, role: T('Réceptionniste', 'Receptionist', 'Recepcionista', 'Resepsyonis'), place: T('Mairie', 'Town hall', 'Ayuntamiento', 'Mari'), sign: T('Mairie', 'Town hall', 'Ayuntamiento', 'Mari'), ai: null, ex: [] };
DEF.colors = { scene: 'market', emoji: '🎨', color: '#d4488f', model: 'marketvendor', back: { name: 'marketshop', h: 5.2 }, role: T('Vendeur', 'Seller', 'Vendedor', 'Vandè'), place: T('Boutique du marché', 'Market shop', 'Tienda del mercado', 'Boutik mache a'), sign: T('Marché', 'Market', 'Mercado', 'Mache'), ai: null, ex: [] };
var TITLES = {
 welcome: T('Salutations et présentation', 'Greetings and introductions', 'Saludos y presentaciones', 'Salitasyon ak prezantasyon'),
 numbers: T('Les chiffres de 1 à 10', 'Numbers 1 to 10', 'Los números del 1 al 10', 'Chif 1 rive 10'),
 days: T('Les jours de la semaine', 'Days of the week', 'Los días de la semana', 'Jou nan semèn nan'),
 colors: T('Les couleurs', 'Colors', 'Los colores', 'Koulè yo'),
 numbers2: T('Les nombres jusqu’à 100', 'Numbers up to 100', 'Los números hasta 100', 'Nonb jiska 100'),
 market: T('Fruits et légumes', 'Fruit and vegetables', 'Frutas y verduras', 'Fwi ak legim'),
 bakery: T('Pains et gâteaux', 'Bread and cakes', 'Panes y pasteles', 'Pen ak gato'),
 cafe: T('Boissons et repas', 'Drinks and meals', 'Bebidas y comidas', 'Bwason ak manje'),
 bus: T('Lieux et transports', 'Places and transport', 'Lugares y transporte', 'Kote ak transpò'),
 school: T('Le matériel de classe', 'School supplies', 'Material escolar', 'Materyèl klas'),
 office: T('Papiers et démarches', 'Papers and procedures', 'Papeles y trámites', 'Papye ak demach')
};
for (var tk in TITLES) DEF[tk].title = TITLES[tk];

/* Lexique : chaque ligne = emoji + 4 langues (« indéfini|défini » pour les noms) */
function LA(rows) { return rows.map(function (r) { var o = { em: r[0], a: {}, d: {} }; LANGS.forEach(function (l, k) { var p = r[k + 1].split('|'); o.a[l] = p[0]; o.d[l] = p[1]; }); return o; }); }
function LW(rows, key) { return rows.map(function (r) { var o = { em: r[0] }; o[key] = {}; LANGS.forEach(function (l, k) { o[key][l] = r[k + 1]; }); return o; }); }
var LEX = {
 fruits: LA([
  ['🥭', 'des mangues|les mangues', 'some mangoes|the mangoes', 'unos mangos|los mangos', 'kèk mango|mango yo'],
  ['🍌', 'des bananes|les bananes', 'some bananas|the bananas', 'unos plátanos|los plátanos', 'kèk bannann|bannann yo'],
  ['🥑', 'des avocats|les avocats', 'some avocados|the avocados', 'unos aguacates|los aguacates', 'kèk zaboka|zaboka yo'],
  ['🍊', 'des oranges|les oranges', 'some oranges|the oranges', 'unas naranjas|las naranjas', 'kèk zoranj|zoranj yo'],
  ['🍅', 'des tomates|les tomates', 'some tomatoes|the tomatoes', 'unos tomates|los tomates', 'kèk tomat|tomat yo'],
  ['🧅', 'des oignons|les oignons', 'some onions|the onions', 'unas cebollas|las cebollas', 'kèk zoyon|zoyon yo'],
  ['🍍', 'un ananas|l’ananas', 'a pineapple|the pineapple', 'una piña|la piña', 'yon anana|anana a'],
  ['🥕', 'des carottes|les carottes', 'some carrots|the carrots', 'unas zanahorias|las zanahorias', 'kèk kawòt|kawòt yo'],
  ['🍚', 'du riz|le riz', 'some rice|the rice', 'un poco de arroz|el arroz', 'yon ti diri|diri a'],
  ['🌱', 'des haricots|les haricots', 'some beans|the beans', 'unos frijoles|los frijoles', 'kèk pwa|pwa yo']]),
 bakery: LA([
  ['🥖', 'une baguette|la baguette', 'a baguette|the baguette', 'una baguette|la baguette', 'yon bagèt|bagèt la'],
  ['🍞', 'du pain|le pain', 'some bread|the bread', 'un poco de pan|el pan', 'yon ti pen|pen an'],
  ['🥐', 'des croissants|les croissants', 'some croissants|the croissants', 'unos cruasanes|los cruasanes', 'kèk kwasan|kwasan yo'],
  ['🎂', 'un gâteau|le gâteau', 'a cake|the cake', 'un pastel|el pastel', 'yon gato|gato a'],
  ['🍪', 'des biscuits|les biscuits', 'some cookies|the cookies', 'unas galletas|las galletas', 'kèk biskwit|biskwit yo'],
  ['🥧', 'une tarte|la tarte', 'a pie|the pie', 'una tarta|la tarta', 'yon tat|tat la'],
  ['🍩', 'des beignets|les beignets', 'some doughnuts|the doughnuts', 'unas rosquillas|las rosquillas', 'kèk beyen|beyen yo'],
  ['🧁', 'une brioche|la brioche', 'a brioche|the brioche', 'una brioche|la brioche', 'yon brioch|brioch la']]),
 cafe: LA([
  ['🍊', 'un jus d’orange|le jus d’orange', 'an orange juice|the orange juice', 'un jugo de naranja|el jugo de naranja', 'yon ji zoranj|ji zoranj lan'],
  ['💧', 'de l’eau|l’eau', 'some water|the water', 'un poco de agua|el agua', 'yon ti dlo|dlo a'],
  ['☕', 'un café|le café', 'a coffee|the coffee', 'un café|el café', 'yon kafe|kafe a'],
  ['🍵', 'un thé|le thé', 'a tea|the tea', 'un té|el té', 'yon te|te a'],
  ['🥛', 'du lait|le lait', 'some milk|the milk', 'un poco de leche|la leche', 'yon ti lèt|lèt la'],
  ['🍲', 'une soupe|la soupe', 'a soup|the soup', 'una sopa|la sopa', 'yon soup|soup la'],
  ['🥗', 'une salade|la salade', 'a salad|the salad', 'una ensalada|la ensalada', 'yon salad|salad la'],
  ['🐟', 'du poisson|le poisson', 'some fish|the fish', 'un poco de pescado|el pescado', 'yon ti pwason|pwason an'],
  ['🥪', 'un sandwich|le sandwich', 'a sandwich|the sandwich', 'un sándwich|el sándwich', 'yon sandwich|sandwich la']]),
 school: LA([
  ['✏️', 'un crayon|le crayon', 'a pencil|the pencil', 'un lápiz|el lápiz', 'yon kreyon|kreyon an'],
  ['📓', 'un cahier|le cahier', 'a notebook|the notebook', 'un cuaderno|el cuaderno', 'yon kaye|kaye a'],
  ['📖', 'un livre|le livre', 'a book|the book', 'un libro|el libro', 'yon liv|liv la'],
  ['🖊️', 'un stylo|le stylo', 'a pen|the pen', 'un bolígrafo|el bolígrafo', 'yon plim|plim nan'],
  ['🧽', 'une gomme|la gomme', 'an eraser|the eraser', 'una goma|la goma', 'yon gonm|gonm lan'],
  ['📏', 'une règle|la règle', 'a ruler|the ruler', 'una regla|la regla', 'yon règ|règ la'],
  ['🎒', 'un cartable|le cartable', 'a school bag|the school bag', 'una mochila|la mochila', 'yon sak lekòl|sak lekòl la'],
  ['✂️', 'des ciseaux|les ciseaux', 'some scissors|the scissors', 'unas tijeras|las tijeras', 'yon sizo|sizo a']]),
 office: LA([
  ['📄', 'un formulaire|le formulaire', 'a form|the form', 'un formulario|el formulario', 'yon fòm|fòm lan'],
  ['📘', 'un passeport|le passeport', 'a passport|the passport', 'un pasaporte|el pasaporte', 'yon paspò|paspò a'],
  ['📜', 'un acte de naissance|l’acte de naissance', 'a birth certificate|the birth certificate', 'un acta de nacimiento|el acta de nacimiento', 'yon ekstrè nesans|ekstrè nesans lan'],
  ['🆔', 'une carte d’identité|la carte d’identité', 'an ID card|the ID card', 'un documento de identidad|el documento de identidad', 'yon kat idantite|kat idantite a'],
  ['📷', 'une photo|la photo', 'a photo|the photo', 'una foto|la foto', 'yon foto|foto a'],
  ['✍️', 'une signature|la signature', 'a signature|the signature', 'una firma|la firma', 'yon siyati|siyati a'],
  ['📑', 'une copie|la copie', 'a copy|the copy', 'una copia|la copia', 'yon kopi|kopi a'],
  ['🏅', 'un certificat|le certificat', 'a certificate|the certificate', 'un certificado|el certificado', 'yon sètifika|sètifika a']]),
 places: LW([
  ['🏖️', 'à la plage', 'to the beach', 'a la playa', 'nan plaj la'], ['🏪', 'au marché', 'to the market', 'al mercado', 'nan mache a'],
  ['🏫', 'à l’école', 'to the school', 'a la escuela', 'nan lekòl la'], ['🏥', 'à l’hôpital', 'to the hospital', 'al hospital', 'nan lopital la'],
  ['🏦', 'à la banque', 'to the bank', 'al banco', 'nan bank la'], ['🏛️', 'à la mairie', 'to the town hall', 'al ayuntamiento', 'nan mari a'],
  ['✈️', 'à l’aéroport', 'to the airport', 'al aeropuerto', 'nan ayewopò a'], ['🏙️', 'au centre-ville', 'downtown', 'al centro de la ciudad', 'nan sant vil la']], 'to'),
 n1: LW([['1️⃣', 'un', 'one', 'uno', 'youn'], ['2️⃣', 'deux', 'two', 'dos', 'de'], ['3️⃣', 'trois', 'three', 'tres', 'twa'], ['4️⃣', 'quatre', 'four', 'cuatro', 'kat'], ['5️⃣', 'cinq', 'five', 'cinco', 'senk'],
  ['6️⃣', 'six', 'six', 'seis', 'sis'], ['7️⃣', 'sept', 'seven', 'siete', 'sèt'], ['8️⃣', 'huit', 'eight', 'ocho', 'wit'], ['9️⃣', 'neuf', 'nine', 'nueve', 'nèf'], ['🔟', 'dix', 'ten', 'diez', 'dis']], 'w'),
 n2: LW([['🔢', 'onze', 'eleven', 'once', 'onz'], ['🔢', 'douze', 'twelve', 'doce', 'douz'], ['🔢', 'quinze', 'fifteen', 'quince', 'kenz'], ['🔢', 'vingt', 'twenty', 'veinte', 'ven'], ['🔢', 'trente', 'thirty', 'treinta', 'trant'],
  ['🔢', 'quarante', 'forty', 'cuarenta', 'karant'], ['🔢', 'cinquante', 'fifty', 'cincuenta', 'senkant'], ['🔢', 'soixante', 'sixty', 'sesenta', 'swasant'], ['💯', 'cent', 'one hundred', 'cien', 'san']], 'w'),
 days: LW([['📅', 'lundi', 'Monday', 'lunes', 'lendi'], ['📅', 'mardi', 'Tuesday', 'martes', 'madi'], ['📅', 'mercredi', 'Wednesday', 'miércoles', 'mèkredi'], ['📅', 'jeudi', 'Thursday', 'jueves', 'jedi'],
  ['📅', 'vendredi', 'Friday', 'viernes', 'vandredi'], ['📅', 'samedi', 'Saturday', 'sábado', 'samdi'], ['📅', 'dimanche', 'Sunday', 'domingo', 'dimanch']], 'w'),
 colors: LW([['🔴', 'rouge', 'red', 'rojo', 'wouj'], ['🔵', 'bleu', 'blue', 'azul', 'ble'], ['🟢', 'vert', 'green', 'verde', 'vèt'], ['🟡', 'jaune', 'yellow', 'amarillo', 'jòn'], ['⚪', 'blanc', 'white', 'blanco', 'blan'],
  ['⚫', 'noir', 'black', 'negro', 'nwa'], ['🟠', 'orange', 'orange', 'naranja', 'zoranj'], ['🌸', 'rose', 'pink', 'rosa', 'woz'], ['🟣', 'violet', 'purple', 'morado', 'vyolèt']], 'w')
};
/* Modèles de phrases : { say, ok } avec {x} = mot de l’unité ; sk/ok = forme utilisée (a, d, w, to) */
function P(sk, ok, say, okS) { return { sk: sk, ok: ok, say: say, okT: okS }; }
var PAT = {
 want: P('a', 'd', T('Je voudrais {x}, s’il vous plaît.', 'I’d like {x}, please.', 'Quisiera {x}, por favor.', 'Mwen ta renmen {x}, tanpri.'), T('Voilà {x}.', 'Here you go: {x}.', 'Aquí tiene {x}.', 'Men {x}.')),
 have: P('a', 'a', T('Vous avez {x} ?', 'Do you have {x}?', '¿Tienen {x}?', 'Èske nou gen {x} ?'), T('Oui, nous avons {x}.', 'Yes, we have {x}.', 'Sí, tenemos {x}.', 'Wi, nou gen {x}.')),
 order: P('a', 'a', T('Je prendrai {x}.', 'I’ll have {x}.', 'Tomaré {x}.', 'M ap pran {x}.'), T('Très bien, {x}.', 'Very well, {x}.', 'Muy bien, {x}.', 'Trè byen, {x}.')),
 need: P('a', 'd', T('Il me faut {x}, s’il vous plaît.', 'I need {x}, please.', 'Necesito {x}, por favor.', 'Mwen bezwen {x}, tanpri.'), T('Voilà {x}.', 'Here you go: {x}.', 'Aquí tiene {x}.', 'Men {x}.')),
 lend: P('a', 'd', T('Pouvez-vous me prêter {x} ?', 'Could you lend me {x}?', '¿Me puede prestar {x}?', 'Èske ou ka prete m {x} ?'), T('Bien sûr, voilà {x}.', 'Of course, here you go: {x}.', 'Claro, aquí tiene {x}.', 'Byen sèten, men {x}.')),
 ticket: P('to', 'to', T('Un ticket {x}, s’il vous plaît.', 'A ticket {x}, please.', 'Un boleto {x}, por favor.', 'Yon tikè pou ale {x}, tanpri.'), T('Voilà un ticket {x}.', 'Here’s a ticket {x}.', 'Aquí tiene un boleto {x}.', 'Men yon tikè pou ale {x}.')),
 goes: P('to', 'to', T('Ce bus va {x} ?', 'Does this bus go {x}?', '¿Este autobús va {x}?', 'Èske bis sa a ale {x} ?'), T('Oui, il va {x}.', 'Yes, it goes {x}.', 'Sí, va {x}.', 'Wi, li ale {x}.')),
 line: P('w', 'w', T('Prenez le bus numéro {x}.', 'Take bus number {x}.', 'Tome el autobús número {x}.', 'Pran bis nimewo {x} la.'), T('Bus numéro {x}, merci !', 'Bus number {x}, thanks!', '¡Autobús número {x}, gracias!', 'Bis nimewo {x}, mèsi !')),
 money: P('w', 'w', T('Tu as {x} gourdes ?', 'Do you have {x} gourdes?', '¿Tienes {x} gourdes?', 'Èske ou gen {x} goud ?'), T('Oui, j’ai {x} gourdes.', 'Yes, I have {x} gourdes.', 'Sí, tengo {x} gourdes.', 'Wi, mwen gen {x} goud.')),
 meet: P('w', 'w', T('On se voit {x} ?', 'Shall we meet on {x}?', '¿Nos vemos el {x}?', 'N a wè {x} ?'), T('D’accord, à {x} !', 'Okay, see you on {x}!', '¡De acuerdo, hasta el {x}!', 'Dakò, n a wè {x} !')),
 free: P('w', 'w', T('Tu es libre {x} ?', 'Are you free on {x}?', '¿Estás libre el {x}?', 'Èske ou lib {x} ?'), T('Oui, je suis libre {x}.', 'Yes, I’m free on {x}.', 'Sí, estoy libre el {x}.', 'Wi, mwen lib {x}.')),
 color: P('w', 'w', T('Je voudrais le {x}, s’il vous plaît.', 'I’d like the {x} one, please.', 'Quisiera el {x}, por favor.', 'Mwen ta renmen sa ki {x} a, tanpri.'), T('Voilà le {x}.', 'Here is the {x} one.', 'Aquí tiene el {x}.', 'Men sa ki {x} a.')),
 busColor: P('w', 'w', T('C’est un bus {x} ?', 'Is it a {x} bus?', '¿Es un autobús {x}?', 'Èske se yon bis {x} ?'), T('Oui, c’est un bus {x}.', 'Yes, it’s a {x} bus.', 'Sí, es un autobús {x}.', 'Wi, se yon bis {x}.'))
};
function expand(uid, pat, items, idxs) {
  idxs.forEach(function (i) {
    var X = items[i], Y = items[(i + 3) % items.length], say = {}, ok = {}, bad = {}, req = {};
    if (Y === X) Y = items[(i + 1) % items.length];
    LANGS.forEach(function (l) {
      var cp = function (tpl, v) { return tpl.replace(/^[¿¡]/, '').indexOf('{x}') === 0 ? v.charAt(0).toUpperCase() + v.slice(1) : v; };
      say[l] = pat.say[l].replace('{x}', cp(pat.say[l], X[pat.sk][l])); ok[l] = pat.okT[l].replace('{x}', cp(pat.okT[l], X[pat.ok][l])); bad[l] = pat.okT[l].replace('{x}', cp(pat.okT[l], Y[pat.ok][l])); req[l] = X[pat.ok][l];
    });
    var e = [say, ok, bad]; e.em = X.em; e.req = req; DEF[uid].ex.push(e);
  });
}
function range(a, b) { var r = []; for (var i = a; i < b; i++) r.push(i); return r; }
expand('numbers', PAT.line, LEX.n1, range(0, 10)); expand('numbers', PAT.money, LEX.n1, range(1, 6));
expand('numbers2', PAT.line, LEX.n2, range(0, 9)); expand('numbers2', PAT.money, LEX.n2, range(0, 5));
expand('days', PAT.meet, LEX.days, range(0, 7)); expand('days', PAT.free, LEX.days, range(0, 4));
expand('colors', PAT.color, LEX.colors, range(0, 9)); expand('colors', PAT.busColor, LEX.colors, range(0, 5));
expand('market', PAT.want, LEX.fruits, range(0, 10)); expand('market', PAT.have, LEX.fruits, range(0, 5));
expand('bakery', PAT.want, LEX.bakery, range(1, 8)); expand('bakery', PAT.have, LEX.bakery, range(0, 4));
expand('cafe', PAT.order, LEX.cafe, range(0, 9)); expand('cafe', PAT.have, LEX.cafe, range(0, 3));
expand('bus', PAT.ticket, LEX.places, range(0, 8)); expand('bus', PAT.goes, LEX.places, range(0, 4));
expand('school', PAT.lend, LEX.school, range(0, 8)); expand('school', PAT.have, LEX.school, range(0, 3));
expand('office', PAT.need, LEX.office, range(0, 8)); expand('office', PAT.have, LEX.office, range(0, 3));

/* ═══════════════ LOT 1 : 6 unités de plus (famille, maison, vêtements, heure, temps, corps) ═══════════════ */
DEF.family = { scene: 'welcome', emoji: '👨‍👩‍👧', color: '#d9822b', model: null, back: null, role: T('Voisin', 'Neighbor', 'Vecino', 'Vwazen'), place: T('Place du village', 'Village square', 'Plaza del pueblo', 'Plas vilaj la'), sign: T('Bienvenue', 'Welcome', 'Bienvenido', 'Byenveni'), ai: null, ex: [], title: T('La famille', 'Family', 'La familia', 'Fanmi') };
DEF.home = { scene: 'welcome', emoji: '🏠', color: '#b5651d', model: null, back: null, role: T('Hôte', 'Host', 'Anfitrión', 'Òt'), place: T('Chez moi', 'My home', 'Mi casa', 'Lakay mwen'), sign: T('Bienvenue', 'Welcome', 'Bienvenido', 'Byenveni'), ai: null, ex: [], title: T('La maison', 'The home', 'La casa', 'Kay la') };
DEF.weather = { scene: 'welcome', emoji: '⛅', color: '#3f8fc4', model: null, back: null, role: T('Habitant', 'Villager', 'Habitante', 'Moun vilaj la'), place: T('Place du village', 'Village square', 'Plaza del pueblo', 'Plas vilaj la'), sign: T('Bienvenue', 'Welcome', 'Bienvenido', 'Byenveni'), ai: null, ex: [], title: T('Le temps qu’il fait', 'The weather', 'El tiempo', 'Tan an') };
DEF.clothes = { scene: 'market', emoji: '👕', color: '#c0407a', model: 'marketvendor', back: { name: 'marketshop', h: 5.2 }, role: T('Vendeur de vêtements', 'Clothes seller', 'Vendedor de ropa', 'Machann rad'), place: T('Boutique de vêtements', 'Clothes shop', 'Tienda de ropa', 'Boutik rad'), sign: T('Boutique', 'Shop', 'Tienda', 'Boutik'), ai: null, ex: [], title: T('Les vêtements', 'Clothes', 'La ropa', 'Rad yo') };
DEF.time = { scene: 'bus', emoji: '🕒', color: '#2a7f9e', model: 'busdriver', back: { name: 'busstop', h: 3 }, role: T('Chauffeur de bus', 'Bus driver', 'Conductor de autobús', 'Chofè bis'), place: T('Arrêt de bus', 'Bus stop', 'Parada de autobús', 'Estasyon bis'), sign: T('Bus', 'Bus', 'Autobús', 'Bis'), ai: null, ex: [], title: T('L’heure', 'Telling time', 'La hora', 'Lè a') };
DEF.body = { scene: 'office', emoji: '🩺', color: '#2f9e8f', model: 'officeworker', back: { name: 'pharmacy', h: 6 }, role: T('Infirmière', 'Nurse', 'Enfermera', 'Enfimyè'), place: T('Clinique', 'Clinic', 'Clínica', 'Klinik'), sign: T('Clinique', 'Clinic', 'Clínica', 'Klinik'), ai: null, ex: [], title: T('Le corps et la santé', 'Body and health', 'El cuerpo y la salud', 'Kò a ak sante') };
DEF.body.ex.push(
 [T('Docteur, je suis malade.', 'Doctor, I’m sick.', 'Doctor, estoy enfermo.', 'Doktè, mwen malad.'), T('Asseyez-vous, je vous examine.', 'Sit down, I’ll examine you.', 'Siéntese, voy a examinarle.', 'Chita, m ap egzamine w.'), T('Voici votre ticket de bus.', 'Here’s your bus ticket.', 'Aquí tiene su boleto de autobús.', 'Men tikè bis ou.')],
 [T('J’ai de la fièvre.', 'I have a fever.', 'Tengo fiebre.', 'Mwen gen lafyèv.'), T('Prenez ce médicament et reposez-vous.', 'Take this medicine and rest.', 'Tome esta medicina y descanse.', 'Pran medikaman sa a epi repoze w.'), T('Prenez le bus numéro cinq.', 'Take bus number five.', 'Tome el autobús número cinco.', 'Pran bis nimewo senk la.')],
 [T('Où est la pharmacie ?', 'Where is the pharmacy?', '¿Dónde está la farmacia?', 'Ki kote famasi a ye ?'), T('Elle est juste à côté.', 'It’s right next door.', 'Está justo al lado.', 'Li bò kote a.'), T('Il est midi.', 'It is noon.', 'Es mediodía.', 'Li midi.')],
 [T('Merci docteur, au revoir.', 'Thank you doctor, goodbye.', 'Gracias doctor, adiós.', 'Mèsi doktè, orevwa.'), T('De rien, soignez-vous bien !', 'You’re welcome, take care!', 'De nada, ¡cuídese!', 'Pa dekwa, pran swen ou !'), T('Bonjour, j’ai un rendez-vous.', 'Hello, I have an appointment.', 'Hola, tengo una cita.', 'Bonjou, mwen gen yon randevou.')]
);
Object.assign(LEX, {
 family: LA([
  ['👩', 'ta mère|ma mère', 'your mother|my mother', 'tu madre|mi madre', 'manman ou|manman mwen'], ['👨', 'ton père|mon père', 'your father|my father', 'tu padre|mi padre', 'papa ou|papa mwen'],
  ['👦', 'ton frère|mon frère', 'your brother|my brother', 'tu hermano|mi hermano', 'frè ou|frè mwen'], ['👧', 'ta sœur|ma sœur', 'your sister|my sister', 'tu hermana|mi hermana', 'sè ou|sè mwen'],
  ['👵', 'ta grand-mère|ma grand-mère', 'your grandmother|my grandmother', 'tu abuela|mi abuela', 'grann ou|grann mwen'], ['👴', 'ton grand-père|mon grand-père', 'your grandfather|my grandfather', 'tu abuelo|mi abuelo', 'granpapa ou|granpapa mwen'],
  ['🧑', 'ton ami|mon ami', 'your friend|my friend', 'tu amigo|mi amigo', 'zanmi ou|zanmi mwen'], ['👶', 'ton enfant|mon enfant', 'your child|my child', 'tu hijo|mi hijo', 'pitit ou|pitit mwen']]),
 home: LA([
  ['🍳', 'une cuisine|la cuisine', 'a kitchen|the kitchen', 'una cocina|la cocina', 'yon kizin|kizin nan'], ['🛏️', 'une chambre|la chambre', 'a bedroom|the bedroom', 'una habitación|la habitación', 'yon chanm|chanm nan'],
  ['🛋️', 'un salon|le salon', 'a living room|the living room', 'una sala|la sala', 'yon salon|salon an'], ['🚪', 'une porte|la porte', 'a door|the door', 'una puerta|la puerta', 'yon pòt|pòt la'],
  ['🖼️', 'une fenêtre|la fenêtre', 'a window|the window', 'una ventana|la ventana', 'yon fenèt|fenèt la'], ['🛌', 'un lit|le lit', 'a bed|the bed', 'una cama|la cama', 'yon kabann|kabann nan'],
  ['🌳', 'un jardin|le jardin', 'a garden|the garden', 'un jardín|el jardín', 'yon jaden|jaden an'], ['🍽️', 'une table|la table', 'a table|the table', 'una mesa|la mesa', 'yon tab|tab la']]),
 clothes: LA([
  ['👔', 'une chemise|la chemise', 'a shirt|the shirt', 'una camisa|la camisa', 'yon chemiz|chemiz la'], ['👖', 'un pantalon|le pantalon', 'a pair of pants|the pants', 'un pantalón|el pantalón', 'yon pantalon|pantalon an'],
  ['👗', 'une robe|la robe', 'a dress|the dress', 'un vestido|el vestido', 'yon wòb|wòb la'], ['👟', 'des chaussures|les chaussures', 'some shoes|the shoes', 'unos zapatos|los zapatos', 'kèk soulye|soulye yo'],
  ['🎩', 'un chapeau|le chapeau', 'a hat|the hat', 'un sombrero|el sombrero', 'yon chapo|chapo a'], ['👜', 'un sac|le sac', 'a bag|the bag', 'un bolso|el bolso', 'yon sak|sak la'],
  ['🧥', 'une veste|la veste', 'a jacket|the jacket', 'una chaqueta|la chaqueta', 'yon vès|vès la'], ['🩳', 'une jupe|la jupe', 'a skirt|the skirt', 'una falda|la falda', 'yon jip|jip la']]),
 hours: LW([
  ['🕑', 'à deux heures', 'at two o’clock', 'a las dos', 'a de è'], ['🕒', 'à trois heures', 'at three o’clock', 'a las tres', 'a twa è'], ['🕓', 'à quatre heures', 'at four o’clock', 'a las cuatro', 'a kat è'],
  ['🕔', 'à cinq heures', 'at five o’clock', 'a las cinco', 'a senk è'], ['🕕', 'à six heures', 'at six o’clock', 'a las seis', 'a sis è'], ['🕖', 'à sept heures', 'at seven o’clock', 'a las siete', 'a sèt è'],
  ['🕗', 'à huit heures', 'at eight o’clock', 'a las ocho', 'a wit è'], ['🕘', 'à neuf heures', 'at nine o’clock', 'a las nueve', 'a nèf è'], ['🕙', 'à dix heures', 'at ten o’clock', 'a las diez', 'a dis è'],
  ['🕛', 'à midi', 'at noon', 'a mediodía', 'a midi']], 'w'),
 sky: LW([['🌧️', 'de la pluie', 'rain', 'lluvia', 'lapli'], ['☀️', 'du soleil', 'sun', 'sol', 'solèy'], ['💨', 'du vent', 'wind', 'viento', 'van'], ['☁️', 'des nuages', 'clouds', 'nubes', 'nyaj'], ['🌫️', 'du brouillard', 'fog', 'niebla', 'bwouya'], ['⛈️', 'une tempête', 'a storm', 'una tormenta', 'yon tanpèt']], 'w'),
 feel: LW([['🥵', 'chaud', 'hot', 'calor', 'cho'], ['🥶', 'froid', 'cold', 'frío', 'frèt'], ['😎', 'beau', 'nice', 'buen tiempo', 'bèl'], ['🌧️', 'mauvais', 'bad', 'mal tiempo', 'move']], 'w'),
 ache: LW([['🤕', 'à la tête', 'head', 'la cabeza', 'tèt'], ['🤢', 'au ventre', 'stomach', 'el estómago', 'vant'], ['🔙', 'au dos', 'back', 'la espalda', 'do'], ['😷', 'à la gorge', 'throat', 'la garganta', 'gòj'], ['✋', 'à la main', 'hand', 'la mano', 'men'], ['🦶', 'au pied', 'foot', 'el pie', 'pye']], 'w')
});
Object.assign(PAT, {
 where: P('a', 'd', T('Où est {x} ?', 'Where is {x}?', '¿Dónde está {x}?', 'Ki kote {x} ye ?'), T('{x} est à la maison.', '{x} is at home.', '{x} está en casa.', '{x} lakay.')),
 how: P('a', 'd', T('Comment va {x} ?', 'How is {x}?', '¿Cómo está {x}?', 'Kijan {x} ye ?'), T('{x} va bien, merci.', '{x} is fine, thanks.', '{x} está bien, gracias.', '{x} byen, mèsi.')),
 room: P('d', 'd', T('Où est {x} ?', 'Where is {x}?', '¿Dónde está {x}?', 'Ki kote {x} ye ?'), T('{x} est ici, à gauche.', '{x} is here, on the left.', '{x} está aquí, a la izquierda.', '{x} la a, sou bò goch.')),
 there: P('a', 'a', T('Il y a {x} ici ?', 'Is there {x} here?', '¿Hay {x} aquí?', 'Èske gen {x} la a ?'), T('Oui, il y a {x} ici.', 'Yes, there is {x} here.', 'Sí, hay {x} aquí.', 'Wi, gen {x} la a.')),
 tryOn: P('d', 'd', T('Je peux essayer {x} ?', 'Can I try on {x}?', '¿Puedo probarme {x}?', 'Èske m ka eseye {x} ?'), T('Bien sûr, essayez {x}.', 'Of course, try on {x}.', 'Claro, pruébese {x}.', 'Byen sèten, eseye {x}.')),
 hour: P('w', 'w', T('On se retrouve {x} ?', 'Shall we meet {x}?', '¿Nos vemos {x}?', 'N a wè {x} ?'), T('D’accord, {x} !', 'Okay, {x}!', '¡De acuerdo, {x}!', 'Dakò, {x} !')),
 leaves: P('w', 'w', T('Le bus part {x}.', 'The bus leaves {x}.', 'El autobús sale {x}.', 'Bis la ap pati {x}.'), T('Parfait, {x}, merci !', 'Perfect, {x}, thanks!', 'Perfecto, {x}, ¡gracias!', 'Pafè, {x}, mèsi !')),
 sky: P('w', 'w', T('Il y a {x} aujourd’hui ?', 'Do we have {x} today?', '¿Hay {x} hoy?', 'Èske gen {x} jodi a ?'), T('Oui, il y a {x} aujourd’hui.', 'Yes, we have {x} today.', 'Sí, hoy hay {x}.', 'Wi, gen {x} jodi a.')),
 feel: P('w', 'w', T('Il fait {x} ?', 'Is it {x}?', '¿Hace {x}?', 'Èske li {x} ?'), T('Oui, il fait {x}.', 'Yes, it’s {x}.', 'Sí, hace {x}.', 'Wi, li {x}.')),
 ache: P('w', 'w', T('J’ai mal {x}.', 'My {x} hurts.', 'Me duele {x}.', '{x} mwen fè mal.'), T('Je vois, vous avez mal {x}.', 'I see, your {x} hurts.', 'Entiendo, le duele {x}.', 'Mwen wè, {x} ou fè mal.'))
});
expand('family', PAT.where, LEX.family, range(0, 8)); expand('family', PAT.how, LEX.family, range(0, 4));
expand('home', PAT.room, LEX.home, range(0, 8)); expand('home', PAT.there, LEX.home, range(0, 4));
expand('weather', PAT.sky, LEX.sky, range(0, 6)); expand('weather', PAT.feel, LEX.feel, range(0, 4));
expand('clothes', PAT.want, LEX.clothes, range(0, 8)); expand('clothes', PAT.have, LEX.clothes, range(0, 4)); expand('clothes', PAT.tryOn, LEX.clothes, range(0, 4));
expand('time', PAT.hour, LEX.hours, range(0, 10)); expand('time', PAT.leaves, LEX.hours, range(0, 5));
expand('body', PAT.ache, LEX.ache, range(0, 6));
var TITLES2 = {};


/* ═══════════════ LOT 2 : 7 unités de plus (sensations, prix, restaurant, directions, métiers, actions, loisirs) ═══════════════ */
var NOTES = T('Place du village', 'Village square', 'Plaza del pueblo', 'Plas vilaj la'), BIENV = T('Bienvenue', 'Welcome', 'Bienvenido', 'Byenveni');
DEF.feelings = { scene: 'welcome', emoji: '😊', color: '#e0a000', model: null, back: null, role: T('Ami', 'Friend', 'Amigo', 'Zanmi'), place: NOTES, sign: BIENV, ai: null, ex: [], title: T('Faim, soif, fatigue…', 'Hungry, thirsty, tired…', 'Hambre, sed, sueño…', 'Grangou, swaf, fatig…') };
DEF.prices = { scene: 'market', emoji: '💰', color: '#3b8b3b', model: 'marketvendor', back: { name: 'marketshop', h: 5.2 }, role: T('Caissier', 'Cashier', 'Cajero', 'Kesye'), place: T('La caisse', 'Checkout', 'La caja', 'Kès la'), sign: T('Caisse', 'Checkout', 'Caja', 'Kès'), ai: null, ex: [], title: T('Les prix', 'Prices', 'Los precios', 'Pri yo') };
DEF.restaurant = { scene: 'cafe', emoji: '🍛', color: '#b5481c', model: 'waiter', back: { name: 'cafebuilding', h: 6 }, role: T('Serveur', 'Waiter', 'Camarero', 'Sèvè'), place: T('Restaurant', 'Restaurant', 'Restaurante', 'Restoran'), sign: T('Restaurant', 'Restaurant', 'Restaurante', 'Restoran'), ai: null, ex: [], title: T('Au restaurant', 'At the restaurant', 'En el restaurante', 'Nan restoran') };
DEF.directions = { scene: 'welcome', emoji: '🧭', color: '#2a6f97', model: null, back: null, role: T('Passant', 'Passer-by', 'Transeúnte', 'Pasan'), place: NOTES, sign: BIENV, ai: null, ex: [], title: T('Les directions', 'Directions', 'Las direcciones', 'Direksyon yo') };
DEF.jobs = { scene: 'office', emoji: '👷', color: '#6d4c9f', model: 'officeworker', back: { name: 'mairie', h: 6.5 }, role: T('Réceptionniste', 'Receptionist', 'Recepcionista', 'Resepsyonis'), place: T('Mairie', 'Town hall', 'Ayuntamiento', 'Mari'), sign: T('Mairie', 'Town hall', 'Ayuntamiento', 'Mari'), ai: null, ex: [], title: T('Les métiers', 'Jobs', 'Los oficios', 'Metye yo') };
DEF.verbs = { scene: 'welcome', emoji: '🏃', color: '#d65a31', model: null, back: null, role: T('Habitant', 'Villager', 'Habitante', 'Moun vilaj la'), place: NOTES, sign: BIENV, ai: null, ex: [], title: T('Les actions du quotidien', 'Daily actions', 'Acciones diarias', 'Aksyon chak jou') };
DEF.leisure = { scene: 'welcome', emoji: '🎵', color: '#9b59b6', model: null, back: null, role: T('Ami', 'Friend', 'Amigo', 'Zanmi'), place: NOTES, sign: BIENV, ai: null, ex: [], title: T('Les loisirs', 'Hobbies', 'Pasatiempos', 'Lwazi') };
DEF.restaurant.ex.push(
 [T('Bonsoir, nous avons réservé.', 'Good evening, we have a reservation.', 'Buenas noches, tenemos una reserva.', 'Bonswa, nou fè yon rezèvasyon.'), T('Bienvenue, suivez-moi à votre table.', 'Welcome, follow me to your table.', 'Bienvenidos, síganme a su mesa.', 'Byenvini, swiv mwen nan tab nou an.'), T('Voici votre addition.', 'Here is your bill.', 'Aquí tiene su cuenta.', 'Men bòdwo ou.')],
 [T('Quel est le plat du jour ?', 'What is today’s special?', '¿Cuál es el plato del día?', 'Kisa ki plat jou a ?'), T('Le plat du jour est le poisson grillé.', 'Today’s special is the grilled fish.', 'El plato del día es el pescado a la parrilla.', 'Plat jou a se pwason boukannen an.'), T('Le restaurant ferme à dix heures.', 'The restaurant closes at ten.', 'El restaurante cierra a las diez.', 'Restoran an fèmen a dis è.')],
 [T('C’est épicé ?', 'Is it spicy?', '¿Es picante?', 'Èske li pike ?'), T('Un peu. Voulez-vous moins de piment ?', 'A little. Would you like less pepper?', 'Un poco. ¿Quiere menos picante?', 'Yon ti kras. Èske ou vle mwens piman ?'), T('Oui, il est midi.', 'Yes, it is noon.', 'Sí, es mediodía.', 'Wi, li midi.')],
 [T('Je suis allergique aux arachides.', 'I’m allergic to peanuts.', 'Soy alérgico a los cacahuetes.', 'Mwen alèjik ak pistach.'), T('Pas de problème, je préviens la cuisine.', 'No problem, I’ll tell the kitchen.', 'Sin problema, aviso a la cocina.', 'Pa gen pwoblèm, m ap di kizin nan.'), T('Voilà un ticket pour la plage.', 'Here’s a ticket to the beach.', 'Aquí tiene un boleto a la playa.', 'Men yon tikè pou ale nan plaj la.')],
 [T('C’était excellent !', 'It was excellent!', '¡Estaba excelente!', 'Li te ekselan !'), T('Merci, nous sommes ravis !', 'Thank you, we’re delighted!', '¡Gracias, nos alegra mucho!', 'Mèsi, nou kontan anpil !'), T('Je voudrais un autre dessert.', 'I’d like another dessert.', 'Quisiera otro postre.', 'Mwen ta renmen yon lòt desè.')],
 [T('Pouvez-vous apporter de l’eau ?', 'Could you bring some water?', '¿Puede traer agua?', 'Èske ou ka pote dlo ?'), T('Bien sûr, je vous apporte de l’eau.', 'Of course, I’ll bring you some water.', 'Claro, le traigo agua.', 'Byen sèten, m ap pote dlo pou ou.'), T('Bien sûr, je vous apporte l’addition.', 'Of course, I’ll bring you the bill.', 'Claro, le traigo la cuenta.', 'Byen sèten, m ap pote bòdwo a pou ou.')]
);
DEF.prices.ex.push(
 [T('C’est trop cher !', 'That’s too expensive!', '¡Es muy caro!', 'Li two chè !'), T('Je vous fais un meilleur prix.', 'I’ll give you a better price.', 'Le hago un mejor precio.', 'M ap ba ou yon pi bon pri.'), T('Il fait très chaud.', 'It’s very hot.', 'Hace mucho calor.', 'Li cho anpil.')],
 [T('Pouvez-vous me rendre la monnaie ?', 'Can you give me change?', '¿Puede darme el cambio?', 'Èske ou ka ban m monnen an ?'), T('Voilà votre monnaie.', 'Here is your change.', 'Aquí tiene su cambio.', 'Men monnen ou.'), T('Voilà votre ticket.', 'Here is your ticket.', 'Aquí tiene su boleto.', 'Men tikè ou.')],
 [T('Combien ça coûte ?', 'How much is it?', '¿Cuánto cuesta?', 'Konbyen li koute ?'), T('Ça coûte cinquante gourdes.', 'It costs fifty gourdes.', 'Cuesta cincuenta gourdes.', 'Li koute senkant goud.'), T('C’est dans cinquante minutes.', 'It’s in fifty minutes.', 'Es en cincuenta minutos.', 'Se nan senkant minit.')]
);
DEF.directions.ex.push(
 [T('Excusez-moi, où est la banque ?', 'Excuse me, where is the bank?', 'Disculpe, ¿dónde está el banco?', 'Eskize m, ki kote bank la ye ?'), T('Tournez à gauche, puis allez tout droit.', 'Turn left, then go straight.', 'Gire a la izquierda y siga recto.', 'Vire agoch, apre ale tou dwat.'), T('Il est midi.', 'It is noon.', 'Es mediodía.', 'Li midi.')],
 [T('C’est loin ?', 'Is it far?', '¿Está lejos?', 'Èske li lwen ?'), T('Non, c’est à cinq minutes.', 'No, it’s five minutes away.', 'No, está a cinco minutos.', 'Non, li nan senk minit.'), T('Oui, je suis boulanger.', 'Yes, I’m a baker.', 'Sí, soy panadero.', 'Wi, mwen se boulanje.')],
 [T('Merci beaucoup !', 'Thank you very much!', '¡Muchas gracias!', 'Mèsi anpil !'), T('Je vous en prie, bonne route !', 'You’re welcome, have a good trip!', 'De nada, ¡buen viaje!', 'Pa dekwa, bon wout !'), T('Je voudrais un café.', 'I’d like a coffee.', 'Quisiera un café.', 'Mwen ta renmen yon kafe.')]
);
Object.assign(LEX, {
 dishes: LA([
  ['🍛', 'du riz aux haricots|le riz aux haricots', 'rice and beans|the rice and beans', 'arroz con frijoles|el arroz con frijoles', 'diri ak pwa|diri ak pwa a'], ['🍗', 'du poulet frit|le poulet frit', 'fried chicken|the fried chicken', 'pollo frito|el pollo frito', 'poul fri|poul fri a'],
  ['🥓', 'du porc frit|le porc frit', 'fried pork|the fried pork', 'cerdo frito|el cerdo frito', 'griyo|griyo a'], ['🍌', 'des bananes frites|les bananes frites', 'fried plantains|the fried plantains', 'plátanos fritos|los plátanos fritos', 'bannann peze|bannann peze a'],
  ['🍲', 'de la soupe joumou|la soupe joumou', 'pumpkin soup|the pumpkin soup', 'sopa de calabaza|la sopa de calabaza', 'soup joumou|soup joumou an'], ['🐟', 'du poisson grillé|le poisson grillé', 'grilled fish|the grilled fish', 'pescado a la parrilla|el pescado a la parrilla', 'pwason boukannen|pwason boukannen an'],
  ['🍮', 'un dessert|le dessert', 'a dessert|the dessert', 'un postre|el postre', 'yon desè|desè a']]),
 sense: LA([
  ['😋', 'j’ai faim|tu as faim', 'I’m hungry|you’re hungry', 'tengo hambre|tienes hambre', 'm grangou|ou grangou'], ['🥤', 'j’ai soif|tu as soif', 'I’m thirsty|you’re thirsty', 'tengo sed|tienes sed', 'm swaf|ou swaf'],
  ['😨', 'j’ai peur|tu as peur', 'I’m afraid|you’re afraid', 'tengo miedo|tienes miedo', 'm pè|ou pè'], ['😴', 'j’ai sommeil|tu as sommeil', 'I’m sleepy|you’re sleepy', 'tengo sueño|tienes sueño', 'm gen somèy|ou gen somèy'],
  ['🥵', 'j’ai chaud|tu as chaud', 'I’m hot|you’re hot', 'tengo calor|tienes calor', 'm cho|ou cho'], ['🥶', 'j’ai froid|tu as froid', 'I’m cold|you’re cold', 'tengo frío|tienes frío', 'm frèt|ou frèt']]),
 verbs: LW([
  ['🍽️', 'mange', 'eat', 'como', 'manje'], ['💼', 'travaille', 'work', 'trabajo', 'travay'], ['🚶', 'marche', 'walk', 'camino', 'mache'], ['📖', 'lis', 'read', 'leo', 'li'],
  ['☕', 'bois du café', 'drink coffee', 'bebo café', 'bwè kafe'], ['📻', 'écoute la radio', 'listen to the radio', 'escucho la radio', 'koute radyo'], ['🍳', 'cuisine', 'cook', 'cocino', 'kwit manje'], ['✏️', 'étudie', 'study', 'estudio', 'etidye']], 'w'),
 jobs: LW([
  ['🩺', 'médecin', 'a doctor', 'médico', 'doktè'], ['👩‍🏫', 'professeur', 'a teacher', 'profesor', 'pwofesè'], ['👨‍🍳', 'cuisinier', 'a cook', 'cocinero', 'kizinye'], ['🚌', 'chauffeur', 'a driver', 'conductor', 'chofè'],
  ['🌾', 'agriculteur', 'a farmer', 'agricultor', 'kiltivatè'], ['🎣', 'pêcheur', 'a fisherman', 'pescador', 'pechè'], ['🏪', 'commerçant', 'a merchant', 'comerciante', 'komèsan'], ['🥖', 'boulanger', 'a baker', 'panadero', 'boulanje']], 'w'),
 dirs: LW([
  ['⬅️', 'à gauche', 'on the left', 'a la izquierda', 'sou bò goch'], ['➡️', 'à droite', 'on the right', 'a la derecha', 'sou bò dwat'], ['⬆️', 'tout droit', 'straight ahead', 'todo recto', 'tou dwat'], ['📍', 'près d’ici', 'near here', 'cerca de aquí', 'toupre isit la'],
  ['🛣️', 'loin d’ici', 'far from here', 'lejos de aquí', 'lwen isit la'], ['👀', 'devant', 'in front', 'enfrente', 'devan'], ['🔙', 'derrière', 'behind', 'detrás', 'dèyè'], ['↔️', 'en face', 'opposite', 'en frente', 'anfas']], 'w'),
 fun: LW([
  ['🎵', 'la musique', 'music', 'la música', 'mizik'], ['⚽', 'le football', 'football', 'el fútbol', 'foutbòl'], ['🏖️', 'la plage', 'the beach', 'la playa', 'plaj la'], ['👩‍🍳', 'cuisiner', 'cooking', 'cocinar', 'kwit manje'],
  ['📚', 'lire', 'reading', 'leer', 'li'], ['💃', 'danser', 'dancing', 'bailar', 'danse'], ['🏊', 'nager', 'swimming', 'nadar', 'naje'], ['🎤', 'chanter', 'singing', 'cantar', 'chante']], 'w')
});
LEX.coins = LEX.n2.concat(LEX.n1.slice(5));
Object.assign(PAT, {
 more: P('a', 'a', T('Encore {x}, s’il vous plaît.', 'More {x}, please.', 'Más {x}, por favor.', 'Ankò {x}, tanpri.'), T('Tout de suite, encore {x}.', 'Right away, more {x}.', 'Enseguida, más {x}.', 'Touswit, ankò {x}.')),
 sense: P('a', 'd', T('{x}.', '{x}.', '{x}.', '{x}.'), T('Ah, {x} ?', 'Oh, {x}?', 'Ah, ¿{x}?', 'Ah, {x} ?')),
 sense2: P('d', 'a', T('{x} ?', '{x}?', '¿{x}?', '{x} ?'), T('Oui, {x}.', 'Yes, {x}.', 'Sí, {x}.', 'Wi, {x}.')),
 coins: P('w', 'w', T('J’ai {x} gourdes, ça suffit ?', 'I have {x} gourdes, is that enough?', 'Tengo {x} gourdes, ¿alcanza?', 'M gen {x} goud, èske sa ase ?'), T('Oui, {x} gourdes, c’est parfait.', 'Yes, {x} gourdes is perfect.', 'Sí, {x} gourdes es perfecto.', 'Wi, {x} goud, sa ase.')),
 dirq: P('w', 'w', T('La mairie est {x}, non ?', 'The town hall is {x}, right?', 'El ayuntamiento está {x}, ¿no?', 'Mari a {x}, pa vre ?'), T('Oui, la mairie est {x}.', 'Yes, the town hall is {x}.', 'Sí, el ayuntamiento está {x}.', 'Wi, mari a {x}.')),
 morning: P('w', 'w', T('Le matin, je {x}.', 'In the morning, I {x}.', 'Por la mañana, {x}.', 'Nan maten, mwen {x}.'), T('Moi aussi, le matin, je {x}.', 'Me too, in the morning I {x}.', 'Yo también, por la mañana, {x}.', 'Mwen tou, nan maten, mwen {x}.')),
 evening: P('w', 'w', T('Le soir, je {x}.', 'In the evening, I {x}.', 'Por la noche, {x}.', 'Nan aswè, mwen {x}.'), T('Moi aussi, le soir, je {x}.', 'Me too, in the evening I {x}.', 'Yo también, por la noche, {x}.', 'Mwen tou, nan aswè, mwen {x}.')),
 job: P('w', 'w', T('Tu es {x} ?', 'Are you {x}?', '¿Eres {x}?', 'Èske ou se {x} ?'), T('Oui, je suis {x}.', 'Yes, I’m {x}.', 'Sí, soy {x}.', 'Wi, mwen se {x}.')),
 job2: P('w', 'w', T('Mon frère est {x}.', 'My brother is {x}.', 'Mi hermano es {x}.', 'Frè mwen se {x}.'), T('Ah oui, ton frère est {x} !', 'Oh really, your brother is {x}!', 'Ah sí, ¡tu hermano es {x}!', 'A wi, frè ou se {x} !')),
 likes: P('w', 'w', T('Tu aimes {x} ?', 'Do you like {x}?', '¿Te gusta {x}?', 'Èske ou renmen {x} ?'), T('Oui, j’aime beaucoup {x}.', 'Yes, I really like {x}.', 'Sí, me gusta mucho {x}.', 'Wi, mwen renmen {x} anpil.')),
 hobby: P('w', 'w', T('Mon passe-temps préféré, c’est {x}.', 'My favorite hobby is {x}.', 'Mi pasatiempo favorito es {x}.', 'Pasyon mwen se {x}.'), T('Ah oui, ton passe-temps préféré, c’est {x} !', 'Oh yes, your favorite hobby is {x}!', 'Ah sí, ¡tu pasatiempo favorito es {x}!', 'A wi, pasyon ou se {x} !'))
});
expand('feelings', PAT.sense, LEX.sense, range(0, 6)); expand('feelings', PAT.sense2, LEX.sense, range(0, 6));
expand('prices', PAT.coins, LEX.coins, range(0, 14));
expand('restaurant', PAT.order, LEX.dishes, range(0, 7)); expand('restaurant', PAT.more, LEX.dishes, range(0, 4));
expand('directions', PAT.dirq, LEX.dirs, range(0, 8));
expand('jobs', PAT.job, LEX.jobs, range(0, 8)); expand('jobs', PAT.job2, LEX.jobs, range(0, 4));
expand('verbs', PAT.morning, LEX.verbs, range(0, 8)); expand('verbs', PAT.evening, LEX.verbs, range(0, 6));
expand('leisure', PAT.likes, LEX.fun, range(0, 8)); expand('leisure', PAT.hobby, LEX.fun, range(0, 5));


/* ═══════════════ LOT 3 : 8 unités de plus (urgences, banque, bureau, hôtel, téléphone, fêtes, animaux, mini-conversations) ═══════════════ */
DEF.animals = { scene: 'welcome', emoji: '🐕', color: '#7a9a2e', model: null, back: null, role: T('Voisin', 'Neighbor', 'Vecino', 'Vwazen'), place: NOTES, sign: BIENV, ai: null, ex: [], title: T('Les animaux', 'Animals', 'Los animales', 'Bèt yo') };
DEF.festivals = { scene: 'welcome', emoji: '🎭', color: '#c2185b', model: null, back: null, role: T('Habitant', 'Villager', 'Habitante', 'Moun vilaj la'), place: NOTES, sign: BIENV, ai: null, ex: [], title: T('Fêtes et traditions', 'Festivals and traditions', 'Fiestas y tradiciones', 'Fèt ak tradisyon') };
DEF.emergency = { scene: 'office', emoji: '🚑', color: '#c62828', model: 'officeworker', back: { name: 'pharmacy', h: 6 }, role: T('Opérateur d’urgence', 'Emergency operator', 'Operador de emergencias', 'Operatè ijans'), place: T('Centre d’urgence', 'Emergency center', 'Centro de emergencias', 'Sant ijans'), sign: T('Urgences', 'Emergency', 'Urgencias', 'Ijans'), ai: null, ex: [], title: T('Les urgences', 'Emergencies', 'Las urgencias', 'Ijans yo') };
DEF.bank = { scene: 'office', emoji: '🏦', color: '#37474f', model: 'officeworker', back: { name: 'mairie', h: 6.5 }, role: T('Employé de banque', 'Bank clerk', 'Empleado de banco', 'Anplwaye labank'), place: T('Banque', 'Bank', 'Banco', 'Bank'), sign: T('Banque', 'Bank', 'Banco', 'Bank'), ai: null, ex: [], title: T('La banque et l’argent', 'Bank and money', 'El banco y el dinero', 'Bank ak lajan') };
DEF.work = { scene: 'office', emoji: '🗂️', color: '#546e7a', model: 'officeworker', back: { name: 'mairie', h: 6.5 }, role: T('Assistant', 'Assistant', 'Asistente', 'Asistan'), place: T('Bureau', 'Office', 'Oficina', 'Biwo'), sign: T('Bureau', 'Office', 'Oficina', 'Biwo'), ai: null, ex: [], title: T('Le bureau', 'The office', 'La oficina', 'Biwo a') };
DEF.hotel = { scene: 'office', emoji: '🏨', color: '#8d6e63', model: 'officeworker', back: { name: 'mairie', h: 6.5 }, role: T('Réceptionniste d’hôtel', 'Hotel receptionist', 'Recepcionista de hotel', 'Resepsyonis otèl'), place: T('Hôtel', 'Hotel', 'Hotel', 'Otèl'), sign: T('Hôtel', 'Hotel', 'Hotel', 'Otèl'), ai: null, ex: [], title: T('À l’hôtel', 'At the hotel', 'En el hotel', 'Nan otèl') };
DEF.phone = { scene: 'office', emoji: '📱', color: '#1565c0', model: 'officeworker', back: { name: 'mairie', h: 6.5 }, role: T('Technicien', 'Technician', 'Técnico', 'Teknisyen'), place: T('Boutique de téléphones', 'Phone shop', 'Tienda de teléfonos', 'Boutik telefòn'), sign: T('Téléphones', 'Phones', 'Teléfonos', 'Telefòn'), ai: null, ex: [], title: T('Téléphone et internet', 'Phone and internet', 'Teléfono e internet', 'Telefòn ak entènèt') };
DEF.dialogues = { scene: 'welcome', emoji: '💬', color: '#00897b', model: null, back: null, role: T('Habitant', 'Villager', 'Habitante', 'Moun vilaj la'), place: NOTES, sign: BIENV, ai: null, ex: [], title: T('Mini-conversations', 'Mini conversations', 'Mini conversaciones', 'Ti konvèsasyon') };
/* Hand-written : urgences, banque, hôtel, téléphone */
DEF.emergency.ex.push(
 [T('Au secours !', 'Help!', '¡Socorro!', 'Ede m !'), T('Qu’est-ce qui se passe ?', 'What’s happening?', '¿Qué pasa?', 'Kisa k ap pase ?'), T('Voici votre addition.', 'Here is your bill.', 'Aquí tiene su cuenta.', 'Men bòdwo ou.')],
 [T('Il y a eu un accident.', 'There was an accident.', 'Hubo un accidente.', 'Te gen yon aksidan.'), T('Restez calme, j’envoie de l’aide.', 'Stay calm, I’m sending help.', 'Mantenga la calma, envío ayuda.', 'Rete kalm, m ap voye èd.'), T('Il fait très chaud.', 'It’s very hot.', 'Hace mucho calor.', 'Li cho anpil.')]);
DEF.bank.ex.push(
 [T('Je voudrais retirer de l’argent.', 'I’d like to withdraw some money.', 'Quisiera retirar dinero.', 'Mwen ta renmen retire lajan.'), T('Bien sûr, votre carte, s’il vous plaît.', 'Of course, your card, please.', 'Claro, su tarjeta, por favor.', 'Byen sèten, kat ou, tanpri.'), T('Bien sûr, voici votre baguette.', 'Of course, here is your baguette.', 'Claro, aquí tiene su baguette.', 'Byen sèten, men bagèt ou.')],
 [T('Je voudrais ouvrir un compte.', 'I’d like to open an account.', 'Quisiera abrir una cuenta.', 'Mwen ta renmen louvri yon kont.'), T('Avec plaisir, remplissez ce formulaire.', 'With pleasure, fill in this form.', 'Con gusto, rellene este formulario.', 'Avèk plezi, ranpli fòm sa a.'), T('Avec plaisir, voici le menu.', 'With pleasure, here is the menu.', 'Con gusto, aquí tiene el menú.', 'Avèk plezi, men meni an.')],
 [T('Merci, au revoir !', 'Thank you, goodbye!', '¡Gracias, adiós!', 'Mèsi, orevwa !'), T('Je vous en prie, bonne journée !', 'You’re welcome, have a nice day!', 'De nada, ¡que tenga buen día!', 'Pa dekwa, bon jounen !'), T('Bonjour, j’ai un rendez-vous.', 'Hello, I have an appointment.', 'Hola, tengo una cita.', 'Bonjou, mwen gen yon randevou.')]);
DEF.hotel.ex.push(
 [T('Bonjour, j’ai une réservation.', 'Hello, I have a reservation.', 'Hola, tengo una reserva.', 'Bonjou, mwen gen yon rezèvasyon.'), T('Bienvenue ! Quel est votre nom ?', 'Welcome! What’s your name?', '¡Bienvenido! ¿Cuál es su nombre?', 'Byenvini ! Ki non ou ?'), T('Bienvenue ! Voici votre addition.', 'Welcome! Here is your bill.', '¡Bienvenido! Aquí tiene su cuenta.', 'Byenvini ! Men bòdwo ou.')],
 [T('À quelle heure est le petit-déjeuner ?', 'What time is breakfast?', '¿A qué hora es el desayuno?', 'A ki lè se manje maten an ?'), T('Le petit-déjeuner est à sept heures.', 'Breakfast is at seven o’clock.', 'El desayuno es a las siete.', 'Manje maten an se a sèt è.'), T('Le petit-déjeuner coûte vingt gourdes.', 'Breakfast costs twenty gourdes.', 'El desayuno cuesta veinte gourdes.', 'Manje maten an koute ven goud.')],
 [T('Je pars demain matin.', 'I’m leaving tomorrow morning.', 'Me voy mañana por la mañana.', 'M ap pati demen maten.'), T('Très bien, je prépare votre addition.', 'Very well, I’ll prepare your bill.', 'Muy bien, preparo su cuenta.', 'Trè byen, m ap prepare bòdwo ou.'), T('Très bien, voici votre baguette.', 'Very well, here is your baguette.', 'Muy bien, aquí tiene su baguette.', 'Trè byen, men bagèt ou.')]);
DEF.phone.ex.push(
 [T('Quel est le mot de passe du wifi ?', 'What’s the wifi password?', '¿Cuál es la contraseña del wifi?', 'Ki modpas wifi a ?'), T('Le mot de passe est écrit ici.', 'The password is written here.', 'La contraseña está escrita aquí.', 'Modpas la ekri isit la.'), T('Il est midi.', 'It is noon.', 'Es mediodía.', 'Li midi.')],
 [T('Mon téléphone ne marche pas.', 'My phone doesn’t work.', 'Mi teléfono no funciona.', 'Telefòn mwen pa mache.'), T('Je regarde ça tout de suite.', 'I’ll look at it right away.', 'Lo reviso ahora mismo.', 'M ap gade sa touswit.'), T('Je voudrais un café.', 'I’d like a coffee.', 'Quisiera un café.', 'Mwen ta renmen yon kafe.')],
 [T('Merci pour votre aide !', 'Thank you for your help!', '¡Gracias por su ayuda!', 'Mèsi pou èd ou !'), T('Avec plaisir, à bientôt !', 'My pleasure, see you soon!', 'Con gusto, ¡hasta pronto!', 'Avèk plezi, a byento !'), T('Combien coûte le pain ?', 'How much is the bread?', '¿Cuánto cuesta el pan?', 'Konbyen pen an koute ?')]);
/* Mini-conversations : deux répliques enchaînées (ex.next) */
function DLG(c1, p1, b1, c2, p2, b2) { var e = [c1, p1, b1]; e.next = [c2, p2, b2]; DEF.dialogues.ex.push(e); }
DLG(T('Bonjour, je voudrais un café.', 'Hello, I’d like a coffee.', 'Hola, quisiera un café.', 'Bonjou, mwen ta renmen yon kafe.'), T('Bonjour ! Avec du sucre ?', 'Hello! With sugar?', '¡Hola! ¿Con azúcar?', 'Bonjou ! Ak sik ?'), T('Il fait très chaud.', 'It’s very hot.', 'Hace mucho calor.', 'Li cho anpil.'),
    T('Oui, un peu de sucre, s’il vous plaît.', 'Yes, a little sugar, please.', 'Sí, un poco de azúcar, por favor.', 'Wi, yon ti kras sik, tanpri.'), T('Voilà votre café. Bonne journée !', 'Here’s your coffee. Have a nice day!', 'Aquí tiene su café. ¡Buen día!', 'Men kafe ou. Bon jounen !'), T('Voilà votre ticket de bus.', 'Here is your bus ticket.', 'Aquí tiene su boleto de autobús.', 'Men tikè bis ou.'));
DLG(T('Combien coûtent les mangues ?', 'How much are the mangoes?', '¿Cuánto cuestan los mangos?', 'Konbyen mango yo koute ?'), T('Cinquante gourdes la main.', 'Fifty gourdes a bunch.', 'Cincuenta gourdes el racimo.', 'Senkant goud la men.'), T('Elles viennent de la montagne.', 'They come from the mountains.', 'Vienen de la montaña.', 'Yo soti nan mòn.'),
    T('D’accord, j’en prends deux.', 'Okay, I’ll take two.', 'De acuerdo, me llevo dos.', 'Dakò, m ap pran de.'), T('Très bien, voilà deux mangues.', 'Very well, here are two mangoes.', 'Muy bien, aquí tiene dos mangos.', 'Trè byen, men de mango.'), T('Très bien, voilà deux bananes.', 'Very well, here are two bananas.', 'Muy bien, aquí tiene dos plátanos.', 'Trè byen, men de bannann.'));
DLG(T('Ce bus va à la plage ?', 'Does this bus go to the beach?', '¿Este autobús va a la playa?', 'Èske bis sa a ale nan plaj la ?'), T('Oui, montez, nous partons bientôt.', 'Yes, get on, we’re leaving soon.', 'Sí, suba, salimos pronto.', 'Wi, monte, nou pral pati talè konsa.'), T('Il est huit heures et demie.', 'It’s half past eight.', 'Son las ocho y media.', 'Li uit è edmi.'),
    T('Combien coûte le ticket ?', 'How much is the ticket?', '¿Cuánto cuesta el boleto?', 'Konbyen tikè a koute ?'), T('Le ticket coûte vingt gourdes.', 'The ticket costs twenty gourdes.', 'El boleto cuesta veinte gourdes.', 'Tikè a koute ven goud.'), T('Le bus part dans vingt minutes.', 'The bus leaves in twenty minutes.', 'El autobús sale en veinte minutos.', 'Bis la ap pati nan ven minit.'));
DLG(T('Bonjour, j’ai mal à la tête.', 'Hello, my head hurts.', 'Hola, me duele la cabeza.', 'Bonjou, tèt mwen fè mal.'), T('Depuis quand avez-vous mal ?', 'Since when does it hurt?', '¿Desde cuándo le duele?', 'Depi kilè li fè ou mal ?'), T('Voici votre ticket de bus.', 'Here’s your bus ticket.', 'Aquí tiene su boleto de autobús.', 'Men tikè bis ou.'),
    T('Depuis hier soir.', 'Since last night.', 'Desde anoche.', 'Depi yè swa.'), T('Prenez ce médicament et reposez-vous.', 'Take this medicine and rest.', 'Tome esta medicina y descanse.', 'Pran medikaman sa a epi repoze w.'), T('Prenez le bus numéro cinq.', 'Take bus number five.', 'Tome el autobús número cinco.', 'Pran bis nimewo senk la.'));
DLG(T('Une table pour deux, s’il vous plaît.', 'A table for two, please.', 'Una mesa para dos, por favor.', 'Yon tab pou de moun, tanpri.'), T('Bien sûr, suivez-moi.', 'Of course, follow me.', 'Claro, sígame.', 'Byen sèten, swiv mwen.'), T('Je recommande de prendre un taxi.', 'I recommend taking a taxi.', 'Le recomiendo tomar un taxi.', 'Mwen rekòmande pran yon taksi.'),
    T('Qu’est-ce que vous me conseillez ?', 'What do you recommend?', '¿Qué me recomienda?', 'Kisa ou rekòmande m ?'), T('Le poisson grillé est excellent.', 'The grilled fish is excellent.', 'El pescado a la parrilla es excelente.', 'Pwason boukannen an ekselan.'), T('Voici votre addition.', 'Here is your bill.', 'Aquí tiene su cuenta.', 'Men bòdwo ou.'));
DLG(T('Bonjour, j’ai un rendez-vous.', 'Hello, I have an appointment.', 'Hola, tengo una cita.', 'Bonjou, mwen gen yon randevou.'), T('Quel est votre nom ?', 'What’s your name?', '¿Cuál es su nombre?', 'Ki non ou ?'), T('Nous sommes en décembre.', 'It’s December.', 'Estamos en diciembre.', 'Nou nan desanm.'),
    T('C’est pour un acte de naissance.', 'It’s for a birth certificate.', 'Es para un acta de nacimiento.', 'Se pou yon ekstrè nesans.'), T('Très bien, montez au deuxième étage.', 'Very well, go up to the second floor.', 'Muy bien, suba al segundo piso.', 'Trè byen, monte nan dezyèm etaj la.'), T('Très bien, voici le menu.', 'Very well, here is the menu.', 'Muy bien, aquí tiene el menú.', 'Trè byen, men meni an.'));
DLG(T('Madame, je n’ai pas de crayon.', 'Teacher, I don’t have a pencil.', 'Profesora, no tengo lápiz.', 'Pwofesè, mwen pa gen kreyon.'), T('Tiens, prends celui-ci.', 'Here, take this one.', 'Toma, coge este.', 'Pran sa a.'), T('Tiens, voici ton ticket de bus.', 'Here, this is your bus ticket.', 'Toma, aquí tienes tu boleto.', 'Pran, men tikè bis ou.'),
    T('Merci ! Quel est le devoir pour demain ?', 'Thanks! What’s the homework for tomorrow?', '¡Gracias! ¿Cuál es la tarea para mañana?', 'Mèsi ! Kisa devwa a pou demen ye ?'), T('Lisez la page dix et répondez.', 'Read page ten and answer.', 'Lean la página diez y respondan.', 'Li paj dis la epi reponn.'), T('Mangez à la cantine à midi.', 'Eat at the canteen at noon.', 'Coman en el comedor al mediodía.', 'Manje nan kantin nan a midi.'));
DLG(T('Bonjour ! Comment va ta mère ?', 'Hello! How is your mother?', '¡Hola! ¿Cómo está tu madre?', 'Bonjou ! Kijan manman ou ye ?'), T('Elle va bien, merci. Et toi ?', 'She’s fine, thanks. And you?', 'Está bien, gracias. ¿Y tú?', 'Li byen, mèsi. E ou menm ?'), T('Mon frère est médecin.', 'My brother is a doctor.', 'Mi hermano es médico.', 'Frè mwen se doktè.'),
    T('Très bien, merci. Il fait beau aujourd’hui !', 'Very well, thanks. The weather is nice today!', '¡Muy bien, gracias! ¡Hoy hace buen tiempo!', 'Trè byen, mèsi. Li bèl jodi a !'), T('Oui, il fait très beau.', 'Yes, it’s really nice.', 'Sí, hace muy buen tiempo.', 'Wi, li bèl anpil.'), T('Oui, j’ai très faim.', 'Yes, I’m very hungry.', 'Sí, tengo mucha hambre.', 'Wi, m grangou anpil.'));
Object.assign(LEX, {
 animals: LA([['🐕', 'un chien|le chien', 'a dog|the dog', 'un perro|el perro', 'yon chen|chen an'], ['🐈', 'un chat|le chat', 'a cat|the cat', 'un gato|el gato', 'yon chat|chat la'], ['🐦', 'un oiseau|l’oiseau', 'a bird|the bird', 'un pájaro|el pájaro', 'yon zwazo|zwazo a'], ['🐴', 'un cheval|le cheval', 'a horse|the horse', 'un caballo|el caballo', 'yon cheval|cheval la'],
  ['🐄', 'une vache|la vache', 'a cow|the cow', 'una vaca|la vaca', 'yon bèf|bèf la'], ['🐐', 'une chèvre|la chèvre', 'a goat|the goat', 'una cabra|la cabra', 'yon kabrit|kabrit la'], ['🐖', 'un cochon|le cochon', 'a pig|the pig', 'un cerdo|el cerdo', 'yon kochon|kochon an'], ['🐔', 'une poule|la poule', 'a hen|the hen', 'una gallina|la gallina', 'yon poul|poul la']]),
 fest: LW([['🎭', 'le carnaval', 'Carnival', 'el carnaval', 'kanaval'], ['🎄', 'Noël', 'Christmas', 'la Navidad', 'Nwèl'], ['🐣', 'Pâques', 'Easter', 'la Pascua', 'Pak'], ['🎆', 'le Nouvel An', 'New Year', 'el Año Nuevo', 'Nouvèl Ane'], ['🇭🇹', 'la fête de l’Indépendance', 'Independence Day', 'el Día de la Independencia', 'fèt endepandans'], ['👩‍👧', 'la fête des mères', 'Mother’s Day', 'el Día de la Madre', 'fèt manman']], 'w'),
 urgent: LA([['🩺', 'un médecin|le médecin', 'a doctor|the doctor', 'un médico|al médico', 'yon doktè|doktè a'], ['🚑', 'une ambulance|l’ambulance', 'an ambulance|the ambulance', 'una ambulancia|a la ambulancia', 'yon anbilans|anbilans lan'], ['👮', 'la police|la police', 'the police|the police', 'la policía|a la policía', 'lapolis|lapolis'], ['🚒', 'les pompiers|les pompiers', 'the fire department|the fire department', 'los bomberos|a los bomberos', 'ponpye yo|ponpye yo'], ['🏥', 'un hôpital|l’hôpital', 'a hospital|the hospital', 'un hospital|al hospital', 'yon lopital|lopital la']]),
 bank: LA([['🧾', 'un reçu|le reçu', 'a receipt|the receipt', 'un recibo|el recibo', 'yon resi|resi a'], ['💳', 'une carte bancaire|la carte bancaire', 'a bank card|the bank card', 'una tarjeta bancaria|la tarjeta bancaria', 'yon kat labank|kat labank lan'], ['📝', 'un chèque|le chèque', 'a check|the check', 'un cheque|el cheque', 'yon chèk|chèk la'], ['💵', 'un billet de cent gourdes|le billet de cent gourdes', 'a hundred-gourde bill|the hundred-gourde bill', 'un billete de cien gourdes|el billete de cien gourdes', 'yon biyè san goud|biyè san goud la'], ['🪙', 'de la monnaie|la monnaie', 'some change|the change', 'cambio|el cambio', 'yon ti monnen|monnen an'], ['🔑', 'un code|le code', 'a PIN code|the PIN code', 'un código|el código', 'yon kòd|kòd la']]),
 office2: LA([['💻', 'un ordinateur|l’ordinateur', 'a computer|the computer', 'un ordenador|el ordenador', 'yon òdinatè|òdinatè a'], ['☎️', 'un téléphone|le téléphone', 'a phone|the phone', 'un teléfono|el teléfono', 'yon telefòn|telefòn nan'], ['📊', 'un rapport|le rapport', 'a report|the report', 'un informe|el informe', 'yon rapò|rapò a'], ['📅', 'un agenda|l’agenda', 'a planner|the planner', 'una agenda|la agenda', 'yon ajanda|ajanda a'], ['📁', 'un dossier|le dossier', 'a folder|the folder', 'una carpeta|la carpeta', 'yon dosye|dosye a'], ['🔑', 'une clé|la clé', 'a key|the key', 'una llave|la llave', 'yon kle|kle a']]),
 hotel: LA([['🔑', 'une clé|la clé', 'a key|the key', 'una llave|la llave', 'yon kle|kle a'], ['🛏️', 'une chambre|la chambre', 'a room|the room', 'una habitación|la habitación', 'yon chanm|chanm nan'], ['🍳', 'un petit-déjeuner|le petit-déjeuner', 'a breakfast|the breakfast', 'un desayuno|el desayuno', 'yon manje maten|manje maten an'], ['🏊', 'une piscine|la piscine', 'a pool|the pool', 'una piscina|la piscina', 'yon pisin|pisin nan'], ['🧳', 'une valise|la valise', 'a suitcase|the suitcase', 'una maleta|la maleta', 'yon valiz|valiz la'], ['🚖', 'un taxi|le taxi', 'a taxi|the taxi', 'un taxi|el taxi', 'yon taksi|taksi a']]),
 tech: LA([['📱', 'un téléphone|le téléphone', 'a phone|the phone', 'un teléfono|el teléfono', 'yon telefòn|telefòn nan'], ['🔌', 'un chargeur|le chargeur', 'a charger|the charger', 'un cargador|el cargador', 'yon chajè|chajè a'], ['💻', 'un ordinateur|l’ordinateur', 'a computer|the computer', 'un ordenador|el ordenador', 'yon òdinatè|òdinatè a'], ['🎧', 'des écouteurs|les écouteurs', 'some headphones|the headphones', 'unos auriculares|los auriculares', 'yon ekoutè|ekoutè a'], ['🔋', 'une batterie|la batterie', 'a battery|the battery', 'una batería|la batería', 'yon batri|batri a'], ['🔗', 'un câble|le câble', 'a cable|the cable', 'un cable|el cable', 'yon kab|kab la']])
});
Object.assign(PAT, {
 urgent: P('a', 'd', T('Il me faut {x}, vite !', 'I need {x}, quickly!', 'Necesito {x}, ¡rápido!', 'M bezwen {x}, vit !'), T('J’appelle {x} tout de suite.', 'I’m calling {x} right away.', 'Llamo {x} ahora mismo.', 'M ap rele {x} touswit.')),
 give: P('a', 'd', T('Pouvez-vous me donner {x} ?', 'Could you give me {x}?', '¿Puede darme {x}?', 'Èske ou ka ban mwen {x} ?'), T('Bien sûr, voilà {x}.', 'Of course, here you go: {x}.', 'Claro, aquí tiene {x}.', 'Byen sèten, men {x}.')),
 desk: P('d', 'd', T('Où est {x} ?', 'Where is {x}?', '¿Dónde está {x}?', 'Ki kote {x} ye ?'), T('{x} est sur votre bureau.', '{x} is on your desk.', '{x} está sobre su escritorio.', '{x} sou biwo ou a.')),
 soon: P('w', 'w', T('{x}, c’est bientôt !', '{x} is coming soon!', 'Pronto llega {x}.', '{x} ap vini talè konsa.'), T('Oui, j’adore {x} !', 'Yes, I love {x}!', 'Sí, ¡me encanta {x}!', 'Wi, mwen renmen {x} anpil !')),
 see: P('a', 'a', T('Tu vois {x} ?', 'Do you see {x}?', '¿Ves {x}?', 'Èske ou wè {x} ?'), T('Oui, je vois {x} !', 'Yes, I see {x}!', 'Sí, ¡veo {x}!', 'Wi, mwen wè {x} !')),
 garden: P('d', 'd', T('Où est {x} ?', 'Where is {x}?', '¿Dónde está {x}?', 'Ki kote {x} ye ?'), T('{x} est dans le jardin.', '{x} is in the garden.', '{x} está en el jardín.', '{x} nan jaden an.'))
});
expand('emergency', PAT.urgent, LEX.urgent, range(0, 5));
expand('bank', PAT.give, LEX.bank, range(0, 6));
expand('work', PAT.desk, LEX.office2, range(0, 6)); expand('work', PAT.need, LEX.office2, range(0, 6));
expand('hotel', PAT.want, LEX.hotel, range(0, 6)); expand('hotel', PAT.have, LEX.hotel, range(0, 4));
expand('phone', PAT.lend, LEX.tech, range(0, 6)); expand('phone', PAT.have, LEX.tech, range(0, 4));
expand('festivals', PAT.soon, LEX.fest, range(0, 6)); expand('festivals', PAT.likes, LEX.fest, range(0, 6));
expand('animals', PAT.see, LEX.animals, range(0, 8)); expand('animals', PAT.garden, LEX.animals, range(0, 4));


/* ═══════════════ LOT 4 : passé, futur proche, vouloir/pouvoir, « vous », mois, saisons, conversations à trois répliques ═══════════════ */
DEF.past = { scene: 'welcome', emoji: '⏪', color: '#6d4c41', model: null, back: null, role: T('Ami', 'Friend', 'Amigo', 'Zanmi'), place: NOTES, sign: BIENV, ai: null, ex: [], title: T('Hier : le passé', 'Yesterday: the past', 'Ayer: el pasado', 'Yè : sa ki pase a') };
DEF.future = { scene: 'welcome', emoji: '⏩', color: '#00838f', model: null, back: null, role: T('Ami', 'Friend', 'Amigo', 'Zanmi'), place: NOTES, sign: BIENV, ai: null, ex: [], title: T('Demain : le futur proche', 'Tomorrow: the near future', 'Mañana: el futuro cercano', 'Demen : fiti pwòch') };
DEF.verbs2 = { scene: 'welcome', emoji: '💪', color: '#ef6c00', model: null, back: null, role: T('Ami', 'Friend', 'Amigo', 'Zanmi'), place: NOTES, sign: BIENV, ai: null, ex: [], title: T('Vouloir et pouvoir', 'Wanting and being able', 'Querer y poder', 'Vle ak ka') };
DEF.formal = { scene: 'office', emoji: '🎩', color: '#455a64', model: 'officeworker', back: { name: 'mairie', h: 6.5 }, role: T('Directeur', 'Director', 'Director', 'Direktè'), place: T('Mairie', 'Town hall', 'Ayuntamiento', 'Mari'), sign: T('Mairie', 'Town hall', 'Ayuntamiento', 'Mari'), ai: null, ex: [], title: T('La politesse (« vous »)', 'Politeness (formal “you”)', 'La cortesía («usted»)', 'Politès (« ou » respektye)') };
DEF.months = { scene: 'office', emoji: '🗓️', color: '#5e35b1', model: 'officeworker', back: { name: 'mairie', h: 6.5 }, role: T('Réceptionniste', 'Receptionist', 'Recepcionista', 'Resepsyonis'), place: T('Mairie', 'Town hall', 'Ayuntamiento', 'Mari'), sign: T('Mairie', 'Town hall', 'Ayuntamiento', 'Mari'), ai: null, ex: [], title: T('Les mois de l’année', 'Months of the year', 'Los meses del año', 'Mwa nan ane a') };
DEF.seasons = { scene: 'welcome', emoji: '🌦️', color: '#0277bd', model: null, back: null, role: T('Habitant', 'Villager', 'Habitante', 'Moun vilaj la'), place: NOTES, sign: BIENV, ai: null, ex: [], title: T('Saisons et moments', 'Seasons and moments', 'Estaciones y momentos', 'Sezon ak moman') };
DEF.dialogues2 = { scene: 'welcome', emoji: '🗣️', color: '#00695c', model: null, back: null, role: T('Habitant', 'Villager', 'Habitante', 'Moun vilaj la'), place: NOTES, sign: BIENV, ai: null, ex: [], title: T('Conversations à trois répliques', 'Three-turn conversations', 'Conversaciones de tres turnos', 'Konvèsasyon twa repons') };
DEF.formal.ex.push(
 [T('Excusez-moi, monsieur.', 'Excuse me, sir.', 'Disculpe, señor.', 'Eskize m, mesye.'), T('Oui, je vous écoute.', 'Yes, I’m listening.', 'Sí, le escucho.', 'Wi, m ap koute w.'), T('Il est midi.', 'It is noon.', 'Es mediodía.', 'Li midi.')],
 [T('Je vous remercie infiniment.', 'I thank you very much.', 'Le agradezco muchísimo.', 'Mwen remèsye w anpil anpil.'), T('Je vous en prie, c’est un plaisir.', 'You’re welcome, it’s a pleasure.', 'De nada, es un placer.', 'Pa dekwa, se yon plezi.'), T('Voilà votre ticket.', 'Here is your ticket.', 'Aquí tiene su boleto.', 'Men tikè ou.')],
 [T('Enchanté de faire votre connaissance.', 'Pleased to meet you.', 'Encantado de conocerle.', 'Mwen kontan fè konesans ou.'), T('Moi de même, enchanté.', 'Likewise, a pleasure.', 'Igualmente, encantado.', 'Menm jan an, mwen kontan.'), T('Bonjour, j’ai un rendez-vous.', 'Hello, I have an appointment.', 'Hola, tengo una cita.', 'Bonjou, mwen gen yon randevou.')]);
function DLG3(a) { var e1 = [a[0], a[1], a[2]], e2 = [a[3], a[4], a[5]], e3 = [a[6], a[7], a[8]]; e1.next = e2; e2.next = e3; DEF.dialogues2.ex.push(e1); }
DLG3([T('Bonjour, je voudrais un thé.', 'Hello, I’d like a tea.', 'Hola, quisiera un té.', 'Bonjou, mwen ta renmen yon te.'), T('Bonjour ! Chaud ou froid ?', 'Hello! Hot or cold?', '¡Hola! ¿Caliente o frío?', 'Bonjou ! Cho oswa frèt ?'), T('Il fait très chaud.', 'It’s very hot.', 'Hace mucho calor.', 'Li cho anpil.'),
 T('Chaud, s’il vous plaît.', 'Hot, please.', 'Caliente, por favor.', 'Cho, tanpri.'), T('Avec du sucre ?', 'With sugar?', '¿Con azúcar?', 'Ak sik ?'), T('Voilà votre ticket de bus.', 'Here is your bus ticket.', 'Aquí tiene su boleto de autobús.', 'Men tikè bis ou.'),
 T('Non merci, sans sucre.', 'No thanks, without sugar.', 'No gracias, sin azúcar.', 'Non mèsi, san sik.'), T('Très bien, voilà votre thé.', 'Very well, here’s your tea.', 'Muy bien, aquí tiene su té.', 'Trè byen, men te ou.'), T('Très bien, voilà votre café.', 'Very well, here’s your coffee.', 'Muy bien, aquí tiene su café.', 'Trè byen, men kafe ou.')]);
DLG3([T('Bonjour, vous avez des avocats ?', 'Hello, do you have avocados?', 'Hola, ¿tienen aguacates?', 'Bonjou, èske nou gen zaboka ?'), T('Oui, nous avons des avocats.', 'Yes, we have avocados.', 'Sí, tenemos aguacates.', 'Wi, nou gen zaboka.'), T('Non, nous fermons à cinq heures.', 'No, we close at five.', 'No, cerramos a las cinco.', 'Non, nou fèmen a senk è.'),
 T('Combien coûte un avocat ?', 'How much is an avocado?', '¿Cuánto cuesta un aguacate?', 'Konbyen yon zaboka koute ?'), T('Dix gourdes.', 'Ten gourdes.', 'Diez gourdes.', 'Dis goud.'), T('Dans dix minutes.', 'In ten minutes.', 'En diez minutos.', 'Nan dis minit.'),
 T('J’en prends trois.', 'I’ll take three.', 'Me llevo tres.', 'M ap pran twa.'), T('Très bien, voilà trois avocats.', 'Very well, here are three avocados.', 'Muy bien, aquí tiene tres aguacates.', 'Trè byen, men twa zaboka.'), T('Très bien, voilà trois mangues.', 'Very well, here are three mangoes.', 'Muy bien, aquí tiene tres mangos.', 'Trè byen, men twa mango.')]);
DLG3([T('Un ticket pour l’aéroport, s’il vous plaît.', 'A ticket to the airport, please.', 'Un boleto al aeropuerto, por favor.', 'Yon tikè pou ale nan ayewopò a, tanpri.'), T('Voilà un ticket pour l’aéroport.', 'Here’s a ticket to the airport.', 'Aquí tiene un boleto al aeropuerto.', 'Men yon tikè pou ale nan ayewopò a.'), T('Voilà un ticket pour la plage.', 'Here’s a ticket to the beach.', 'Aquí tiene un boleto a la playa.', 'Men yon tikè pou ale nan plaj la.'),
 T('À quelle heure part le bus ?', 'What time does the bus leave?', '¿A qué hora sale el autobús?', 'A ki lè bis la ap pati ?'), T('Il part à trois heures.', 'It leaves at three o’clock.', 'Sale a las tres.', 'Li pati a twa è.'), T('Il coûte cinquante gourdes.', 'It costs fifty gourdes.', 'Cuesta cincuenta gourdes.', 'Li koute senkant goud.'),
 T('Merci, bon après-midi !', 'Thanks, have a nice afternoon!', '¡Gracias, buena tarde!', 'Mèsi, bon apremidi !'), T('Merci, bon après-midi à vous !', 'Thank you, have a nice afternoon too!', 'Gracias, ¡buena tarde también!', 'Mèsi, bon apremidi pou ou tou !'), T('Je voudrais un café.', 'I’d like a coffee.', 'Quisiera un café.', 'Mwen ta renmen yon kafe.')]);
DLG3([T('Docteur, j’ai mal au ventre.', 'Doctor, my stomach hurts.', 'Doctor, me duele el estómago.', 'Doktè, vant mwen fè mal.'), T('Depuis quand avez-vous mal ?', 'Since when does it hurt?', '¿Desde cuándo le duele?', 'Depi kilè li fè ou mal ?'), T('Voici votre addition.', 'Here is your bill.', 'Aquí tiene su cuenta.', 'Men bòdwo ou.'),
 T('Depuis ce matin.', 'Since this morning.', 'Desde esta mañana.', 'Depi maten an.'), T('Vous avez de la fièvre ?', 'Do you have a fever?', '¿Tiene fiebre?', 'Èske ou gen lafyèv ?'), T('Vous avez un passeport ?', 'Do you have a passport?', '¿Tiene un pasaporte?', 'Èske ou gen yon paspò ?'),
 T('Non, je n’ai pas de fièvre.', 'No, I don’t have a fever.', 'No, no tengo fiebre.', 'Non, mwen pa gen lafyèv.'), T('Reposez-vous et buvez de l’eau.', 'Rest and drink some water.', 'Descanse y beba agua.', 'Repoze w epi bwè dlo.'), T('Prenez le bus numéro cinq.', 'Take bus number five.', 'Tome el autobús número cinco.', 'Pran bis nimewo senk la.')]);
DLG3([T('Bonjour, j’ai réservé une chambre.', 'Hello, I booked a room.', 'Hola, reservé una habitación.', 'Bonjou, mwen reziève yon chanm.'), T('Bienvenue ! Quel est votre nom ?', 'Welcome! What’s your name?', '¡Bienvenido! ¿Cuál es su nombre?', 'Byenvini ! Ki non ou ?'), T('Bienvenue ! Voici le menu.', 'Welcome! Here is the menu.', '¡Bienvenido! Aquí tiene el menú.', 'Byenvini ! Men meni an.'),
 T('Je m’appelle Marie Joseph.', 'My name is Marie Joseph.', 'Me llamo Marie Joseph.', 'Mwen rele Mari Jozèf.'), T('Voici votre clé, chambre trois.', 'Here’s your key, room three.', 'Aquí tiene su llave, habitación tres.', 'Men kle ou, chanm twa.'), T('Voici votre clé, chambre sept.', 'Here’s your key, room seven.', 'Aquí tiene su llave, habitación siete.', 'Men kle ou, chanm sèt.'),
 T('À quelle heure est le petit-déjeuner ?', 'What time is breakfast?', '¿A qué hora es el desayuno?', 'A ki lè se manje maten an ?'), T('Le petit-déjeuner est à sept heures.', 'Breakfast is at seven o’clock.', 'El desayuno es a las siete.', 'Manje maten an se a sèt è.'), T('Le petit-déjeuner est à midi.', 'Breakfast is at noon.', 'El desayuno es a mediodía.', 'Manje maten an se a midi.')]);
DLG3([T('Je voudrais retirer de l’argent.', 'I’d like to withdraw some money.', 'Quisiera retirar dinero.', 'Mwen ta renmen retire lajan.'), T('Votre carte, s’il vous plaît.', 'Your card, please.', 'Su tarjeta, por favor.', 'Kat ou, tanpri.'), T('Votre baguette, s’il vous plaît.', 'Your baguette, please.', 'Su baguette, por favor.', 'Bagèt ou, tanpri.'),
 T('Voilà ma carte.', 'Here is my card.', 'Aquí está mi tarjeta.', 'Men kat mwen.'), T('Quel montant voulez-vous ?', 'What amount would you like?', '¿Qué cantidad quiere?', 'Ki kantite ou vle ?'), T('Quelle heure est-il ?', 'What time is it?', '¿Qué hora es?', 'Ki lè li ye ?'),
 T('Cent gourdes, s’il vous plaît.', 'One hundred gourdes, please.', 'Cien gourdes, por favor.', 'San goud, tanpri.'), T('Voilà cent gourdes.', 'Here are one hundred gourdes.', 'Aquí tiene cien gourdes.', 'Men san goud.'), T('Voilà cinquante gourdes.', 'Here are fifty gourdes.', 'Aquí tiene cincuenta gourdes.', 'Men senkant goud.')]);
DLG3([T('Bonsoir, une table pour trois.', 'Good evening, a table for three.', 'Buenas noches, una mesa para tres.', 'Bonswa, yon tab pou twa moun.'), T('Bien sûr, suivez-moi.', 'Of course, follow me.', 'Claro, sígame.', 'Byen sèten, swiv mwen.'), T('Le restaurant ferme à dix heures.', 'The restaurant closes at ten.', 'El restaurante cierra a las diez.', 'Restoran an fèmen a dis è.'),
 T('Je voudrais du poisson grillé.', 'I’d like some grilled fish.', 'Quisiera pescado a la parrilla.', 'Mwen ta renmen pwason boukannen.'), T('Très bien, du poisson grillé.', 'Very well, some grilled fish.', 'Muy bien, pescado a la parrilla.', 'Trè byen, pwason boukannen.'), T('Très bien, du poulet frit.', 'Very well, some fried chicken.', 'Muy bien, pollo frito.', 'Trè byen, poul fri.'),
 T('Et de l’eau, s’il vous plaît.', 'And some water, please.', 'Y agua, por favor.', 'Ak dlo, tanpri.'), T('Tout de suite, de l’eau.', 'Right away, some water.', 'Enseguida, agua.', 'Touswit, dlo.'), T('Tout de suite, du café.', 'Right away, some coffee.', 'Enseguida, café.', 'Touswit, kafe.')]);
DLG3([T('Salut ! Tu es libre samedi ?', 'Hi! Are you free on Saturday?', '¡Hola! ¿Estás libre el sábado?', 'Alo ! Èske ou lib samdi ?'), T('Oui, je suis libre samedi.', 'Yes, I’m free on Saturday.', 'Sí, estoy libre el sábado.', 'Wi, mwen lib samdi.'), T('Oui, je suis libre dimanche.', 'Yes, I’m free on Sunday.', 'Sí, estoy libre el domingo.', 'Wi, mwen lib dimanch.'),
 T('On va à la plage ?', 'Shall we go to the beach?', '¿Vamos a la playa?', 'Èske nou ale nan plaj la ?'), T('Bonne idée, on va à la plage !', 'Good idea, let’s go to the beach!', '¡Buena idea, vamos a la playa!', 'Bon lide, an n ale nan plaj la !'), T('Bonne idée, on va au marché !', 'Good idea, let’s go to the market!', '¡Buena idea, vamos al mercado!', 'Bon lide, an n ale nan mache a !'),
 T('Rendez-vous à neuf heures.', 'Let’s meet at nine o’clock.', 'Nos vemos a las nueve.', 'N a wè a nèf è.'), T('D’accord, à neuf heures !', 'Okay, at nine o’clock!', '¡De acuerdo, a las nueve!', 'Dakò, a nèf è !'), T('D’accord, à dix heures !', 'Okay, at ten o’clock!', '¡De acuerdo, a las diez!', 'Dakò, a dis è !')]);
Object.assign(LEX, {
 past: LA([['🍽️', 'j’ai mangé|tu as mangé', 'I ate|you ate', 'comí|comiste', 'mwen te manje|ou te manje'], ['💼', 'j’ai travaillé|tu as travaillé', 'I worked|you worked', 'trabajé|trabajaste', 'mwen te travay|ou te travay'], ['🚶', 'j’ai marché|tu as marché', 'I walked|you walked', 'caminé|caminaste', 'mwen te mache|ou te mache'], ['📖', 'j’ai lu|tu as lu', 'I read|you read', 'leí|leíste', 'mwen te li|ou te li'],
  ['😴', 'j’ai dormi|tu as dormi', 'I slept|you slept', 'dormí|dormiste', 'mwen te dòmi|ou te dòmi'], ['🏊', 'j’ai nagé|tu as nagé', 'I swam|you swam', 'nadé|nadaste', 'mwen te naje|ou te naje'], ['🎤', 'j’ai chanté|tu as chanté', 'I sang|you sang', 'canté|cantaste', 'mwen te chante|ou te chante'], ['🍳', 'j’ai cuisiné|tu as cuisiné', 'I cooked|you cooked', 'cociné|cocinaste', 'mwen te kwit manje|ou te kwit manje']]),
 future: LA([['🍽️', 'je vais manger|tu vas manger', 'I’m going to eat|you’re going to eat', 'voy a comer|vas a comer', 'mwen pral manje|ou pral manje'], ['💼', 'je vais travailler|tu vas travailler', 'I’m going to work|you’re going to work', 'voy a trabajar|vas a trabajar', 'mwen pral travay|ou pral travay'], ['🚶', 'je vais marcher|tu vas marcher', 'I’m going to walk|you’re going to walk', 'voy a caminar|vas a caminar', 'mwen pral mache|ou pral mache'], ['📖', 'je vais lire|tu vas lire', 'I’m going to read|you’re going to read', 'voy a leer|vas a leer', 'mwen pral li|ou pral li'],
  ['😴', 'je vais dormir|tu vas dormir', 'I’m going to sleep|you’re going to sleep', 'voy a dormir|vas a dormir', 'mwen pral dòmi|ou pral dòmi'], ['🏊', 'je vais nager|tu vas nager', 'I’m going to swim|you’re going to swim', 'voy a nadar|vas a nadar', 'mwen pral naje|ou pral naje'], ['🎤', 'je vais chanter|tu vas chanter', 'I’m going to sing|you’re going to sing', 'voy a cantar|vas a cantar', 'mwen pral chante|ou pral chante'], ['🍳', 'je vais cuisiner|tu vas cuisiner', 'I’m going to cook|you’re going to cook', 'voy a cocinar|vas a cocinar', 'mwen pral kwit manje|ou pral kwit manje']]),
 inf: LW([['🍽️', 'manger', 'eat', 'comer', 'manje'], ['🥤', 'boire', 'drink', 'beber', 'bwè'], ['😴', 'dormir', 'sleep', 'dormir', 'dòmi'], ['🚪', 'sortir', 'go out', 'salir', 'soti'], ['🧳', 'partir', 'leave', 'irse', 'ale'], ['🤝', 'venir', 'come', 'venir', 'vini'], ['🛍️', 'acheter', 'buy', 'comprar', 'achte'], ['🆘', 'aider', 'help', 'ayudar', 'ede'], ['⏳', 'attendre', 'wait', 'esperar', 'tann'], ['🗣️', 'parler', 'talk', 'hablar', 'pale']], 'w'),
 polite: LW([['⏳', 'attendre', 'wait', 'esperar', 'tann'], ['🔁', 'répéter', 'repeat', 'repetir', 'repete'], ['🐢', 'parler plus lentement', 'speak more slowly', 'hablar más despacio', 'pale pi dousman'], ['✍️', 'écrire ici', 'write here', 'escribir aquí', 'ekri isit la'], ['🚪', 'ouvrir la porte', 'open the door', 'abrir la puerta', 'louvri pòt la'], ['🖼️', 'fermer la fenêtre', 'close the window', 'cerrar la ventana', 'fèmen fenèt la']], 'w'),
 months: LW([['📅', 'janvier', 'January', 'enero', 'janvye'], ['📅', 'février', 'February', 'febrero', 'fevriye'], ['📅', 'mars', 'March', 'marzo', 'mas'], ['📅', 'avril', 'April', 'abril', 'avril'], ['📅', 'mai', 'May', 'mayo', 'me'], ['📅', 'juin', 'June', 'junio', 'jen'],
  ['📅', 'juillet', 'July', 'julio', 'jiyè'], ['📅', 'août', 'August', 'agosto', 'out'], ['📅', 'septembre', 'September', 'septiembre', 'septanm'], ['📅', 'octobre', 'October', 'octubre', 'oktòb'], ['📅', 'novembre', 'November', 'noviembre', 'novanm'], ['📅', 'décembre', 'December', 'diciembre', 'desanm']], 'w'),
 seasons: LW([['🌧️', 'la saison des pluies', 'the rainy season', 'la temporada de lluvias', 'sezon lapli'], ['☀️', 'la saison sèche', 'the dry season', 'la temporada seca', 'sezon sèk'], ['🌀', 'la saison des ouragans', 'the hurricane season', 'la temporada de huracanes', 'sezon siklòn'], ['🏖️', 'les vacances', 'the holidays', 'las vacaciones', 'vakans yo'], ['🌅', 'le matin', 'the morning', 'la mañana', 'maten an'], ['🌙', 'la nuit', 'the night', 'la noche', 'nwit la']], 'w')
});
Object.assign(PAT, {
 pastS: P('a', 'd', T('Hier, {x}.', 'Yesterday, {x}.', 'Ayer, {x}.', 'Yè, {x}.'), T('Ah, hier, {x} ?', 'Oh, yesterday {x}?', 'Ah, ¿ayer {x}?', 'Ah, yè {x} ?')),
 pastQ: P('d', 'a', T('Hier, {x} ?', 'Yesterday, {x}?', '¿Ayer {x}?', 'Yè, {x} ?'), T('Oui, hier, {x}.', 'Yes, yesterday {x}.', 'Sí, ayer {x}.', 'Wi, yè {x}.')),
 futS: P('a', 'd', T('Demain, {x}.', 'Tomorrow, {x}.', 'Mañana, {x}.', 'Demen, {x}.'), T('Ah, demain, {x} ?', 'Oh, tomorrow {x}?', 'Ah, ¿mañana {x}?', 'Ah, demen {x} ?')),
 futQ: P('d', 'a', T('Demain, {x} ?', 'Tomorrow, {x}?', '¿Mañana {x}?', 'Demen, {x} ?'), T('Oui, demain, {x}.', 'Yes, tomorrow {x}.', 'Sí, mañana {x}.', 'Wi, demen {x}.')),
 wantv: P('w', 'w', T('Tu veux {x} ?', 'Do you want to {x}?', '¿Quieres {x}?', 'Èske ou vle {x} ?'), T('Oui, je veux {x}.', 'Yes, I want to {x}.', 'Sí, quiero {x}.', 'Wi, mwen vle {x}.')),
 canv: P('w', 'w', T('Tu peux {x} ?', 'Can you {x}?', '¿Puedes {x}?', 'Èske ou ka {x} ?'), T('Oui, je peux {x}.', 'Yes, I can {x}.', 'Sí, puedo {x}.', 'Wi, mwen ka {x}.')),
 couldv: P('w', 'w', T('Pourriez-vous {x}, s’il vous plaît ?', 'Could you {x}, please?', '¿Podría {x}, por favor?', 'Èske ou ta ka {x}, tanpri ?'), T('Bien sûr, je vais {x}.', 'Of course, I’ll {x}.', 'Claro, voy a {x}.', 'Byen sèten, m ap {x}.')),
 birth: P('w', 'w', T('Mon anniversaire, c’est en {x}.', 'My birthday is in {x}.', 'Mi cumpleaños es en {x}.', 'Anivèsè mwen se nan mwa {x}.'), T('Ah, ton anniversaire est en {x} !', 'Oh, your birthday is in {x}!', 'Ah, ¡tu cumpleaños es en {x}!', 'A, anivèsè ou se nan mwa {x} !')),
 trip: P('w', 'w', T('Je voyage en {x}.', 'I’m traveling in {x}.', 'Viajo en {x}.', 'M ap vwayaje nan mwa {x}.'), T('Bon voyage en {x} !', 'Have a nice trip in {x}!', '¡Buen viaje en {x}!', 'Bon vwayaj nan mwa {x} !')),
 sooner: P('w', 'w', T('Bientôt, c’est {x}.', 'Soon it will be {x}.', 'Pronto llega {x}.', 'Talè konsa se {x}.'), T('Oui, bientôt, {x} !', 'Yes, soon, {x}!', 'Sí, ¡pronto, {x}!', 'Wi, talè konsa, {x} !'))
});
expand('past', PAT.pastS, LEX.past, range(0, 8)); expand('past', PAT.pastQ, LEX.past, range(0, 8));
expand('future', PAT.futS, LEX.future, range(0, 8)); expand('future', PAT.futQ, LEX.future, range(0, 8));
expand('verbs2', PAT.wantv, LEX.inf, range(0, 10)); expand('verbs2', PAT.canv, LEX.inf, range(0, 6));
expand('formal', PAT.couldv, LEX.polite, range(0, 6));
expand('months', PAT.birth, LEX.months, range(0, 12)); expand('months', PAT.trip, LEX.months, range(0, 6));
expand('seasons', PAT.likes, LEX.seasons, range(0, 6)); expand('seasons', PAT.sooner, LEX.seasons, range(0, 6));


var ORDER = ['welcome', 'numbers', 'days', 'colors', 'family', 'feelings', 'numbers2', 'market', 'prices', 'bakery', 'cafe', 'restaurant', 'clothes', 'home', 'weather', 'seasons', 'months', 'animals', 'festivals', 'bus', 'directions', 'time', 'school', 'office', 'jobs', 'formal', 'verbs', 'verbs2', 'past', 'future', 'leisure', 'body', 'emergency', 'bank', 'work', 'hotel', 'phone', 'dialogues', 'dialogues2'];
var ZONES = [{ k: 'zone1', ids: ['welcome', 'numbers', 'days', 'colors', 'family', 'feelings', 'numbers2'] }, { k: 'zone2', ids: ['market', 'prices', 'bakery', 'cafe', 'restaurant', 'clothes', 'home', 'weather', 'seasons', 'months', 'animals', 'festivals'] }, { k: 'zone3', ids: ['bus', 'directions', 'time', 'school', 'office', 'jobs', 'formal', 'verbs', 'verbs2', 'past', 'future', 'leisure', 'body', 'emergency', 'bank', 'work', 'hotel', 'phone'] }, { k: 'zone4', ids: ['dialogues', 'dialogues2'] }];
ORDER.forEach(function (id) { DEF[id].ex.forEach(function (e, i) { e.id = id + ':' + i; }); });

var UI = {
 fr: { title: 'Le village', sub: 'Chaque personnage t’apprend de nouvelles phrases', client: 'Client', locked: 'Termine d’abord :', go: 'Jouer', good: 'Bien joué !', fast: 'Rapide !', miss: 'La bonne réponse :', map: 'Carte', next: 'Unité suivante', replay: 'Encore une séance', chat: 'Parler librement avec l’IA', menud: 'Apprends pas à pas, en parlant' },
 en: { title: 'The village', sub: 'Each character teaches you new phrases', client: 'Customer', locked: 'Finish first:', go: 'Play', good: 'Well done!', fast: 'Fast!', miss: 'The right answer:', map: 'Map', next: 'Next unit', replay: 'Another session', chat: 'Chat freely with the AI', menud: 'Learn step by step, by speaking' },
 es: { title: 'El pueblo', sub: 'Cada personaje te enseña frases nuevas', client: 'Cliente', locked: 'Termina primero:', go: 'Jugar', good: '¡Bien hecho!', fast: '¡Rápido!', miss: 'La respuesta correcta:', map: 'Mapa', next: 'Siguiente unidad', replay: 'Otra sesión', chat: 'Hablar libremente con la IA', menud: 'Aprende paso a paso, hablando' },
 ht: { title: 'Vilaj la', sub: 'Chak pèsonaj moutre w nouvo fraz', client: 'Kliyan', locked: 'Fini anvan :', go: 'Jwe', good: 'Bravo !', fast: 'Rapid !', miss: 'Bon repons lan :', map: 'Kat', next: 'Pwochen inite', replay: 'Yon lòt sesyon', chat: 'Pale lib ak IA a', menud: 'Aprann pa etap, ap pale' }
};
var X = {
 zone: T('Zone', 'Zone', 'Zona', 'Zòn'), zone1: T('Premiers pas', 'First steps', 'Primeros pasos', 'Premye pa'), zone2: T('Le village', 'The village', 'El pueblo', 'Vilaj la'), zone3: T('La ville', 'The town', 'La ciudad', 'Vil la'), zone4: T('Conversations', 'Conversations', 'Conversaciones', 'Konvèsasyon'),
 level: T('Niveau', 'Level', 'Nivel', 'Nivo'), lvl0: T('Découverte', 'Discovery', 'Descubrimiento', 'Dekouvèt'), lvl1: T('Débutant', 'Beginner', 'Principiante', 'Kòmansan'), lvl2: T('Élémentaire', 'Elementary', 'Elemental', 'Eleman'),
 m1: T('Choisis la bonne réponse', 'Choose the right answer', 'Elige la respuesta correcta', 'Chwazi bon repons lan'),
 m3: T('Construis ta réponse avec les mots', 'Build your answer with the words', 'Construye tu respuesta con las palabras', 'Konstwi repons ou ak mo yo'),
 m4: T('Réponds avec tes propres mots', 'Answer in your own words', 'Responde con tus propias palabras', 'Reponn ak pwòp mo ou yo'),
 ok: T('Valider', 'Check', 'Comprobar', 'Verifye'), clr: T('Effacer', 'Clear', 'Borrar', 'Efase'), hint: T('Indice', 'Hint', 'Pista', 'Endis'),
 ph: T('Écris ta réponse…', 'Write your answer…', 'Escribe tu respuesta…', 'Ekri repons ou…'), mic: T('Parler', 'Speak', 'Hablar', 'Pale'),
 perfect: T('Parfait !', 'Perfect!', '¡Perfecto!', 'Pafè !'), good: T('Bien ! On peut aussi dire :', 'Good! You can also say:', '¡Bien! También se puede decir:', 'Byen ! Ou ka di tou :'),
 word: T('Le bon mot ! Phrase complète :', 'The right word! Full sentence:', '¡La palabra correcta! Frase completa:', 'Bon mo a ! Fraz konplè :'), close: T('Presque. Modèle :', 'Almost. Model:', 'Casi. Modelo:', 'Prèske. Modèl :'), order: T('Bons mots, mauvais ordre. Modèle :', 'Right words, wrong order. Model:', 'Palabras correctas, orden incorrecto. Modelo:', 'Bon mo, move lòd. Modèl :'),
 trap: T('Attention au piège. Modèle :', 'Careful, a trap. Model:', 'Cuidado, es una trampa. Modelo:', 'Atansyon, se yon pèlen. Modèl :'),
 nameq: T('Pour répondre, écris d’abord ton prénom :', 'To answer, first write your name:', 'Para responder, escribe primero tu nombre:', 'Pou reponn, ekri non ou anvan :'), nameph: T('Ton prénom…', 'Your name…', 'Tu nombre…', 'Non ou…'),
 sessnew: T('Nouveautés', 'New phrases', 'Novedades', 'Nouvote'), sessdue: T('Révision', 'Review', 'Repaso', 'Revizyon'), sessmix: T('Révision + nouveautés', 'Review + new', 'Repaso + novedades', 'Revizyon + nouvote'), sessfree: T('Entraînement libre', 'Free practice', 'Práctica libre', 'Pratik lib'),
 freehint: T('Ta mémoire doit se reposer : reviens demain pour vraiment progresser.', 'Your memory needs rest: come back tomorrow to really progress.', 'Tu memoria necesita descansar: vuelve mañana para avanzar de verdad.', 'Memwa ou bezwen repoze : tounen demen pou vrèman pwogrese.'),
 due: T('à revoir', 'to review', 'por repasar', 'pou revize'), newn: T('nouveautés', 'new', 'novedades', 'nouvote'), today: T('Séance du jour', 'Today’s session', 'Sesión de hoy', 'Sesyon jodi a'), cont: T('Continuer', 'Continue', 'Continuar', 'Kontinye'),
 allgood: T('Tout est à jour. Reviens demain !', 'All caught up. Come back tomorrow!', 'Todo al día. ¡Vuelve mañana!', 'Tout ajou. Tounen demen !'), mastered: T('phrases maîtrisées', 'phrases mastered', 'frases dominadas', 'fraz metrize'),
 nextrev: T('Prochaine révision', 'Next review', 'Próximo repaso', 'Pwochen revizyon'), tomorrow: T('demain', 'tomorrow', 'mañana', 'demen'), inh: T('dans quelques heures', 'in a few hours', 'en unas horas', 'nan kèk èdtan'),
 ind: T('dans quelques jours', 'in a few days', 'en unos días', 'nan kèk jou'), soon: T('dans quelques minutes', 'in a few minutes', 'en unos minutos', 'nan kèk minit'),
 think: T('Formule la réponse dans ta tête…', 'Say the answer in your head…', 'Formula la respuesta en tu mente…', 'Fòmile repons lan nan tèt ou…'), skip: T('Passer', 'Skip', 'Saltar', 'Sote'),
 retry: T('Bien rattrapé ! Modèle :', 'Nicely recovered! Model:', '¡Bien recuperado! Modelo:', 'Byen rapouse ! Modèl :'), tryagain: T('Pas tout à fait… essaie encore (une chance).', 'Not quite… try again (one chance).', 'No del todo… inténtalo otra vez (una oportunidad).', 'Pa egzakteman… eseye ankò (yon chans).'),
 trapbadge: T('Piège fréquent', 'Common trap', 'Trampa frecuente', 'Pèlen komen'), levelup: T('Niveau +1 : tu vas vite !', 'Level +1: you’re quick!', 'Nivel +1: ¡vas rápido!', 'Nivo +1 : ou rapid !'),
 sas: T('Sas de décompression', 'Decompression break', 'Pausa de descompresión', 'Poz dekonpresyon'),
 sas_slow: T('Tes réponses ralentissent : ton cerveau a besoin d’air.', 'Your answers are slowing down: your brain needs some air.', 'Tus respuestas se ralentizan: tu cerebro necesita aire.', 'Repons ou yo ralanti : sèvo ou bezwen lè.'),
 sas_err: T('Plusieurs erreurs d’affilée : on souffle un peu.', 'Several mistakes in a row: let’s breathe a little.', 'Varios errores seguidos: respiremos un poco.', 'Plizyè fot youn dèyè lòt : an n respire yon ti kras.'),
 sas_time: T('Plus de 12 minutes d’effort : bravo, on respire.', 'Over 12 minutes of effort: well done, let’s breathe.', 'Más de 12 minutos de esfuerzo: bravo, respiremos.', 'Plis pase 12 minit efò : bravo, an n respire.'),
 pause5: T('Pause de 5 minutes', '5-minute break', 'Pausa de 5 minutos', 'Poz 5 minit'), light: T('Continuer en mode léger', 'Continue in light mode', 'Continuar en modo ligero', 'Kontinye an mòd lejè'),
 onbreak: T('Tu es en pause : reviens dans quelques minutes.', 'You’re on a break: come back in a few minutes.', 'Estás en pausa: vuelve en unos minutos.', 'Ou nan poz : tounen nan kèk minit.'),
 openwait: T('Marie attend encore ta réponse…', 'Marie is still waiting for your answer…', 'Marie sigue esperando tu respuesta…', 'Mari ap tann repons ou toujou…'), openmore: T('Elle revient avec :', 'She’s coming back with:', 'Vuelve con:', 'Li ap tounen ak :'), openback: T('Marie est revenue !', 'Marie is back!', '¡Marie ha vuelto!', 'Mari tounen !'),
 intentq: T('Quand reviens-tu ? Si… alors 2 minutes de village.', 'When will you come back? If… then 2 minutes of village.', '¿Cuándo vuelves? Si… entonces 2 minutos de pueblo.', 'Kilè w ap tounen ? Si… alò 2 minit vilaj.'),
 cue0: T('Après mon café du matin', 'After my morning coffee', 'Después de mi café de la mañana', 'Apre kafe maten mwen'), cue1: T('À midi', 'At noon', 'Al mediodía', 'A midi'), cue2: T('Avant de dormir', 'Before bed', 'Antes de dormir', 'Anvan m dòmi'),
 intentset: T('C’est noté :', 'Noted:', 'Anotado:', 'Nòte :'), addcal: T('Ajouter à mon calendrier', 'Add to my calendar', 'Añadir a mi calendario', 'Ajoute nan kalandriye m'), intenttime: T('C’est l’heure :', 'It’s time:', 'Es la hora:', 'Se lè a :'),
 done: T('Séance terminée', 'Session complete', 'Sesión completada', 'Sesyon fini'), again: T('Réviser encore', 'Review again', 'Repasar otra vez', 'Revize ankò'), review: T('Révision', 'Review', 'Repaso', 'Revizyon'), stars: T('étoiles', 'stars', 'estrellas', 'zetwal')
};
function x(k) { return X[k][nl()]; }
function fill(str) { return String(str).replace(/\{name\}/g, (window.S && S.playerName) || 'Marc'); }

/* ───────── Évaluation des réponses libres (sans IA : accents, petites fautes, reformulations simples, mot-clé obligatoire) ───────── */
function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘`´]/g, "'").replace(/[^a-z0-9'\s]/g, ' ').replace(/'/g, ' ').replace(/\s+/g, ' ').trim(); }
function lev(a, b) { var m = a.length, n = b.length, d = [], i, j; for (i = 0; i <= m; i++) d[i] = [i]; for (j = 0; j <= n; j++) d[0][j] = j; for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n]; }
function tokMatch(a, b) { if (a === b) return true; if (Math.min(a.length, b.length) < 4) return false; var m = Math.max(a.length, b.length), d = lev(a, b); return m <= 5 ? d <= 1 : 1 - d / m >= .78; }
var FILL = 'mwen merci thanks gracias mesi bien sur tres alors aussi vous votre vos nous pour cela fait voici course sure very well here your you the this that for are have claro muy aqui tiene usted sus para estoy byen seten anpil tre pou nou'.split(' ');
var ART = 'te pral i going vais vas voy je yo tu as ai j you re tienes tengo ou m ma mon mes my mi mis mwen le la les l un une des du de d the a an some el los las unos unas un una yon kek ti yo lan nan au aux al to pou en'.split(' ');
function content(toks) { var c = toks.filter(function (t) { return (t.length >= 4 || /\d/.test(t)) && FILL.indexOf(t) < 0; }); return c.length ? c : toks.filter(function (t) { return t.length >= 2; }); }
function cands(ex, L) { return [fill(ex[1][L])].concat(((ex[3] && ex[3][L]) || []).map(fill)); }
function judge(input, ex, L) {
  var okS = fill(ex[1][L]), inN = norm(input);
  if (!inN) return { r: 'wrong', credit: 0, model: okS };
  var cs = cands(ex, L), i;
  for (i = 0; i < cs.length; i++) if (norm(cs[i]) === inN) return { r: 'perfect', credit: 1, model: okS };
  var inTok = inN.split(' '), okTok = norm(okS).split(' ');
  var neg = norm(fill(ex[2][L])).split(' ').filter(function (t) { return t.length >= 4 && !okTok.some(function (o) { return tokMatch(o, t); }); });
  if (neg.some(function (n) { return inTok.some(function (t) { return tokMatch(t, n); }); })) return { r: 'trap', credit: 0, model: okS };
  /* mots qui distinguent la bonne réponse de la mauvaise (ex. « twa » / « sèt », « neuf » / « dix ») */
  var badTok = norm(fill(ex[2][L])).split(' '), has = function (list, w) { return list.some(function (t) { return t === w || tokMatch(t, w); }); };
  var dOk = okTok.filter(function (t) { return t.length >= 2 && !has(badTok, t); }), dBad = badTok.filter(function (t) { return t.length >= 2 && !has(okTok, t); });
  if (dBad.some(function (b) { return has(inTok, b); }) && !dOk.some(function (o) { return has(inTok, o); })) return { r: 'trap', credit: 0, model: okS };
  if (ex.req && ex.req[L]) {  /* le mot de l’unité doit apparaître (même court : « dix », « kat ») */
    var rq = norm(ex.req[L]).split(' ').filter(function (t) { return ART.indexOf(t) < 0; });
    if (rq.length && !rq.every(function (r) { return inTok.some(function (t) { return tokMatch(t, r); }); })) return { r: 'wrong', credit: 0, model: okS };
  }
  var best = 0, me = norm((window.S && S.playerName) || 'Marc'), reqOk = !!(ex.req && ex.req[L]);
  cs.forEach(function (c) {
    var ct = content(norm(c).split(' ').filter(function (t) { return t !== me; })); if (!ct.length) return;
    var hit = ct.filter(function (k) { return inTok.some(function (t) { return tokMatch(t, k); }); }).length; best = Math.max(best, hit / ct.length);
  });
  if (best >= .66) return { r: 'good', credit: 1, model: okS };
  if (reqOk) return { r: 'word', credit: .75, model: okS };   /* le mot de l’unité est juste, la phrase est incomplète */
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

/* ───────── Mémorisation espacée : chaque phrase a une « boîte » (0 à 6) et une date de retour ───────── */
/* S.srs['market:3'] = { b: boîte, d: date de retour (ms), n: nombre de passages } ; S.dayNew = { k: jour, n: nouvelles phrases vues } ; S.pace = nouveautés par jour */
var DAY = 864e5, INT = [0, 6e5, DAY, 3 * DAY, 7 * DAY, 16 * DAY, 35 * DAY];
function srsAll() { if (!window.S) return {}; return S.srs || (S.srs = {}); }
function srsGet(uid, i) { return srsAll()[uid + ':' + i] || null; }
function todayKey() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function pace() { return (window.S && S.pace) || 12; }
function newLeft() { var d = window.S && S.dayNew; return (!d || d.k !== todayKey()) ? pace() : Math.max(0, pace() - d.n); }
function srsUpdate(uid, i, cr) {
  var all = srsAll(), id = uid + ':' + i, r = all[id], now = Date.now();
  if (!r) { r = all[id] = { b: 0, d: 0, n: 0 }; var k = todayKey(); if (!S.dayNew || S.dayNew.k !== k) S.dayNew = { k: k, n: 0 }; S.dayNew.n++; }
  if (cr < .5) r.e = (r.e || 0) + 1;
  if (cr >= .75) { r.b = Math.min(6, r.b + 1); r.d = now + INT[r.b]; }
  else if (cr >= .25) { r.d = now + Math.max(3e5, INT[r.b] / 2); }
  else { r.b = Math.max(0, r.b - 2); r.d = now + 3e5; }
  r.n++; return r;
}
function frequent(uid, i) { var r = srsGet(uid, i); return !!(r && r.e >= 2 && r.b < 4); }
function modeFor(uid, i) { var r = srsGet(uid, i); return !r || r.b <= 0 ? 0 : r.b === 1 ? 1 : r.b <= 3 ? 2 : 3; }
function stats(uid) {
  var ex = DEF[uid].ex, n = ex.length, now = Date.now(), s = { n: n, seen: 0, b2: 0, b3: 0, b4: 0, b5: 0, due: 0, unseen: 0 };
  ex.forEach(function (e, i) { var r = srsGet(uid, i); if (!r) { s.unseen++; return; } s.seen++; if (r.b >= 2) s.b2++; if (r.b >= 3) s.b3++; if (r.b >= 4) s.b4++; if (r.b >= 5) s.b5++; if (r.d <= now) s.due++; });
  return s;
}
function stars(uid) { var s = stats(uid), p = function (v) { return v / s.n >= .7; }; return p(s.b5) ? 3 : p(s.b4) ? 2 : p(s.b3) ? 1 : 0; }
function nextId(id) { var i = ORDER.indexOf(id); return i >= 0 && i < ORDER.length - 1 ? ORDER[i + 1] : null; }
function unlocked(id) { var i = ORDER.indexOf(id); if (i <= 0) return true; var s = stats(ORDER[i - 1]); return s.b2 / s.n >= .7; }  /* 2 réussites espacées d’au moins 10 minutes */
function shuffle(a) { return a.slice().sort(function () { return Math.random() - .5; }); }
/* Séance : 6 clients max. Priorité aux phrases à revoir, puis aux nouveautés (dans la limite du jour), sinon entraînement libre */
function session(uid, dueOnly) {
  var ex = DEF[uid].ex, now = Date.now(), due = [], unseen = [], seen = [];
  ex.forEach(function (e, i) { var r = srsGet(uid, i); if (!r) unseen.push(i); else { seen.push(i); if (r.d <= now) due.push(i); } });
  due.sort(function (a, b) { var ra = srsGet(uid, a), rb = srsGet(uid, b); return ra.b - rb.b || ra.d - rb.d; });
  var open = null;
  if (window.S && S.open && S.open.u === uid && ex[S.open.i] && !dueOnly) { open = S.open.i; S.open = null; due = due.filter(function (i) { return i !== open; }); unseen = unseen.filter(function (i) { return i !== open; }); }
  var items = due.slice(0, open != null ? 5 : 6).map(function (i) { return { i: i, mode: modeFor(uid, i), prac: false }; }), nDue = items.length, nNew = 0, left = newLeft();
  if (open != null) { items.unshift({ i: open, mode: modeFor(uid, open), prac: false, open: true }); nDue++; }
  if (!dueOnly) { while (items.length < 6 && unseen.length && left > 0) { var u = unseen.shift(); items.push({ i: u, mode: 0, prac: false }); left--; nNew++; } }
  if (dueOnly && !items.length) return null;
  if (!items.length && !seen.length && unseen.length) { unseen.slice(0, 3).forEach(function (u) { items.push({ i: u, mode: 0, prac: false }); nNew++; }); }
  var free = false;
  if (items.length < 3 && !dueOnly) {
    var taken = items.map(function (t) { return t.i; }), pool = shuffle(seen.filter(function (i) { return taken.indexOf(i) < 0; }));
    while (items.length < 6 && pool.length) { var p = pool.shift(); items.push({ i: p, mode: modeFor(uid, p), prac: true }); free = true; }
  }
  if (!items.length) return null;
  var kind = free && !nDue && !nNew ? 'free' : (nDue && nNew) ? 'mix' : nNew ? 'new' : 'due';
  var sh = shuffle(items.filter(function (t) { return !t.open; })), op = items.filter(function (t) { return t.open; });
  return { uid: uid, items: op.concat(sh), kind: kind };
}
function totals() {
  var t = { due: 0, mastered: 0, seen: 0, total: 0, left: 0 }, avail = 0;
  ORDER.forEach(function (id) { var s = stats(id); t.total += s.n; t.seen += s.seen; t.mastered += s.b3; if (unlocked(id)) { t.due += s.due; avail += s.unseen; } });
  t.left = Math.min(newLeft(), avail);
  return t;
}
function levelKey() { var m = totals().mastered; return m < 12 ? 'lvl0' : m < 50 ? 'lvl1' : 'lvl2'; }
/* Quelle unité proposer en priorité ? */
function suggest() {
  var i, id, s;
  for (i = 0; i < ORDER.length; i++) { id = ORDER[i]; if (unlocked(id) && stats(id).due > 0) return { id: id, kind: 'due' }; }
  if (newLeft() > 0) for (i = 0; i < ORDER.length; i++) { id = ORDER[i]; if (unlocked(id) && stats(id).unseen > 0) return { id: id, kind: 'new' }; }
  return null;
}
function reviewSession() {
  var best = null, bn = 0; ORDER.forEach(function (id) { if (!unlocked(id)) return; var d = stats(id).due; if (d > bn) { bn = d; best = id; } });
  return best ? session(best, true) : null;
}
function nextDue() { var m = Infinity, now = Date.now(); var all = srsAll(); for (var k in all) if (all[k].d > now && all[k].d < m) m = all[k].d; return m === Infinity ? null : m - now; }
function dueLabel(ms) { if (ms == null) return ''; return ms < 36e5 ? x('soon') : ms < 20 * 36e5 ? x('inh') : ms < 36 * 36e5 ? x('tomorrow') : x('ind'); }
function dueItems() { var out = [], now = Date.now(), all = srsAll(); for (var k in all) { if (all[k].d <= now) { var p = k.split(':'); if (DEF[p[0]] && unlocked(p[0]) && DEF[p[0]].ex[+p[1]]) out.push({ r: p[0], i: +p[1], b: all[k].b }); } } return out.sort(function (a, b) { return a.b - b.b; }); }

/* ───────── Village vivant : ce que disent les habitants (accueil, absence, appel par le prénom, bavardage) ───────── */
var AMB = {
 newc: [T('Bienvenue au village, {name} !', 'Welcome to the village, {name}!', '¡Te damos la bienvenida al pueblo, {name}!', 'Byenvini nan vilaj la, {name} !'), T('Tiens, quelqu’un de nouveau !', 'Look, someone new!', '¡Mira, alguien nuevo!', 'Gade, yon nouvo moun !'), T('Bonjour {name} ! Ça va ?', 'Hi {name}! How are you?', '¡Hola {name}! ¿Cómo estás?', 'Bonjou {name} ! Kijan ou ye ?')],
 away1: [T('Ça fait longtemps qu’on ne t’a pas vu par ici, {name} !', 'It’s been a while since we saw you around here, {name}!', 'Hace tiempo que no te veíamos por aquí, {name}.', 'Sa fè lontan nou pa wè w isit la, {name} !'), T('Tu nous as manqué !', 'We missed you!', '¡Te echamos de menos!', 'Ou te manke nou !')],
 away2: [T('Des semaines sans te voir ! Content de te retrouver, {name} !', 'Weeks without seeing you! Great to have you back, {name}!', '¡Semanas sin verte! Qué alegría tenerte de vuelta, {name}.', 'Plizyè semèn san wè w ! Kontan retrouve w, {name} !'), T('Le village t’attendait !', 'The village was waiting for you!', '¡El pueblo te esperaba!', 'Vilaj la t ap tann ou !')],
 call: [T('Salut {name} !', 'Hi {name}!', '¡Hola, {name}!', 'Alo {name} !'), T('Ça va, {name} ?', 'How’s it going, {name}?', '¿Qué tal, {name}?', 'Kijan ou ye, {name} ?'), T('Bonne séance, {name} !', 'Have a good session, {name}!', '¡Buena sesión, {name}!', 'Bon sesyon, {name} !')]
};
function nm() { return (window.S && S.playerName) || ''; }
function withName(str) { var n = nm(); return n ? str.replace(/\{name\}/g, n) : str.replace(/,? \{name\}/g, '').replace(/\{name\} ?/g, ''); }
function ambLine(kind, idx) { var pool = AMB[kind], e = pool[idx != null ? idx : Math.floor(Math.random() * pool.length)]; return { t: withName(e[tl()]), n: withName(e[nl()]) }; }
/* Bavardage : le plus souvent une phrase que tu as déjà vue (écoute passive), sinon une salutation */
function chatLine() {
  var keys = Object.keys(srsAll()), L = tl();
  if (keys.length && Math.random() < .85) { var k = keys[Math.floor(Math.random() * keys.length)].split(':'), ex = DEF[k[0]] && DEF[k[0]].ex[+k[1]]; if (ex) return { t: fill(ex[0][L]), n: fill(ex[0][nl()]) }; }
  var w = DEF.welcome.ex, e = w[Math.floor(Math.random() * w.length)]; return { t: fill(e[0][L]), n: fill(e[0][nl()]) };
}

window.LV_ROLES = { ambLine: ambLine, chatLine: chatLine, DEF: DEF, ORDER: ORDER, ZONES: ZONES, G: G, UI: UI, X: X, x: x, fill: fill, tl: tl, nl: nl, judge: judge, judgeStrict: judgeStrict, maskHint: maskHint, norm: norm,
  srsGet: srsGet, srsUpdate: srsUpdate, frequent: frequent, modeFor: modeFor, stats: stats, stars: stars, unlocked: unlocked, session: session, reviewSession: reviewSession, suggest: suggest, totals: totals,
  levelKey: levelKey, nextId: nextId, nextDue: nextDue, dueLabel: dueLabel, dueItems: dueItems, newLeft: newLeft, shuffle: shuffle, INT: INT };
})();
