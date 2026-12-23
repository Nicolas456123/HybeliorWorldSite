'use strict';
/* Textes et données des six milieux acceptés par l'auteur le 23/12/2026 (voir ecosystemes-2312.js). */

const plante = (cle, name, nom, summary, body, data) => ({ cle, name, summary, body, regne_dit: 'y pousse', data: { regne: 'plante', nom, ...data } });
const bete = (cle, name, nom, summary, body, data) => ({ cle, name, summary, body, regne_dit: 'y vit', data: { regne: 'animal', nom, ...data } });
const n = (usage, pluriel) => ({ usage, pluriel });

const ENSEMBLE = {
  name: 'La sève de roche',
  summary: "En Ilthara, où la magie imprègne le sol lui-même, les racines profondes tirent de la roche une seconde nourriture. De là viennent des fruits qui éclairent, des sous-bois qui poussent dans le noir et des bêtes qui vivent de tout cela.",
  body: `
## Ce que l'on constate

Un arbre ordinaire vit d'eau et de soleil. En Ilthara, ceux dont les racines descendent assez bas prennent autre chose à la pierre. Les vergers d'Ydralis en montrent une forme douce : un filon du sol donne à leurs pommes une peau luisante. Dans les bois de Ryndor, des arbres entiers en vivent et poussent là où aucune lumière ne descend.

## Ce que cela change

- À l'ombre complète, une forêt peut avoir un second étage, qui éclaire au lieu de chercher le jour.
- Les bêtes ont suivi : certaines fécondent les plantes de roche, d'autres mangent leurs fruits, d'autres encore se servent de leur lumière, ou de son absence, pour chasser.
- Les espèces ordinaires n'ont pas disparu. Oliviers, vignes, chênes, frênes et hêtres poussent à côté.

## Ce que l'on ignore

Pourquoi la pierre nourrit, et pourquoi plus ici qu'ailleurs, personne ne sait le dire. Les herboristes le constatent et s'en servent.
`,
  data: { nature: 'règle de nature', portee: 'Ilthara', ligne_rouge: ["On ne dit jamais pourquoi la roche nourrit : aucun lien avec les Souffles, les Failles ni l'Arrachement."] },
  liens: [
    ['lie-0010', 'la magie y imprègne le sol lui-même'],
    ['lie-0864', 'les pommes luisantes et leur filon'],
    ['lie-0147', "un autre sol minéral qui passe dans les fruits, hors d'Ilthara"],
  ],
};

