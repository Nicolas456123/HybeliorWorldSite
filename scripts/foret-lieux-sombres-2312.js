#!/usr/bin/env node
/**
 * Demande Studio d8d6ba7a6 (volet diversite-monde), 2026-12-23 : la forêt de Warenthor et cinq lieux sombres.
 *
 * Montrés en images le 23/12/2026, acceptés le soir même par l'auteur (« Parfait exactement ce que je
 * pensais »), hauteurs de la forêt comprises (« C’est carrément validé », planche de la marche vers les géants). Écrit : six concepts de milieu, leurs fiches d'espèce, leurs liens, et le champ
 * `data.famille` des quinze milieux déjà acceptés. Aucune autre fiche existante n'est retouchée.
 * Idempotent (clé `data.cle`) ; `--essai` montre sans écrire.
 * Usage : node scripts/foret-lieux-sombres-2312.js [--essai]   puis   npm run kg:db
 */
'use strict';
const fs = require('fs');
const path = require('path');
const core = require('../lib/kg-core');

const BASE = path.join(__dirname, '..', 'data', 'kg-base.json');
const ESSAI = process.argv.includes('--essai');
const NOW = '2026-12-23T23:00:00.000Z';
const DEMANDE = 'd8d6ba7a6';
const VALIDATION = { date: '2026-12-23', par: 'auteur', texte: 'Parfait exactement ce que je pensais. Tu es dans le bon chemin.', demande: DEMANDE };
const { MILIEUX, FAMILLES } = require('./foret-lieux-sombres-2312.data.js');
/* esp-0165 et les liens jusqu'à lnk-10214 sont pris par la fiche des Sohrevi, proposée dans une autre branche. */
const RESERVES = { esp: 165, lnk: 10214 };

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
  }, RESERVES[prefixe] || 0);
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

const ensemble = parCle.get('seve-de-roche');
if (!ensemble) echec('la sève de roche manque : jouer d’abord ecosystemes-2312.js');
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

for (const [id, famille] of Object.entries(FAMILLES)) {
  const e = parId.get(id);
  if (!e || e.data.nature !== 'milieu') echec(`${id} n'est pas un milieu`);
  if (e.data.famille === famille) continue;
  e.data.famille = famille;
  e.updated_at = NOW;
  journal.push(`${id} famille : ${famille}`);
}

const rapport = core.getConsistencyReport(core.mergeGraph(doc, {}));
if (rapport.counts.erreur) {
  rapport.issues.filter((x) => x.severity === 'erreur').slice(0, 10).forEach((x) => console.error('  ', x.message));
  echec(`${rapport.counts.erreur} erreur(s) de cohérence`);
}
const avant = JSON.parse(brut);
for (const type of ['entities', 'relations']) {
  const apres = new Map(doc[type].map((e) => [e.id, JSON.stringify(e)]));
  const touche = avant[type].filter((e) => !FAMILLES[e.id] && apres.get(e.id) !== JSON.stringify(e));
  if (touche.length) echec(`fiche existante modifiée : ${touche[0].id}`);
}
journal.forEach((j) => console.log(`  ${j}`));
console.log(`${journal.length} écritures ; cohérence : ${rapport.counts.erreur} erreur, ${rapport.counts.avert} avert.`);
if (ESSAI || !journal.length) process.exit(0);
if (fs.readFileSync(BASE, 'utf8') !== brut) echec('data/kg-base.json a changé pendant le calcul');
doc._meta.updated_at = NOW;
fs.writeFileSync(BASE, `${JSON.stringify(doc, null, 2)}\n`);
console.log(`✓ écrit (${doc.entities.length} entités). Ensuite : npm run kg:db`);
