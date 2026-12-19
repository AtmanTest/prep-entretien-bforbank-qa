#!/usr/bin/env node
/* Validation du contenu de la fiche de préparation.
   Vérifie les invariants éditoriaux : chaque exigence de la fiche de poste a
   une ligne de mapping, chaque mapping pointe vers une question existante,
   chaque question a accroche / puces / exemple / piège, etc.
   Usage : node scripts/validate.mjs  → exit 1 si une règle échoue. */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sandbox = { window: {} };
sandbox.self = sandbox.window;
vm.createContext(sandbox);
for (const f of ["d-meta.js", "d-pitches.js", "d-qa.js", "d-qa2.js", "d-metier.js", "d-placeholders.js"]) {
  vm.runInContext(readFileSync(join(root, "assets", f), "utf8"), sandbox, { filename: f });
}
const P = sandbox.window.PREP;

const errors = [];
const warn = [];
const check = (cond, msg) => { if (!cond) errors.push(msg); };

/* ---- méta ---- */
check(P.meta && P.meta.company && P.meta.updated, "meta : company/updated requis");

/* ---- thèmes ---- */
const themeIds = new Set();
for (const t of P.themes || []) {
  check(t.id && t.label, `theme invalide : ${JSON.stringify(t)}`);
  check(!themeIds.has(t.id), `theme dupliqué : ${t.id}`);
  themeIds.add(t.id);
}
check(themeIds.has("all"), "themes : l'entrée « all » est requise (filtre)");

/* ---- questions ---- */
check((P.qa || []).length >= 35, `qa : ${P.qa.length} questions, minimum 35 attendu`);
const ids = new Set();
for (const q of P.qa || []) {
  const at = `question ${q.id || "(sans id)"}`;
  check(q.id && !ids.has(q.id), `${at} : id manquant ou dupliqué`);
  ids.add(q.id);
  check(q.theme && themeIds.has(q.theme) && q.theme !== "all", `${at} : thème inconnu « ${q.theme} »`);
  check(typeof q.q === "string" && q.q.length > 12, `${at} : question trop courte`);
  check(typeof q.short === "string" && q.short.startsWith("«"), `${at} : l'accroche « short » doit démarrer par « `);
  check(Array.isArray(q.points) && q.points.length >= 4, `${at} : au moins 4 puces attendues`);
  check(typeof q.example === "string" && q.example.length > 10, `${at} : exemple vécu manquant`);
  check(typeof q.trap === "string" && q.trap.length > 10, `${at} : piège manquant`);
}
for (const t of themeIds) {
  if (t === "all") continue;
  const n = (P.qa || []).filter(q => q.theme === t).length;
  check(n > 0, `theme « ${t} » sans aucune question`);
  if (n < 3) warn.push(`theme « ${t} » : ${n} question(s) seulement`);
}

/* ---- mapping fiche de poste ---- */
check((P.mapping || []).length >= 25, `mapping : ${P.mapping.length} lignes, 25 attendues minimum`);
const levels = new Set();
for (const m of P.mapping || []) {
  const at = `mapping « ${(m.req || "").slice(0, 40)}… »`;
  check(m.req && m.what && m.proof, `${at} : req/what/proof requis`);
  check(["ok", "warn", "gap"].includes(m.level), `${at} : level doit être ok|warn|gap`);
  levels.add(m.level);
  check(m.qa && ids.has(m.qa), `${at} : lien qa « ${m.qa} » introuvable dans la banque`);
}
check(levels.has("ok") && levels.has("warn") && levels.has("gap"), "mapping : les trois statuts (ok/warn/gap) doivent être utilisés — pas d'euphémisme");

/* ---- questions à poser ---- */
let askN = 0;
for (const g of P.ask || []) {
  for (const it of g.items || []) {
    askN++;
    check(it.q && it.why, `question à poser sans « why » : ${(it.q || "").slice(0, 40)}`);
  }
}
check(askN >= 15 && askN <= 22, `questions à poser : ${askN}, viser 15 à 22`);

/* ---- pitchs ---- */
check((P.pitches || []).length >= 4, "pitchs : au moins 4 onglets attendus");
for (const p of P.pitches || []) {
  check(p.id && p.tab && p.dur && (p.blocks || []).length > 0, `pitch ${p.id || "?"} incomplet`);
}

/* ---- métier ---- */
check((P.epargne?.products || []).length >= 4, "epargne.products : 4 produits minimum");
check((P.epargne?.regles || []).length >= 6, "epargne.regles : 6 règles de gestion minimum");
check((P.epargne?.glossaire || []).length >= 8, "epargne.glossaire : 8 entrées minimum");
check((P.epargne?.bforbank || []).length >= 4, "epargne.bforbank : 4 faits minimum");

/* ---- placeholders ✎ ---- */
const todoIds = new Set();
for (const t of P.todos || []) {
  check(t.id && !todoIds.has(t.id), `todo dupliqué ou sans id : ${t.id}`);
  todoIds.add(t.id);
  check(t.label && t.hint && t.where, `todo ${t.id} : label/hint/where requis`);
}
check((P.todos || []).length >= 6, "todos : au moins 6 champs à personnaliser");

/* ---- checklist ---- */
check((P.checklist?.j1 || []).length >= 5, "checklist.j1 : 5 items minimum");
check((P.checklist?.jourJ || []).length >= 5, "checklist.jourJ : 5 items minimum");
check((P.checklist?.pieges || []).length >= 8, "pieges : 8 pièges minimum");
check((P.checklist?.memo || []).length >= 6, "memo : 6 lignes minimum");

/* ---- rapport ---- */
const n = (arr) => (arr || []).length;
console.log(`Collections : ${n(P.qa)} questions (${[...themeIds].filter(t => t !== "all").join(", ")}) · ${n(P.mapping)} lignes de mapping · ${askN} questions à poser · ${n(P.pitches)} pitchs · ${n(P.epargne?.products)} produits · ${n(P.epargne?.regles)} règles · ${n(P.todos)} champs ✎ · ${n(P.steps)} étapes · ${n(P.tldr)} règles d'or`);
for (const w of warn) console.warn(`⚠  ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`✗  ${e}`);
  console.error(`\n${errors.length} erreur(s) de contenu.`);
  process.exit(1);
}
console.log("✓ Contenu valide : mapping complet et relié, réponses complètes, invariants respectés.");
