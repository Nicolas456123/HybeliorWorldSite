#!/usr/bin/env node
/**
 * Demande Studio dbb3f5694 (volet diversite-monde), 2026-12-23 : le peuple caché des Sohrevi.
 *
 * L'auteur garde le nom (« le nom me va très bien », 23/12/2026) ; le reste de la fiche est une
 * PROPOSITION (`data.statut` et `data.verite.statut`). Écrit : une fiche de peuple, sa vérité
 * d'auteur, un fait daté et ses liens. Aucune fiche existante n'est retouchée. La silhouette de
 * l'horizon nord-est (que-0020) n'est PAS rattachée : l'auteur n'a pas tranché.
 * Idempotent (clé `data.cle`) ; `--essai` montre sans écrire.
 * Usage : node scripts/sohrevi-2312.js [--essai]   puis   npm run kg:index && npm run kg:db
 */
'use strict';
const fs = require('fs');
const path = require('path');
const core = require('../lib/kg-core');

const BASE = path.join(__dirname, '..', 'data', 'kg-base.json');
const ESSAI = process.argv.includes('--essai');
const NOW = '2026-12-23T17:00:00.000Z';
const DEMANDE = 'dbb3f5694';
const CLE = 'esp-sohrevi';

const FICHE = {
  name: 'Les Sohrevi',
  summary: "Peuple humain qui s'est dénoué de la trame vers 600 av.A et n'a connu ni l'Arrachement ni la Grande Nuit. Très en avance sur le reste du monde, presque absent de lui, il l'observe et ne s'en mêle pas.",
  body: `## D'où ils viennent

- Vers 600 av.A, une communauté de théoriciens du Lien, établie loin des grands empires, mesure la charge que les vivants accrochent à la trame et comprend qu'elle finira par céder.
- Elle ne convainc personne, ou n'essaie pas vraiment. Elle dénoue sa propre terre et apprend à ancrer sa magie en elle-même et dans la matière qu'elle travaille.
- À l'An 0, il ne se passe rien chez eux.

## Leur avance

- **Aucune rupture** : ils n'ont pas eu de Grande Nuit. Leurs bibliothèques, leurs ateliers et leurs maîtres transmettent depuis plus de dix mille ans.
- **Une magie sans marée** : elle ne monte ni ne baisse avec la trame. Elle se mesure, se répète et s'enseigne ; un étranger la prendrait pour de la mécanique.
- **Ce qu'elle permet** : des lignes de lumière gravées dans la pierre, de l'eau tenue en rideaux, des portes qui reconnaissent une voix, une médecine qui allonge la vie de plusieurs siècles, des machines qui marchent sans Porteurs.
- **Leur nombre** : quelques dizaines de milliers. Ils ne conquièrent pas.

## Pourquoi on ne les atteint pas

- Un Délié paie sa force de sa présence au monde. Eux ont payé ce prix à l'échelle d'un peuple et d'une terre.
- On longe leur côte sans la voir. Les cartes dérivent à son approche et les navires repartent sans savoir qu'ils ont tourné. Sa position n'est pas fixée.
- Seuls l'entrevoient ceux qui entendent encore. Les autres ne voient que la mer.

## Pourquoi ils ne se mêlent pas

- **Le danger** : un long séjour dans le monde lié les renoue peu à peu. Celui qui reste trop longtemps dehors redevient du monde et ne peut plus rentrer.
- **La faute** : se montrer, ce serait devoir répondre de leur silence.
- **Leur façon d'agir**, très rare : un seul émissaire, une seule phrase, ou un objet laissé sur une table.

## Ce qu'on voit

- **Leurs bâtiments** : des monolithes de pierre noire polie, de grands pans inclinés, des escaliers sans rampe, beaucoup de vide ; des lignes de lumière cuivrée dans la pierre, des rideaux d'eau qui tombent sans éclabousser, quelques plantes choisies.
- **Les gens** : de longues capes sombres, la tête nue ou un casque lisse, des gestes lents, peu de mots, ni ornement ni bannière.

## Dans le jeu

- Ils ne sont pas jouables et rien ne change pour Ryndor.
- Des traces d'abord : un éclat de pierre où brille une ligne qui ne s'éteint pas, une rumeur de port, un navire revenu avec trois jours en moins.
- Plus tard, une rencontre avec un émissaire, ou avec un Sohrevi renoué qui ne peut plus rentrer chez lui.`,
  data: {
    cle: CLE,
    statut: 'proposée',
    validation: { date: '2026-12-23', par: 'auteur', portee: 'le nom seul', texte: 'le nom me va très bien', demande: DEMANDE },
    regne: 'peuple',
    nom: { usage: 'Sohrevi', pluriel: 'Sohrevi' },
    periode: { debut: -600, fin: 10200, confiance: 'moyenne', methode: 'proposition', indice: "proposition du 20/12/2026 : le dénouement vers 600 av.A, le peuple existe toujours" },
    verite: {
      statut: 'proposée',
      date: '2026-12-23',
      disclosure: 'auteur',
      texte: [
        "Ils savaient, et ils se sont tus. Quatre siècles avant qu'Iveth ne lise la « pression croissante » dans les résidus des morts, les Sohrevi avaient mesuré la même charge, plus tôt et plus juste. Ils savaient que la trame céderait ; ils ne savaient ni quand, ni comment, ni par qui. Ils sont partis sans prévenir. Dix millions de personnes sont mortes à l'An 0, et leur culture s'est bâtie sur ce silence.",
        "Leur angle mort tient à leur départ. Ils n'étaient plus dans la trame quand elle s'est déchirée : ils ignorent ce qui s'est passé au sommet, ce qu'est le fond et ce qu'est la voix qui naît. Ce qu'ils avaient lu ne touche qu'une des quatre causes de l'Arrachement, le poids ; le terme, le consentement du fond et le lâcher leur échappent. Aucun mystère protégé n'est tranché par eux.",
        "Le Troisième Coup les met en danger. La trame se retisse et remonte jusqu'à eux. Ils peuvent se renouer, donc redevenir vulnérables, ou s'enfoncer dans l'absence jusqu'à disparaître. Ils ne se sont pas accordés sur le choix. Pour la première fois, quelques-uns sortent, et ils regardent de près les Enfants aux Yeux Blancs.",
      ].join('\n'),
      strates: [
        "La coupure : les Sohrevi se sont dénoués six siècles avant l'Étudiant, mais personne ne l'a su. Pour le monde, c'est toujours son geste qui a montré qu'un nœud se coupe (que-0002).",
        "Le Fléau : il tirait les Tisses par leur fil. Les Sohrevi n'en avaient plus ; il ne les a pas touchés (que-0005).",
        "Les cités volantes : les sept sont tombées. La terre des Sohrevi n'en était pas une et ne vole pas.",
        "Les Déliés : les Sohrevi ne prouvent ni n'écartent l'hypothèse des « ancrages du monde » (con-0032), qui reste ouverte.",
        "Le huitième : rien ne les relie à la pierre de Rukhsar (« Nous étions huit »). L'identité de l'oublié reste entière (que-0034).",
      ],
      ligne_rouge: "Aucun narrateur ne nomme les Sohrevi, ne situe leur terre ni n'explique leurs traces. Aucun ne dit qu'un peuple avait senti venir l'Arrachement : ce serait dire qu'il était dû (que-0001). Si un émissaire parle un jour, il ne donne ni cause, ni heure, ni nom pour la voix.",
    },
  },
};

