#!/usr/bin/env node
/**
 * Demande Studio d8d6ba7a6 (volet diversite-monde), 2026-12-23 : les écosystèmes propres à Hybélior.
 *
 * Six milieux et vingt-deux espèces proposés en images, tous acceptés par l'auteur le 23/12/2026
 * (« tout me va c'est super »). Écrit : un concept d'ensemble, six concepts de milieu, vingt-deux
 * fiches d'espèce (`data.regne` : plante ou animal), et leurs liens. Aucune fiche existante n'est
 * retouchée. Idempotent (clé `data.cle`) ; `--essai` montre sans écrire.
 * Usage : node scripts/ecosystemes-2312.js [--essai]   puis   npm run kg:db
 */
'use strict';
const fs = require('fs');
const path = require('path');
const core = require('../lib/kg-core');

const BASE = path.join(__dirname, '..', 'data', 'kg-base.json');
const ESSAI = process.argv.includes('--essai');
const NOW = '2026-12-23T14:30:00.000Z';
const DEMANDE = 'd8d6ba7a6';
const VALIDATION = { date: '2026-12-23', par: 'auteur', texte: "tout me va c'est super", demande: DEMANDE };
const { ENSEMBLE, MILIEUX } = require('./ecosystemes-2312.data.js');

function echec(msg) {
  console.error(`✗ ${msg} : rien n'est écrit`);
  process.exit(1);
}

const brut = fs.readFileSync(BASE, 'utf8');
const doc = JSON.parse(brut);
const parId = new Map(doc.entities.map((e) => [e.id, e]));
const parCle = new Map(doc.entities.filter((e) => e.data && e.data.cle).map((e) => [e.data.cle, e]));
const suivant = (liste, prefixe) => {
  const n = liste.reduce((m, e) => {
    const t = /^([a-z]+)-(\d+)$/.exec(e.id);
    return t && t[1] === prefixe ? Math.max(m, Number(t[2])) : m;
  }, 0);
  return `${prefixe}-${String(n + 1).padStart(4, '0')}`;
};
const journal = [];

function poser(cle, type, prefixe, { name, summary, body, data }) {
  const contenu = { name, summary, body: body.trim() };
  const donnees = { cle, statut: 'validé', validation: VALIDATION, ...data };
  let e = parCle.get(cle);
  if (!e) {
    e = { id: suivant(doc.entities, prefixe), type, slug: null, status: 'canon', disclosure: 'public', created_at: NOW };
    doc.entities.push(e);
    parId.set(e.id, e);
    parCle.set(cle, e);
  } else if (JSON.stringify([e.name, e.summary, e.body, e.data]) === JSON.stringify([...Object.values(contenu), donnees])) {
    return e;
  }
  const { id, type: t, slug, status, disclosure, created_at } = e;
  Object.assign(e, { id, type: t, ...contenu, slug, data: donnees, status, disclosure, created_at, updated_at: NOW });
  journal.push(`${e.id} ${name}`);
  return e;
}

function lien(de, vers, label) {
  if (!parId.has(vers)) echec(`${vers} absent (lien depuis ${de})`);
  const deja = doc.relations.find((r) => r.from_id === de && r.to_id === vers && r.rel_type === 'lie-a');
  if (deja) return;
  const id = suivant(doc.relations, 'lnk');
  doc.relations.push({ id, rel_type: 'lie-a', from_id: de, to_id: vers, start_year: null, end_year: null, label, data: { statut: 'validé', demande: DEMANDE }, source_id: null, status: 'canon' });
  journal.push(`${id} ${de} → ${vers}`);
}

const ensemble = poser('seve-de-roche', 'concept', 'con', ENSEMBLE);
for (const [vers, label] of ENSEMBLE.liens) lien(ensemble.id, vers, label);
for (const m of MILIEUX) {
  const milieu = poser(m.cle, 'concept', 'con', { ...m, data: { nature: 'milieu', ...m.data } });
  if (m.data.region_ilthara) lien(milieu.id, ensemble.id, 'un des milieux où la roche nourrit');
  for (const [vers, label] of m.liens) lien(milieu.id, vers, label);
  for (const e of m.especes) {
    const espece = poser(e.cle, 'espece', 'esp', e);
    lien(espece.id, milieu.id, e.regne_dit);
  }
  for (const [de, vers, label] of m.chaine) lien(parCle.has(de) ? parCle.get(de).id : de, parCle.has(vers) ? parCle.get(vers).id : vers, label);
}

const rapport = core.getConsistencyReport(core.mergeGraph(doc, {}));
if (rapport.counts.erreur) {
  rapport.issues.filter((x) => x.severity === 'erreur').slice(0, 10).forEach((x) => console.error('  ', x.message));
  echec(`${rapport.counts.erreur} erreur(s) de cohérence`);
}
const avant = JSON.parse(brut);
for (const type of ['entities', 'relations']) {
  const apres = new Map(doc[type].map((e) => [e.id, JSON.stringify(e)]));
  const touche = avant[type].filter((e) => !(e.data && e.data.cle && parCle.has(e.data.cle)) && apres.get(e.id) !== JSON.stringify(e));
  if (touche.length) echec(`fiche existante modifiée : ${touche[0].id}`);
}
journal.forEach((j) => console.log(`  ${j}`));
console.log(`${journal.length} écritures ; cohérence : ${rapport.counts.erreur} erreur, ${rapport.counts.avert} avert.`);
if (ESSAI || !journal.length) process.exit(0);
if (fs.readFileSync(BASE, 'utf8') !== brut) echec('data/kg-base.json a changé pendant le calcul');
doc._meta.updated_at = NOW;
fs.writeFileSync(BASE, `${JSON.stringify(doc, null, 2)}\n`);
console.log(`✓ écrit (${doc.entities.length} entités). Ensuite : npm run kg:db`);
