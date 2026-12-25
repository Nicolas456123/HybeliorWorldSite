'use strict';
/* Textes et données de la forêt de Warenthor et des cinq lieux sombres, acceptés par l'auteur
 * le 23/12/2026 (voir foret-lieux-sombres-2312.js). */

const n = (usage, pluriel) => ({ usage, pluriel });
const espece = (regne, regne_dit) => (cle, nom, summary, points, data) => ({
  cle, name: nom[0], summary, body: points.map((x) => `- ${x}`).join('\n'), regne_dit, data: { regne, nom: n(nom[1], nom[2]), ...data },
});
const plante = espece('plante', 'y pousse');
const bete = espece('animal', 'y vit');
const milieu = (cle, name, summary, sections, qui, data, liens, especes, chaine) => ({
  cle, name, summary, data, liens, especes, chaine,
  body: [...sections, ['Qui vit de qui', qui.map((x) => `- ${x}`).join('\n')]].map(([t, x]) => `## ${t}\n\n${x}`).join('\n\n'),
});

const MILIEUX = [
  milieu('milieu-foret-qui-grandit', 'La forêt qui grandit',
    "Forêt de Warenthor prise tout entière : des bois ordinaires d'Ackerna au cœur de l'île, les mêmes arbres montent peu à peu jusqu'à cent quatre-vingts mètres, et les gens vivent selon la hauteur.",
    [['Ce qui commande ici', "L'âge des arbres. La forêt a commencé au milieu de l'île. Chaque graine tombée à l'ombre des anciens a dû monter plus haut qu'eux pour trouver le jour. Plus on s'éloigne du cœur, plus les arbres sont jeunes. Chaque siècle, la forêt gagne un peu de chaussée vers Ackerna."],
      ['De la lisière au cœur', "- **Les bois d'Ackerna** : moins de trente mètres, rien d'extraordinaire.\n- **La chaussée de la Trace Verte** : trente-cinq à soixante mètres, les plus jeunes, enracinés entre les blocs.\n- **Les rives de l'île** : soixante à quatre-vingt-dix mètres.\n- **La montée** : quatre-vingt-dix à cent cinquante mètres.\n- **Le cœur** : cent quatre-vingts mètres, et les plus grands passent les deux cents ; les premières branches sont à soixante-quinze mètres du sol, et le pied, contreforts compris, fait vingt-quatre mètres de large.\n\nChaque arbre s'écarte un peu de la taille du lieu, et un sur trois est un cadet. À mi-chemin, les jeunes géants remplacent la forêt ordinaire, qui repasse ensuite dessous. Au cœur, le sous-bois s'ouvre sur de la mousse et de hautes fougères : il y fait plus clair qu'à la lisière.\n\nLa couleur dit l'âge : le vert des jeunes, puis le turquoise, puis le bleu et le violet. L'écorce rougit, les lichens passent du gris au doré, puis au rose. Tout en haut, les aiguilles de l'année restent vertes."],
      ['Vivre selon la hauteur', "- **Les couronnes**, cent trente à cent soixante mètres : Canavel et l'Étage-d'Au-Dessus. L'eau vient de la pluie et du brouillard que peignent les lichens. Les planchers sont souples, parce que tout bouge avec le vent.\n- **Le milieu**, quarante à soixante mètres : les Quatre-Arbres. La ville est tendue entre les troncs, jamais clouée dessus. Chaque printemps, on desserre les liens d'une main, car l'arbre a grossi.\n- **Les pilotis**, cinq à dix mètres : Ryvalorn et les rives. On y pêche, on y échange, on y accueille les étrangers.\n- **Le sol** : aux esprits et aux morts. On y descend pour chasser, soigner ou enterrer les siens au pied d'un arbre. Au cœur de la forêt, on n'y dort pas."],
      ['Ce que la forêt a fait aux gens', "Les premiers campaient au sol. Après la crue, certains sont montés sur des pilotis, d'autres plus haut, et leurs enfants plus haut encore. Ceux des couronnes ont aujourd'hui le pied large et n'ont pas le vertige ; sur la terre ferme, leur marche tangue. On ne compte pas la distance en lieues, mais en montées. « Il habite deux montées plus haut » dit aussi que sa famille est arrivée après la tienne."]],
    ["Le Tient-ciel porte les villages et nourrit les Marche-lune de ce qui suinte de son écorce.", "La Porte-clairière ouvre le sous-bois, et un jeune arbre y trouve le jour.", "Le Glisse-nef sème les Marche-lune de tronc en tronc.", "Les gens lient, desserrent et enterrent leurs morts au pied des arbres."],
    { famille: 'merveilleux', region_ilthara: true, manque: 'la lumière du jour, en bas', ere: 'toutes', climat: 'taïga', hauteur_des_arbres_m: { lisiere: 27, coeur: 180, plus_grands: 209 }, a_ne_pas_dire: "aucun de ces arbres n'est l'Arbre-Monde, qui reste une rumeur" },
    [['lie-0926', "la forêt de l'île, du rivage au cœur"], ['pol-0014', 'ses bois ordinaires en sont la lisière'], ['con-0177', 'son cœur, sous les plus vieux arbres'], ['lie-0587', 'les couronnes'], ['lie-1695', 'les couronnes'], ['lie-0695', 'à mi-hauteur'], ['lie-0589', 'sur pilotis, parmi les arbres encore jeunes']],
    [plante('esp-tient-ciel', ['Le Tient-ciel', 'Tient-ciel', 'Tient-ciel'], "Conifère géant de Warenthor, haut de moins de trente mètres à la lisière et de cent quatre-vingts au cœur de l'île.",
      ["C'est le même arbre partout ; seul l'âge change sa taille et sa couleur.", "La sève sort de l'écorce en cristaux ambrés, que l'on récolte sans entamer le bois.", "Planchers et ponts tiennent à lui par des liens, jamais par des clous."],
      { taille: { hauteur_m: [27, 209] }, couleurs: ['aiguilles vertes, turquoise puis bleu violet', 'écorce brune puis cuivrée', 'cristaux de sève ambrés'] })],
    [['esp-marche-lune', 'esp-tient-ciel', 'boit ce qui suinte de son écorce'], ['esp-porte-clairiere', 'esp-tient-ciel', 'lui ouvre des clairières où germer']]),

  milieu('milieu-vagues-de-sel', 'Les vagues de sel',
    "Fond de mer soulevé d'Onara, où des vagues de sel figées surplombent une rivière, et où ce qui vivait dans l'eau a appris l'air.",
    [['Ce qui commande ici', "L'eau douce. Le sol n'est que sel ; la rivière passe tout en bas, et la brume du soir est la seule pluie."],
      ['Ce que l\'on voit', "On marche sur une vague qui ne retombera jamais. Des coraux rouges poussent à sec sur les crêtes. Au loin, l'épave que l'on visait comme repère vient de changer de place."]],
    ["Le Corail-qui-attend prend l'eau de la brume et la laisse goutter à son pied.", "La Perle-amère garde cette eau pour toute la saison sèche.", "Les Rase-crêtes pondent dans les perles et emportent leurs graines.", "Le Porte-épave casse la croûte de sel en marchant ; rien ne pousserait sans lui."],
    { famille: 'sombre', manque: "l'eau douce", ere: 'toutes', climat: 'toundra', a_ne_pas_dire: 'ce qui a levé le fond de la mer' }, [['lie-1116', 'sur ses crêtes et dans ses gorges']],
    [plante('esp-corail-qui-attend', ['Le Corail-qui-attend', 'Corail-qui-attend', 'Coraux-qui-attendent'], "Corail blanc en forme d'arbre, haut de douze à vingt-six mètres, qui pousse à sec depuis que la mer est partie.",
      ["Ses pointes rouges s'ouvrent le soir pour boire la brume et se referment au soleil.", "Les gens de la côte disent qu'il attend la marée."],
      { forme: 'corail', taille: { hauteur_m: [12, 26] }, couleurs: ['branches blanches', 'pointes rouges'] }),
    plante('esp-perle-amere', ['La Perle-amère', 'Perle-amère', 'Perles-amères'], "Plante sans feuilles, en grappes de perles sombres de dix à cinquante centimètres, pleines d'eau douce au milieu du sel.",
      ["La peau est si amère qu'on hésite, même mort de soif.", "Une perle percée se vide en une heure et ne repousse pas dans l'année."],
      { taille: { largeur_cm: [10, 50] }, couleurs: ['bleu nuit', 'violet sombre'] }),
    bete('esp-porte-epave', ['Le Porte-épave', 'Porte-épave', 'Porte-épaves'], "Crabe de dix-huit mètres, logé dans un navire échoué qu'il porte partout avec lui.",
      ["Quand il grandit, il lui faut un navire plus grand.", "Il dort pattes repliées : on prend alors sa maison pour une vraie épave, et l'on monte à bord."],
      { taille: { longueur_m: 18 }, regime: 'sel, coraux morts, bêtes échouées' }),
    bete('esp-rase-crete', ['Le Rase-crête', 'Rase-crête', 'Rase-crêtes'], "Poisson d'un mètre cinquante d'envergure, aux nageoires roses, qui nage dans le vent par bancs entiers.",
      ["Le soir, les bancs suivent la gorge comme on suit un courant.", "Posé, il ne sait pas repartir seul : il attend une rafale."],
      { taille: { envergure_m: 1.5 }, regime: 'insectes de la brume, graines' })],
    [['esp-perle-amere', 'esp-corail-qui-attend', "boit l'eau qui goutte à son pied"], ['esp-rase-crete', 'esp-perle-amere', 'y pond et emporte ses graines'], ['esp-porte-epave', 'esp-perle-amere', 'casse le sel où elle germe']]),

  milieu('milieu-foret-qui-devient-pierre', 'La forêt qui devient pierre',
    "Taïga d'Une-Nuit dont les conifères durcissent debout, et où toute la vie tourne autour du cœur encore tendre des troncs.",
    [['Ce qui commande ici', "La faim. Les arbres deviennent pierre, leurs aiguilles tombent en poussière. Au milieu du tronc, quelque chose reste tendre, chaud et rouge, et c'est la seule nourriture du lieu."],
      ['Ce que l\'on voit', "Du gris, et une lueur rouge au fond des fentes. Pas un oiseau, pas une odeur. Un choc sourd, très loin, toutes les dix secondes. On cherche une souche où s'asseoir, et on les compte deux fois."]],
    ["Les troncs gardent sous l'écorce la seule nourriture du lieu.", "La Tète-cœur ouvre les fentes et montre où le cœur bat encore.", "Le Heurtoir suit la liane rouge pour choisir son arbre.", "La Fausse-souche chasse les petits mangeurs qui viennent après lui."],
    { famille: 'sombre', manque: 'une feuille à manger', ere: 'toutes', climat: 'taïga', a_ne_pas_dire: 'ce qui change le bois en pierre', precisions: { 'lie-1549': 'conifères de vingt-cinq à quarante mètres ; une lueur rouge se voit par les fentes' } }, [['lie-1549', 'parmi ses troncs']],
    [plante('esp-tete-coeur', ['La Tète-cœur', 'Tète-cœur', 'Tète-cœurs'], "Liane rouge, longue de vingt mètres, dont les racines passent par les fentes des troncs de pierre et en boivent le cœur.",
      ["C'est la seule couleur de la forêt.", "Un arbre qu'elle quitte est mort jusqu'au milieu : les tailleurs s'y fient."],
      { taille: { longueur_m: 20 }, couleurs: ['feuilles rouges'] }),
    bete('esp-heurtoir', ['Le Heurtoir', 'Heurtoir', 'Heurtoirs'], "Bête grise de cinq mètres à l'épaule, au front de pierre, qui casse les troncs pour manger ce qui est encore vivant dedans.",
      ["On l'entend à une lieue, un coup toutes les dix secondes.", "Les éclats qu'il laisse sont déjà fendus : les tailleurs passent derrière lui."],
      { taille: { hauteur_m: 5 }, regime: 'cœur tendre des troncs' }),
    bete('esp-fausse-souche', ['La Fausse-souche', 'Fausse-souche', 'Fausses-souches'], "Prédateur de deux mètres, gris et ridé comme l'écorce, qui passe des semaines à imiter une souche.",
      ["Une vraie souche a des cernes jusqu'au bord ; la sienne, non.", "Elle ne court pas. Elle attend que l'on s'assoie."],
      { taille: { longueur_m: 2 }, regime: 'petits mangeurs, voyageurs fatigués' })],
    [['esp-tete-coeur', 'lie-1549', 'boit le cœur de ses troncs'], ['esp-heurtoir', 'esp-tete-coeur', 'la suit pour choisir son arbre'], ['esp-fausse-souche', 'esp-heurtoir', 'chasse ceux qui mangent ses restes']]),

  milieu('milieu-marais-qui-respire', 'Le marais qui respire',
    "Eau noire des marécages de Noyrath où de grands arbres respirent par mille tubes pâles, au rythme de colonnes de lucioles.",
    [['Ce qui commande ici', "L'air. L'eau est morte ; seuls les arbres y font descendre de quoi respirer, et tout le marais vit à leur rythme."],
      ['Ce que l\'on voit', "On avance de feuille en feuille sur l'eau noire. Entre deux souffles des arbres, tout s'éteint. Quand la lumière revient, un des troncs s'est rapproché, et il a un bec."]],
    ["Les arbres envoient de l'air dans l'eau morte, et tout le reste en dépend.", "Les lucioles nourrissent les poissons quand elles retombent.", "La Nappe-noire cache les petits du Tâte-fond.", "La Longue-patience attend que les feuilles s'allument pour savoir qui passe."],
    { famille: 'sombre', manque: "l'air, dans l'eau", ere: 'toutes', climat: 'taïga', a_ne_pas_dire: 'ce qui passe à Noyrath', precisions: { 'lie-1691': 'arbres de trente à quarante mètres, au feuillage violet presque noir ; une braise au fond des tubes' } }, [['lie-1691', 'entre ses arbres'], ['lie-0057', "dans l'eau noire du marais"]],
    [plante('esp-nappe-noire', ['La Nappe-noire', 'Nappe-noire', 'Nappes-noires'], "Feuille flottante de trois à sept mètres, noire, dont les veines vertes s'allument sous le poids.",
      ["Elle porte une personne, jamais deux.", "Sa fleur, vert pâle, ne s'ouvre que la nuit."],
      { taille: { largeur_m: [3, 7] }, lumiere: { couleur: 'vert', quand: 'sous un poids' } }),
    bete('esp-longue-patience', ['La Longue-patience', 'Longue-patience', 'Longues-patiences'], "Échassier noir de douze mètres, qui se tient entre les troncs et passe pour l'un d'eux.",
      ["Elle pêche une fois par nuit, d'un seul coup.", "On la reconnaît à ses yeux jaunes : un arbre ne cligne pas."],
      { taille: { hauteur_m: 12 }, regime: 'Tâte-fond, poissons' }),
    bete('esp-tate-fond', ['Le Tâte-fond', 'Tâte-fond', 'Tâte-fonds'], "Salamandre aveugle de six mètres, couleur de lait, aux branchies roses, douce et lente.",
      ["Elle monte sur les feuilles pour respirer avec les arbres.", "Elle reconnaît les gens du marais au toucher de ses barbillons."],
      { taille: { longueur_m: 6 }, regime: 'vase, poissons, lucioles tombées' })],
    [['esp-nappe-noire', 'lie-1691', "vit de l'air de ses arbres"], ['esp-tate-fond', 'esp-nappe-noire', 'y cache ses petits'], ['esp-longue-patience', 'esp-tate-fond', 'le pêche'], ['esp-longue-patience', 'esp-nappe-noire', "guette ses veines qui s'allument"]]),

  milieu('milieu-fer-qui-repousse', 'La plaine où le fer repousse',
    "Ancien champ de bataille de Herbe-sur-Eux où les flèches repoussent chaque année, et où la vie s'est installée dans ce que deux armées ont laissé.",
    [['Ce qui commande ici', "Le fer. Il remonte du sol, il coupe, il rouille, et tout ce qui vit ici a appris à s'en servir."],
      ['Ce que l\'on voit', "Le vent tourne, et tout le champ s'incline vers l'est en sonnant. Les bannières tiennent encore. Personne n'est venu les reprendre, et l'on comprend pourquoi quand un tas de boucliers se lève."]],
    ["Les flèches levées remontent le fer du sol.", "Le Pleure-rouille le boit et rend une terre rouge où l'herbe peut revenir.", "Le Croque-heaume ouvre des chemins dans le champ.", "Les Plume-lames nichent dans les casques pendus et le préviennent du danger."],
    { famille: 'sombre', manque: 'une terre qui ne coupe pas', ere: 'toutes', climat: 'plaine', a_ne_pas_dire: 'ce qui fait repousser les flèches', precisions: { 'lie-1671': 'flèches hautes de cinquante centimètres à un mètre soixante-dix' } }, [['lie-1671', 'au milieu des flèches levées']],
    [plante('esp-pleure-rouille', ['Le Pleure-rouille', 'Pleure-rouille', 'Pleure-rouille'], "Arbre pleureur de dix à dix-sept mètres, au feuillage couleur de rouille, qui a grandi à travers les armures et les a soulevées avec lui.",
      ["Des casques et des boucliers sont pris dans son tronc.", "Quand il pleut, l'eau qui en tombe est rouge."],
      { taille: { hauteur_m: [10, 17] }, couleurs: ['feuilles orange et rouille', 'tronc noir'] }),
    bete('esp-croque-heaume', ['Le Croque-heaume', 'Croque-heaume', 'Croque-heaumes'], "Bête brune de quatre mètres au dos, qui mange le fer et porte sur elle les boucliers qu'elle ne digère pas.",
      ["Les plus vieux ont des blasons que plus personne ne connaît.", "Il ne charge que ceux qui portent du métal."],
      { taille: { hauteur_m: 4 }, regime: 'fer, racines' }),
    bete('esp-plume-lame', ['La Plume-lame', 'Plume-lame', 'Plume-lames'], "Oiseau d'un mètre cinquante d'envergure, aux plumes de métal vert et cuivre, qui coupent.",
      ["Un vol qui passe bas fait le bruit d'une épée qu'on tire.", "Une plume tombée s'aiguise comme un couteau."],
      { taille: { envergure_m: 1.5 }, regime: 'graines, vermine du Croque-heaume' })],
    [['esp-pleure-rouille', 'lie-1671', 'boit son fer'], ['esp-croque-heaume', 'lie-1671', 'broute ses flèches'], ['esp-plume-lame', 'esp-pleure-rouille', 'niche dans ses casques pendus'], ['esp-plume-lame', 'esp-croque-heaume', 'le nettoie et le prévient du danger']]),

  milieu('milieu-terre-qui-aime-le-feu', 'La terre qui aime le feu',
    "Terre brûlée de Rugir-à-Deux où le passage annuel du dragon, au lieu de tout finir, fait tout recommencer.",
    [['Ce qui commande ici', "Le feu. Partout ailleurs, ce serait la fin. Ici, on l'attend pour semer."],
      ['Ce que l\'on voit', "Le sol craque et s'éclaire sous les pas. Il fait nuit, et l'on y voit quand même : les arbres ont un feu dans le ventre. Un épi sur trente rougeoie. On ne le cueille pas à main nue."]],
    ["Le dragon brûle, et les graines de verre s'ouvrent.", "Le Garde-braise tient le sol chaud tout l'hiver.", "Le Traîne-four rallume les arbres qui s'éteignent.", "Les Escarbilles passent d'un épi rouge à l'autre et fécondent le blé."],
    { famille: 'sombre', manque: 'une saison sans feu', ere: 'toutes', climat: 'désolation', precisions: { 'lie-1716': 'un épi sur trente garde une braise' } }, [['lie-1716', 'autour de son blé noir']],
    [plante('esp-garde-braise', ['Le Garde-braise', 'Garde-braise', 'Garde-braises'], "Arbre de quarante à cinquante-cinq mètres, fendu du pied à la fourche, qui garde le feu d'une année sur l'autre.",
      ["Ses feuilles sont du verre noir ; elles sonnent avant de tomber.", "Un hameau entier vient y rallumer ses lampes."],
      { taille: { hauteur_m: [40, 55] }, lumiere: { couleur: 'orange', quand: "toujours, plus faible à la fin de l'hiver" } }),
    bete('esp-traine-four', ['Le Traîne-four', 'Traîne-four', 'Traîne-fours'], "Bête basse de onze mètres, au dos de roche ouvert sur la braise, qui avale les tisons et les porte aux arbres éteints.",
      ["Trois cheminées lui poussent sur l'échine ; l'âge s'y compte.", "Il cherche les gens en hiver, pour la compagnie ou pour le bois."],
      { taille: { longueur_m: 11 }, regime: 'braises, bois mort' }),
    bete('esp-escarbille', ["L'Escarbille", 'Escarbille', 'Escarbilles'], "Papillon de vingt à quatre-vingts centimètres d'envergure, qu'on prend pour une étincelle jusqu'à ce qu'il se pose.",
      ["Il ne vit que tant qu'il est chaud.", "Les nuits froides, elles dorment toutes dans la fente d'un Garde-braise."],
      { taille: { envergure_cm: [20, 80] }, regime: 'nectar des épis rouges', lumiere: { couleur: 'orange', quand: 'en vol' } })],
    [['esp-traine-four', 'esp-garde-braise', "le rallume quand il s'éteint"], ['esp-escarbille', 'esp-garde-braise', 'y dort au chaud'], ['esp-escarbille', 'lie-1716', 'féconde ses épis rouges']]),
];

/* Famille des quinze milieux déjà acceptés (E43 §3.2 de HybeliorStudio) : naturel, merveilleux ou sombre. */
const FAMILLES = {
  'con-0170': 'naturel', 'con-0171': 'merveilleux', 'con-0172': 'merveilleux', 'con-0173': 'naturel', 'con-0174': 'sombre',
  'con-0175': 'merveilleux', 'con-0176': 'merveilleux', 'con-0177': 'merveilleux', 'con-0178': 'merveilleux', 'con-0179': 'merveilleux',
  'con-0180': 'merveilleux', 'con-0181': 'merveilleux', 'con-0182': 'merveilleux', 'con-0183': 'merveilleux', 'con-0184': 'merveilleux',
};

module.exports = { MILIEUX, FAMILLES };