// [vers, type de lien, libellé]
const LIENS = [
  ['con-0005', 'lie-a', "s'en est dénoué vers 600 av.A"],
  ['con-0015', 'lie-a', 'le même prix, payé par tout un peuple'],
  ['evt-0015', 'lie-a', "l'avait senti venir et s'est tu ; n'en a rien subi"],
  ['con-0153', 'lie-a', 'la trame qui se retisse remonte jusqu’à eux'],
  ['ter-0017', 'lie-a', 'les observe de près'],
  ['lie-0011', 'a-ne-pas-confondre-avec', "autre île de brume et de pierre noire, sur les cartes et habitée par d'autres"],
  ['pol-0118', 'a-ne-pas-confondre-avec', 'peuple disparu de Cestra, sans rapport établi'],
  ['obj-0094', 'a-ne-pas-confondre-avec', 'rien ne les relie au « huitième »'],
];

function echec(msg) {
  console.error(`✗ ${msg} : rien n'est écrit`);
  process.exit(1);
}

const brut = fs.readFileSync(BASE, 'utf8');
const doc = JSON.parse(brut);
const suivant = (liste, prefixe) => {
  const n = liste.reduce((m, e) => {
    const t = /^([a-z]+)-(\d+)$/.exec(e.id);
    return t && t[1] === prefixe ? Math.max(m, Number(t[2])) : m;
  }, 0);
  return `${prefixe}-${String(n + 1).padStart(4, '0')}`;
};
const journal = [];