const MILIEUX = [
  {
    cle: 'milieu-terrasses-seches',
    name: 'Les terrasses sèches de Ryndor',
    summary: "Versant de pierre sèche sous Ryndor, où l'été est sec et où l'eau vient de la brume du matin. Un arbre la boit, une bête la porte, un lézard garde les murs.",
    body: `
## Ce qui manque : l'eau

L'été est sec. Chaque matin, la brume monte de la vallée et se défait avant midi. Tout ce qui vit sur les terrasses s'est arrangé pour la prendre au passage.

## Ce que l'on voit

Un rond d'herbe verte au milieu du jaune : il y a un Boit-brume, donc de l'eau. Suivre un Puiseur y mène aussi. Couper un Boit-brume, c'est voler l'eau de tout le monde.

## Qui vit de qui

- Le Boit-brume prend la brume et arrose l'herbe à son pied.
- Le Puiseur boit à ses feuilles, mange ses graines et en enterre plus qu'il n'en retrouve.
- Le Veille-pierre chasse le Puiseur.
- Les abeilles passent l'été sur le Tient-mur ; les chèvres taillent les arbres par le bas, tous à la même hauteur.
`,
    data: { region_ilthara: true, manque: "l'eau", ere: 'toutes', biome_jeu: 'coteaux_secs' },
    liens: [['lie-0683', 'les terrasses sous la ville']],
    especes: [
      plante('esp-boit-brume', 'Le Boit-brume', n('Boit-brume', 'Boit-brume'), "Arbre des terrasses sèches, de cinq à neuf mètres, dont les longues feuilles d'argent peignent la brume du matin et la font goutter à leur pied. On en plante un au-dessus de chaque citerne.",
        `
- Couronne large en parasol, posée sur un tronc nu ; feuilles étroites et pendantes, couvertes d'un duvet d'argent où l'eau s'accroche.
- Sous lui, l'herbe reste verte tout l'été, en rond.
- Un arbre adulte tient une petite citerne. L'abattre est une faute contre tous ceux qui y puisent.
`, { taille: { hauteur_m: [5, 9] }, couleurs: ['feuillage argent bleuté', 'écorce grise'] }),
      plante('esp-tient-mur', 'Le Tient-mur', n('Tient-mur', 'Tient-mur'), "Arbrisseau rampant à fleurs bleues dont les racines nouent la pierre sèche. Sans lui, les murs des terrasses s'ouvrent en quelques hivers.",
        `
- Tapis de bois tors d'un mètre de haut au plus, qui retombe par-dessus le mur.
- Il fleurit bleu au plus fort de l'été, quand tout le reste a brûlé : c'est lui qui nourrit les abeilles.
- Qui bâtit un mur en glisse un plant entre deux pierres du rang du haut.
`, { taille: { hauteur_m: [0.5, 1] }, couleurs: ['fleurs bleues'] }),
      bete('esp-puiseur', 'Le Puiseur', n('Puiseur', 'Puiseurs'), "Petite bête sauteuse des terrasses, longue comme un avant-bras, qui lèche la brume sur les feuilles, garde l'eau dans une poche de sa gorge et la porte à son terrier, dans le mur.",
        `
- Pelage sable, ventre blanc, longues oreilles roses, queue terminée par un pinceau noir ; pattes arrière de sauteur.
- Au retour, sa gorge pleine le fait paraître deux fois plus gros.
- Il cache des graines de Boit-brume un peu partout et les oublie : beaucoup d'arbres sont nés de lui.
`, { taille: { longueur_cm: 45 }, regime: 'graines, eau de brume' }),
      bete('esp-veille-pierre', 'Le Veille-pierre', n('Veille-pierre', 'Veille-pierre'), "Lézard d'un mètre soixante, couleur de calcaire, immobile des heures sur les murs des terrasses, où il chasse le Puiseur. On le laisse en paix : on dit qu'il garde les murs.",
        `
- Peau grise et blanche tachée comme la pierre, crête basse, œil orange, seule partie de lui qui bouge.
- Il ne s'éloigne guère de son mur. Un mur sans Veille-pierre est un mur où quelque chose ne va pas.
`, { taille: { longueur_m: 1.6 }, regime: 'Puiseurs, rongeurs, œufs' }),
    ],
    chaine: [['esp-puiseur', 'esp-boit-brume', 'boit à ses feuilles, sème ses graines'], ['esp-veille-pierre', 'esp-puiseur', 'le chasse']],
  },
  {
    cle: 'milieu-foret-qui-sallume',
    name: "La forêt qui s'allume",
    summary: "Bois des environs de Ryndor dont le sous-étage vit de la roche et s'éclaire à la nuit tombée. Quand un coin de forêt s'éteint, quelque chose y chasse.",
    body: `
## Ce qui manque : la lumière

Sous les grands chênes, rien ne pousse au soleil. L'étage du dessous vit de la roche, et c'est lui qui éclaire.

## Ce que l'on voit

La nuit, on marche sans torche d'un arbre à l'autre. Un coin sombre au milieu des lueurs n'est pas un hasard.

## Qui vit de qui

- Le Lampier tire sa lumière de la roche.
- La Noctelle boit ses fleurs et les féconde.
- Les cerfs et les sangliers mangent les fruits tombés et les sèment.
- L'Éteignoir chasse les cerfs, dans le noir qu'il a fait.
`,
    data: { region_ilthara: true, manque: 'la lumière', ere: 'toutes', biome_jeu: 'foret_temperee' },
    liens: [['lie-0683', 'les bois des environs']],
    especes: [
      plante('esp-lampier', 'Le Lampier', n('Lampier', 'Lampiers'), "Arbre de sous-bois, de huit à treize mètres, à l'écorce noire et aux rameaux retombants, dont les fruits s'allument d'une lueur d'ambre à la tombée du jour.",
        `
- Les fruits pendent sous les feuilles basses, gros comme un œuf. Ils luisent pour appeler les papillons de nuit, et s'éteignent une fois mûrs.
- Un fruit cueilli garde sa lueur jusqu'au matin.
`, { taille: { hauteur_m: [8, 13] }, lumiere: { couleur: 'ambre', quand: 'de la tombée du jour à l’aube' } }),
      plante('esp-voutelle', 'La Voûtelle', n('Voûtelle', 'Voûtelles'), "Fougère en arbre de trois à cinq mètres, dont les frondes se rejoignent et font un second plafond à hauteur d'homme.",
        `
- Tronc court et fibreux, frondes en parasol, vertes toute l'année.
- Sous les Voûtelles serrées, on avance courbé et l'on ne voit pas à dix pas. Beaucoup de bêtes y dorment le jour.
`, { taille: { hauteur_m: [3, 5] } }),
      bete('esp-noctelle', 'La Noctelle', n('Noctelle', 'Noctelles'), "Papillon de nuit de quarante-cinq centimètres d'envergure, qui va d'un Lampier à l'autre et emporte sur ses ailes une poudre qui le fait luire à son tour.",
        `
- Ailes couleur de miel, tachées de points clairs qui s'allument à mesure qu'il se charge de poudre ; corps blanc et velu.
- Il ne vole pas quand il va pleuvoir. Une nuit sans Noctelles annonce la pluie.
`, { taille: { envergure_cm: 45 }, regime: 'fleurs du Lampier' }),
      bete('esp-eteignoir', "L'Éteignoir", n('Éteignoir', 'Éteignoirs'), "Grand prédateur noir, haut d'un mètre dix au garrot, qui décroche un à un les fruits des Lampiers pour se faire une zone d'ombre, puis attend dedans.",
        `
- Pelage si noir qu'on n'en voit pas les reliefs, oreilles droites, yeux jaunes.
- Il chasse seul. Il lui faut une nuit pour éteindre un bosquet, et il revient chasser au même endroit tant que les fruits n'ont pas repoussé.
- Les forestiers ne craignent pas la nuit, mais les trous dans la lumière.
`, { taille: { garrot_m: 1.1 }, regime: 'cerfs, sangliers' }),
    ],
    chaine: [['esp-noctelle', 'esp-lampier', 'boit ses fleurs et les féconde'], ['esp-eteignoir', 'esp-lampier', 'éteint ses fruits pour chasser dans le noir']],
  },
  {
    cle: 'milieu-marais-qui-chante',
    name: 'Le marais qui chante',
    summary: "Rives et zones humides du pays de Ryndor, où l'eau monte et descend et où tout a appris à bouger : des saules qui avancent, des radeaux vivants, des joncs dont la note prévient des crues.",
    body: `
## Ce qui manque : un sol sûr

L'eau monte et descend, la rive change de place. Ce qui ne sait pas bouger ne reste pas.

## Ce que l'on voit

Les joncs bourdonnent au vent. Quand la note devient plus grave, l'eau monte : il est temps de partir. Et tous les saules n'en sont pas.

## Qui vit de qui

- Le Radeleur coupe les joncs, ce qui ouvre des chenaux.
- Les poissons grandissent entre les échasses des Enjambe-rive.
- Le Faux-saule pêche les poissons et prend les petits Radeleurs.
- Les vieux radeaux pourrissent, et de nouveaux joncs y poussent.
`,
    data: { region_ilthara: true, manque: 'un sol sûr', ere: 'toutes', biome_jeu: 'rives_zones_humides' },
    liens: [['lie-0683', 'les rives et zones humides du pays']],
    especes: [
      plante('esp-jonc-flute', 'Le Jonc-flûte', n('Jonc-flûte', 'Joncs-flûtes'), "Roseau géant de cinq à six mètres, percé d'un trou à chaque nœud, qui bourdonne au vent. L'eau qui monte bouche les trous du bas et fait descendre la note.",
        `
- Tiges jaune-vert à nœuds bruns, en touffes serrées dans l'eau peu profonde.
- Les gens des rives connaissent la note de leur jonchaie comme on connaît une cloche. Quand elle baisse, on remonte les bêtes.
`, { taille: { hauteur_m: [5, 6] }, sons: ["bourdon au vent, plus grave quand l'eau monte"] }),
      plante('esp-enjambe-rive', "L'Enjambe-rive", n('Enjambe-rive', 'Enjambe-rive'), "Arbre pleureur de six à dix mètres, dressé sur des racines en échasses. Il en pousse de nouvelles vers l'eau et laisse mourir les anciennes : en un siècle, un bois entier change de rive.",
        `
- Feuillage retombant vert pâle, neuf à douze échasses arquées qui sortent de l'eau.
- Un bois d'Enjambe-rive n'est jamais tout à fait où les cartes le mettent.
`, { taille: { hauteur_m: [6, 10] }, avance: 'quelques mètres par génération' }),
      bete('esp-radeleur', 'Le Radeleur', n('Radeleur', 'Radeleurs'), "Gros rongeur d'un mètre trente qui coupe et tresse les joncs en radeaux, y dort et y élève ses petits.",
        `
- Pelage brun épais, incisives orange, queue plate.
- Chaque famille entretient plusieurs radeaux et les déplace avec l'eau. Un vieux radeau bien tassé porte un homme.
`, { taille: { longueur_m: 1.3 }, regime: 'joncs, écorces' }),
      bete('esp-faux-saule', 'Le Faux-saule', n('Faux-saule', 'Faux-saules'), "Échassier de deux mètres soixante dont les plumes pendent comme des feuilles. Il se tient parmi les Enjambe-rive, immobile, et pêche ce qui passe.",
        `
- Plumage vert pâle et retombant, pattes couleur d'écorce, long bec brun.
- On en voit rarement un ; on en remarque plutôt un arbre de trop.
`, { taille: { hauteur_m: 2.6 }, regime: 'poissons, petits Radeleurs' }),
    ],
    chaine: [['esp-radeleur', 'esp-jonc-flute', 'coupe et tresse ses tiges'], ['esp-faux-saule', 'esp-enjambe-rive', 'se cache parmi eux'], ['esp-faux-saule', 'esp-radeleur', 'prend les petits']],
  },
  {
    cle: 'milieu-cretes-qui-roulent',
    name: 'Les crêtes qui roulent',
    summary: "Hautes pentes au-dessus de Ryndor, où le vent emporte tout et où les plantes s'en servent pour voyager : à l'automne, des centaines de boules rousses dévalent vers les terrasses.",
    body: `
## Ce qui manque : un abri

Rien n'arrête le vent. Les plantes ont cessé de lui résister.

## Ce que l'on voit

Un jour d'automne, des centaines de boules rousses descendent la montagne en roulant. Et si une pierre tombe du ciel, on lève la tête : elle ne vient pas de la falaise.

## Qui vit de qui

- Le Roule-crête nourrit les Cardeurs tout l'été.
- Les Cardeurs remontent ses graines dans leur laine.
- Le Jette-pierre chasse les Cardeurs et les chèvres.
- Les boules échouées servent de petit bois aux gens des terrasses.
`,
    data: { region_ilthara: true, manque: 'un abri', ere: 'toutes', biome_jeu: 'etage_sommital' },
    liens: [['lie-0683', 'la montagne au-dessus de la ville']],
    especes: [
      plante('esp-roule-crete', 'Le Roule-crête', n('Roule-crête', 'Roule-crêtes'), "Buisson rond d'un mètre quarante à deux mètres soixante qui, à l'automne, casse au ras du sol et dévale la montagne en semant ses graines.",
        `
- Vert l'été, roux et sec à la fin de la saison ; ses rameaux se referment en boule.
- Sur les sentiers, on se range quand ils passent. Une boule pèse peu, mais elles arrivent en nombre.
`, { taille: { diametre_m: [1.4, 2.6] }, saison: 'dévale en automne' }),
      bete('esp-cardeur', 'Le Cardeur', n('Cardeur', 'Cardeurs'), "Bouquetin des crêtes à longue laine blanche et grandes cornes courbes. Sa laine reste accrochée aux buissons, où on la récolte sans jamais l'attraper.",
        `
- Un mètre soixante avec les cornes, pattes et barbe brunes.
- La laine des buissons est la meilleure du pays : le vent l'a déjà peignée.
`, { taille: { hauteur_avec_cornes_m: 1.6 }, regime: 'herbe, Roule-crêtes' }),
      bete('esp-jette-pierre', 'Le Jette-pierre', n('Jette-pierre', 'Jette-pierre'), "Rapace de trois mètres vingt d'envergure, à tête blanche, qui lâche des pierres sur les troupeaux pour les affoler et prend la bête qui tombe.",
        `
- Il choisit ses pierres, grosses comme le poing, et revient aux mêmes éboulis.
- Les chevriers comptent les chutes : une pierre, on regarde en l'air ; deux, on rassemble.
`, { taille: { envergure_m: 3.2 }, regime: 'chèvres, Cardeurs' }),
    ],
    chaine: [['esp-cardeur', 'esp-roule-crete', "le broute l'été et remonte ses graines"], ['esp-jette-pierre', 'esp-cardeur', 'le chasse']],
  },
  {
    cle: 'milieu-foret-de-feu',
    name: 'La forêt où le feu est la pluie',
    summary: "La forêt ignifuge d'Elyndor vue par ce qui y vit : le souffle des dragons y ramène la vie comme la pluie ailleurs. Graines qui n'ouvrent qu'au feu, bêtes de cendre, rapace qui porte les braises.",
    body: `
## Ce que l'on attend : le feu

Ailleurs, on attend la pluie. Ici, après des siècles de souffle de dragon, tout attend le feu.

## Ce que l'on voit

Le sous-bois est gris de cendre. Un dragon passe, et trois jours plus tard le sol est orange. Le dragon ne détruit pas la forêt, il la cultive.

## Qui vit de qui

- Le dragon brûle, et la cendre nourrit le sol.
- La Rougeveille et l'herbe sortent les premières.
- Le Cendrin les broute.
- Le Porte-braise étend le feu et mange ce qui s'enfuit.
`,
    data: { region_ilthara: true, manque: 'le feu', ere: 'toutes', ligne_rouge: ["Les flammes blanc-bleu venues de la terre, dans l'histoire de Nella, sont un autre feu : ce milieu ne les explique pas."] },
    liens: [['lie-0734', 'la forêt autour du village'], ['esp-0008', 'leur souffle est la pluie de cette forêt']],
    especes: [
      plante('esp-arbre-noir', "L'arbre noir d'Elyndor", n('arbre noir', 'arbres noirs'), "Colonne de vingt-six à quarante-deux mètres à l'écorce noire et épaisse, durcie par le souffle des dragons, qui porte ses feuilles rouges hors d'atteinte des flammes. Son bois noir fait les navires et les instruments.",
        `
- Tronc nu sur les deux tiers, évasé au pied ; petite couronne rouge sombre tout en haut.
- Ses branches basses tombent d'elles-mêmes avant de pouvoir porter le feu à la cime.
`, { taille: { hauteur_m: [26, 42] }, couleurs: ['écorce noire', 'feuilles rouges'] }),
      plante('esp-rougeveille', 'La Rougeveille', n('Rougeveille', 'Rougeveilles'), "Buisson d'un mètre, orange vif, dont les graines dorment des années dans la cendre. Seul le feu les ouvre.",
        `
- Il sort dans les trois jours qui suivent le feu, fleurit en deux semaines et disparaît dans l'année.
- À Elyndor, un sol orange veut dire qu'un dragon est passé.
`, { taille: { hauteur_m: 1 }, couleurs: ['orange'] }),
      bete('esp-cendrin', 'Le Cendrin', n('Cendrin', 'Cendrins'), "Bête trapue d'un mètre au garrot, au dos couvert de grandes écailles pâles, qui se roule dans la cendre chaude pour tuer ses parasites et broute les premières pousses.",
        `
- Pattes courtes et noires, mufle bas, deux courtes défenses.
- Il marche vers la fumée quand toutes les autres bêtes la fuient.
`, { taille: { garrot_m: 1 }, regime: 'herbe et pousses après le feu' }),
      bete('esp-porte-braise', 'Le Porte-braise', n('Porte-braise', 'Porte-braise'), "Rapace noir à tête rousse, d'un mètre soixante d'envergure, qui emporte une branche en feu et la lâche plus loin pour faire sortir ses proies.",
        `
- Il guette les dragons et arrive avant que les flammes ne retombent.
- Les bûcherons d'Elyndor lui doivent des forêts neuves et quelques toits.
`, { taille: { envergure_m: 1.6 }, regime: 'petites bêtes que le feu chasse' }),
    ],
    chaine: [['esp-cendrin', 'esp-rougeveille', 'broute ses premières pousses'], ['esp-porte-braise', 'esp-rougeveille', "l'éveille en étendant le feu"]],
  },
  {
    cle: 'milieu-jardin-a-lenvers',
    name: 'Le dessous des échouées',
    summary: "Le dessous des îles échouées de Lysoria, où la vie s'est installée la tête en bas : rideaux de quarante mètres qui boivent les nuages, bêtes qui ne voient jamais le dessus, graines qui dérivent d'île en île.",
    body: `
## Ce qui manque : le sol

Le dessus des échouées est maigre et battu par le vent. Le dessous est à l'abri, trempé de nuages. C'est là que l'on vit.

## Ce que l'on voit

On arrive par le dessous. Les rideaux cachent des passages, une graine grosse comme un melon s'accroche à la manche, et le troupeau de Nuélaines passe au loin.

## Qui vit de qui

- La Barbe-d'île boit les nuages, et l'eau remonte jusqu'à l'île.
- La Pendeloque broute les rideaux.
- La Nuélaine avale des Volegraines ; d'autres s'accrochent à sa toison et changent d'île.
- Les Attendeurs suivent les Nuélaines affaiblies.
`,
    data: { region_ilthara: false, manque: 'le sol', ere: 'toutes', ligne_rouge: ['Aucune lueur ni aucun son venu de la pierre ; les plantes pendent par leur poids, sans rien d’anormal.'] },
    liens: [['lie-1074', 'le dessous de ces îles'], ['con-0168', "rideaux et racines sous l'île"], ['esp-0014', 'avale les Volegraines et les sème'], ['esp-0016', 'suivent les Nuélaines affaiblies']],
    especes: [
      plante('esp-barbe-dile', "La Barbe-d'île", n("Barbe-d'île", "Barbes-d'île"), "Rideaux de lianes argentées qui pendent sous les îles échouées, longs de quarante mètres parfois, et boivent les nuages.",
        `
- L'eau prise aux nuages remonte le long des tiges jusqu'à la roche ; les cascades des échouées en vivent en partie.
- Les ermites du Grand Dos en tressent leurs cordes.
`, { taille: { longueur_m: [4, 40] } }),
      plante('esp-volegraine', 'La Volegraine', n('Volegraine', 'Volegraines'), "Graine de la Barbe-d'île, portée par une bulle d'air léger de trente-cinq centimètres, qui dérive d'une île à l'autre.",
        `
- Une bulle jaune pâle à nervures brunes, une graine sombre dessous, une houppe de soie qui s'accroche à tout ce qu'elle touche.
- Percée, elle tombe comme une pierre. Les enfants d'ermites les lestent d'un caillou pour les garder.
`, { taille: { diametre_cm: 35 } }),
      bete('esp-pendeloque', 'La Pendeloque', n('Pendeloque', 'Pendeloques'), "Bête lente d'un mètre quarante, au long pelage vert de mousse, qui vit la tête en bas sous les îles échouées et ne voit jamais le dessus.",
        `
- Quatre longs bras à crochets, face pâle, pelage où poussent des mousses.
- Elle change de rideau quand le sien est brouté, et met une journée à le faire.
`, { taille: { longueur_m: 1.4 }, regime: "Barbe-d'île" }),
    ],
    chaine: [['esp-pendeloque', 'esp-barbe-dile', 'la broute'], ['esp-volegraine', 'esp-barbe-dile', 'en est la graine'], ['esp-0014', 'esp-volegraine', 'les avale et les sème']],
  },
];

module.exports = { ENSEMBLE, MILIEUX };
