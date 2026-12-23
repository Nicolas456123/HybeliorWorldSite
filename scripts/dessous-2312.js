#!/usr/bin/env node
/**
 * Demande Studio dacb127d5 (volet diversite-monde), 2026-12-23 : les créatures du dessous.
 *
 * Choix de l'auteur le 23/12/2026 : « Toutes, sauf les trois doublons ». Écrit : un lieu d'ensemble,
 * les sept mondes du dessous (D252, D262, D265, D468), quatre-vingt-seize fiches d'espèce et leurs
 * liens. Les textes viennent du bestiaire de Studio (29/11/2026). Aucune fiche existante n'est
 * retouchée. Idempotent (clé `data.cle`) ; `--essai` montre sans écrire.
 * Usage : node scripts/dessous-2312.js [--essai]   puis   npm run kg:index et npm run kg:db
 */
'use strict';
const fs = require('fs');
const path = require('path');
const core = require('../lib/kg-core');

const BASE = path.join(__dirname, '..', 'data', 'kg-base.json');
const ESSAI = process.argv.includes('--essai');
const NOW = '2026-12-23T15:10:00.000Z';
const DEMANDE = 'dacb127d5';
const VALIDATION = { date: '2026-12-23', par: 'auteur', texte: 'Toutes, sauf les trois doublons', demande: DEMANDE };
const { ensemble, mondes, especes, liens } = require('./dessous-2312.data.json');

function echec(msg) {
  console.error(`✗ ${msg} : rien n'est écrit`);
  process.exit(1);
}

const brut = fs.readFileSync(BASE, 'utf8');
const doc = JSON.parse(brut);
const parCle = new Map(doc.entities.filter((e) => e.data && e.data.cle).map((e) => [e.data.cle, e]));
const ids = new Set(doc.entities.map((e) => e.id));
const dernier = {};
for (const x of [...doc.entities, ...doc.relations]) {
  const [prefixe, n] = x.id.split('-');
  dernier[prefixe] = Math.max(dernier[prefixe] || 0, Number(n) || 0);
}
const suivant = (prefixe) => `${prefixe}-${String((dernier[prefixe] += 1)).padStart(4, '0')}`;
const journal = [];

function poser(type, prefixe, { cle, name, summary, body, data }) {
  const donnees = { cle, statut: 'validé', validation: VALIDATION, ...data };
  let e = parCle.get(cle);
  if (e && JSON.stringify([e.name, e.summary, e.body, e.data]) === JSON.stringify([name, summary, body, donnees])) return e.id;
  if (!e) {
    e = { id: suivant(prefixe), created_at: NOW };
    doc.entities.push(e);
    ids.add(e.id);
    parCle.set(cle, e);
  }
  // restreint : aucun livre ne parle de ces mondes ; un narrateur de la surface ne peut pas les nommer.
  Object.assign(e, { type, slug: null, status: 'canon', disclosure: 'restreint', name, summary, body, data: donnees, updated_at: NOW });
  journal.push(`${e.id} ${name}`);
  return e.id;
}

function lier(rel_type, de, vers, label) {
  if (!ids.has(vers)) echec(`${vers} absent (lien depuis ${de})`);
  if (doc.relations.some((r) => r.from_id === de && r.to_id === vers && r.rel_type === rel_type)) return;
  const id = suivant('lnk');
  doc.relations.push({ id, rel_type, from_id: de, to_id: vers, start_year: null, end_year: null, label, data: { statut: 'validé', demande: DEMANDE }, source_id: null, status: 'canon' });
  journal.push(`${id} ${de} → ${vers}`);
}

const tout = poser('lieu', 'lie', ensemble);
lier('a-ne-pas-confondre-avec', tout, 'lie-1076', "l'Oumbrakh est une autre dimension");
lier('a-ne-pas-confondre-avec', tout, 'que-0011', 'aucun lien : le mystère du Panghor reste entier');
const idMonde = {};
let precedent = null;
for (const m of mondes) {
  const id = poser('lieu', 'lie', m);
  idMonde[m.data.couche] = id;
  lier('situe-dans', id, tout, `monde ${m.data.niveau_du_dessous} sur sept`);
  if (precedent) lier('lie-a', precedent, id, 'on descend de l’un à l’autre');
  precedent = id;
}
for (const e of especes) {
  const id = poser('espece', 'esp', e);
  for (const m of e.mondes) lier('lie-a', id, idMonde[m], 'y vit');
}
for (const [de, vers, label] of liens) lier('lie-a', parCle.get(de).id, parCle.get(vers).id, label);
lier('a-ne-pas-confondre-avec', parCle.get('esp-dessous-orbumandu').id, 'ter-0041', 'deux dormeurs distincts');

const rapport = core.getConsistencyReport(core.mergeGraph(doc, {}));
if (rapport.counts.erreur) {
  rapport.issues.filter((x) => x.severity === 'erreur').slice(0, 10).forEach((x) => console.error('  ', x.message));
  echec(`${rapport.counts.erreur} erreur(s) de cohérence`);
}
const avant = JSON.parse(brut);
for (const type of ['entities', 'relations']) {
  const apres = new Map(doc[type].map((e) => [e.id, JSON.stringify(e)]));
  const touche = avant[type].filter((e) => !(e.data && /^(esp|lie)-(dessous|mondes)/.test(e.data.cle || '')) && apres.get(e.id) !== JSON.stringify(e));
  if (touche.length) echec(`fiche existante modifiée : ${touche[0].id}`);
}
if (ESSAI) journal.forEach((j) => console.log(`  ${j}`));
console.log(`${journal.length} écritures ; cohérence : ${rapport.counts.erreur} erreur, ${rapport.counts.avert} avert.`);
if (ESSAI || !journal.length) process.exit(0);
if (fs.readFileSync(BASE, 'utf8') !== brut) echec('data/kg-base.json a changé pendant le calcul');
doc._meta.updated_at = NOW;
fs.writeFileSync(BASE, `${JSON.stringify(doc, null, 2)}\n`);
console.log(`✓ écrit (${doc.entities.length} entités). Ensuite : npm run kg:index et npm run kg:db`);