let peuple = doc.entities.find((e) => e.data && e.data.cle === CLE);
if (!peuple) {
  peuple = { id: suivant(doc.entities, 'esp'), type: 'espece', ...FICHE, slug: null, status: 'canon', disclosure: 'auteur', created_at: NOW, updated_at: NOW };
  doc.entities.push(peuple);
  journal.push(`${peuple.id} ${FICHE.name}`);
} else if (['name', 'summary', 'body', 'data'].some((c) => JSON.stringify(peuple[c]) !== JSON.stringify(FICHE[c]))) {
  Object.assign(peuple, FICHE, { updated_at: NOW });
  journal.push(`${peuple.id} ${FICHE.name} (reprise)`);
}

if (!doc.facts.some((f) => f.subject_id === peuple.id && f.start_year === -600)) {
  const id = suivant(doc.facts, 'fac');
  doc.facts.push({
    id, fact_type: 'evenement', subject_id: peuple.id, object_id: null,
    start_year: -600, start_precision: 'estimation', start_circa: 1, end_year: null, end_precision: null, end_circa: 0,
    era_id: 'era3_lien_empires', seq: 0, label: 'Les Sohrevi dénouent leur terre de la trame', detail: null,
    data: { statut: 'proposée', demande: DEMANDE }, source_id: null, status: 'canon', disclosure: 'auteur', created_at: NOW, updated_at: NOW,
  });
  journal.push(`${id} dénouement, ~600 av.A`);
}

for (const [vers, type, label] of LIENS) {
  if (!doc.entities.some((e) => e.id === vers)) echec(`${vers} absent`);
  if (doc.relations.some((r) => r.from_id === peuple.id && r.to_id === vers && r.rel_type === type)) continue;
  const id = suivant(doc.relations, 'lnk');
  doc.relations.push({ id, rel_type: type, from_id: peuple.id, to_id: vers, start_year: null, end_year: null, label, data: { statut: 'proposée', demande: DEMANDE }, source_id: null, status: 'canon' });
  journal.push(`${id} ${peuple.id} → ${vers}`);
}

const rapport = core.getConsistencyReport(core.mergeGraph(doc, {}));
const avant = JSON.parse(brut);
const rapportAvant = core.getConsistencyReport(core.mergeGraph(avant, {}));
if (rapport.counts.erreur) {
  rapport.issues.filter((x) => x.severity === 'erreur').slice(0, 10).forEach((x) => console.error('  ', x.message));
  echec(`${rapport.counts.erreur} erreur(s) de cohérence`);
}
for (const type of ['entities', 'facts', 'relations']) {
  const apres = new Map(doc[type].map((e) => [e.id, JSON.stringify(e)]));
  const touche = avant[type].filter((e) => e.id !== peuple.id && apres.get(e.id) !== JSON.stringify(e));
  if (touche.length) echec(`fiche existante modifiée : ${touche[0].id}`);
}
journal.forEach((j) => console.log(`  ${j}`));
console.log(`${journal.length} écritures ; cohérence : ${rapport.counts.erreur} erreur, ${rapport.counts.avert} avert. (avant : ${rapportAvant.counts.avert})`);
if (ESSAI || !journal.length) process.exit(0);
if (fs.readFileSync(BASE, 'utf8') !== brut) echec('data/kg-base.json a changé pendant le calcul');
doc._meta.updated_at = NOW;
fs.writeFileSync(BASE, `${JSON.stringify(doc, null, 2)}\n`);
console.log(`✓ écrit (${doc.entities.length} entités). Ensuite : npm run kg:index && npm run kg:db`);
