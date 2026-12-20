#!/usr/bin/env node
/* Validation du contenu du dossier — zéro dépendance, à lancer avec `node scripts/validate.mjs` */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const warnings = [];
const fail = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

/* --- charger les données comme le navigateur --- */
const win = {};
win.PREP = {};
const dataFiles = ["d-meta.js", "d-pitches.js", "d-qa.js", "d-plus.js", "d-metier.js"];
for (const f of dataFiles) {
  const p = path.join(root, "assets", f);
  if (!fs.existsSync(p)) { fail("fichier de données manquant : assets/" + f); continue; }
  try { new Function("window", fs.readFileSync(p, "utf8"))(win); }
  catch (e) { fail("assets/" + f + " ne s'exécute pas : " + e.message); }
}
const P = win.PREP;

/* --- collections présentes --- */
for (const k of ["meta", "tldr", "steps", "mapping", "pitches", "qa", "ask", "epargne", "checklist", "facts"]) {
  if (!P[k]) fail("collection manquante dans PREP : " + k);
}
if (!Array.isArray(P.qa)) P.qa = [];

/* --- questions --- */
const validThemes = new Set((P.themes || []).map((t) => t.id));
const seen = new Set();
const required = ["id", "theme", "q", "short", "points", "example", "trap"];
P.qa.forEach((q, i) => {
  const tag = q.id || ("qa[" + i + "]");
  if (seen.has(q.id)) fail("id de question en double : " + q.id);
  seen.add(q.id);
  for (const f of required) if (!q[f] || (Array.isArray(q[f]) && !q[f].length)) fail(tag + " : champ manquant " + f);
  if (!validThemes.has(q.theme)) fail(tag + " : thème inconnu " + q.theme);
  if (q.points && q.points.length < 3) warn(tag + " : moins de 3 points");
  if (q.short && q.short.length > 420) warn(tag + " : accroche longue (" + q.short.length + " caractères)");
});

/* --- mapping --- */
P.mapping.forEach((m, i) => {
  if (!m.qa) return;
  if (!seen.has(m.qa)) fail("mapping[" + i + "] pointe vers une question inexistante : " + m.qa);
  if (!["ok", "warn", "gap"].includes(m.level)) fail("mapping[" + i + "] statut invalide : " + m.level);
});

/* --- pitchs --- */
(P.pitches || []).forEach((p) => {
  if (!p.id || !p.blocks || !p.blocks.length) fail("pitch incomplet : " + (p.id || p.tab));
});

/* --- placeholders ✎ et libellés --- */
let nTodo = 0;
for (const f of dataFiles) {
  const p = path.join(root, "assets", f);
  if (fs.existsSync(p)) nTodo += (fs.readFileSync(p, "utf8").match(/class=['"]todo['"]/g) || []).length;
}
const labels = Object.keys(P.todoLabels || {}).length;
if (labels && labels !== nTodo) warn("todoLabels : " + labels + " libellés pour " + nTodo + " mentions ✎ dans les données");

/* --- sections et scripts dans index.html --- */
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
for (const id of ["deroule", "poste", "pitchs", "questions", "poser", "epargne", "completer", "entrainement", "checklist"]) {
  if (!html.includes('id="' + id + '"')) fail("section absente de index.html : #" + id);
}
for (const src of [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1])) {
  if (!fs.existsSync(path.join(root, src))) fail("script absent : " + src);
}
const sw = fs.existsSync(path.join(root, "sw.js")) ? fs.readFileSync(path.join(root, "sw.js"), "utf8") : "";
for (const m of sw.matchAll(/"\.\/([^"]+)"/g)) {
  const rel = m[1];
  if (rel.startsWith(".")) continue;
  const p = path.join(root, rel === "" ? "index.html" : rel);
  if (rel === "" || fs.existsSync(p)) continue;
  // les entrées du cache pointent vers index.html quand la racine n'a pas d'extension
  if (rel === "index.html") { if (!fs.existsSync(path.join(root, "index.html"))) fail("sw.js : index.html absent"); continue; }
  if (!fs.existsSync(p)) fail("sw.js référence un fichier absent : " + rel);
}

/* --- page « Par cœur » : références, cohérence des liens vers la fiche --- */
const pcPath = path.join(root, "parcoeur.html");
if (fs.existsSync(pcPath)) {
  const ph = fs.readFileSync(pcPath, "utf8");
  for (const src of [...ph.matchAll(/(?:src|href)="([^"#]+)"/g)].map((m) => m[1])) {
    if (/^https?:/.test(src)) continue;
    if (!fs.existsSync(path.join(root, src))) fail("parcoeur.html référence un fichier absent : " + src);
  }
  const win3 = {};
  try { new Function("window", fs.readFileSync(path.join(root, "assets/d-parcoeur.js"), "utf8"))(win3); }
  catch (e) { fail("assets/d-parcoeur.js ne s'exécute pas : " + e.message); }
  const C = win3.PARCOEUR || {};
  const qaIds = new Set((P.qa || []).map((q) => q.id));
  (C.answers || []).forEach((a) => {
    if (!a.q || !Array.isArray(a.say) || a.say.length < 2) fail("par cœur : réponse incomplète " + a.id);
    if (!Array.isArray(a.keys) || a.keys.length < 2) fail("par cœur : mots-clés manquants " + a.id);
    if (a.ref && !qaIds.has(a.ref)) fail("par cœur : la réponse " + a.id + " pointe vers " + a.ref + " (inexistant dans la fiche)");
  });
  (C.scripts || []).forEach((s) => { if (!Array.isArray(s.lines) || s.lines.length < 3) fail("par cœur : script trop court " + s.id); });
  const audioIds = [...(C.scripts || []).map((s) => s.id), ...(C.answers || []).map((a) => a.id)];
  const audioDir = path.join(root, "assets/audio");
  if (fs.existsSync(audioDir)) {
    const audioFiles = fs.readdirSync(audioDir).filter((f) => f.endsWith(".mp3"));
    const missing = audioIds.filter((id) => !audioFiles.includes(id + ".mp3"));
    if (missing.length) fail("par cœur : audio manquant pour " + missing.join(", "));
    const orphans = audioFiles.filter((f) => !audioIds.includes(f.replace(/\.mp3$/, "")) && !/^(pitch-|ask-|qa-|epargne-|step-|memo)/.test(f));
    if (orphans.length) fail("par cœur : audio orphelin " + orphans.join(", "));
    console.log("Audio par cœur : " + audioFiles.length + " mp3");
  }
  /* audios de la présentation (pitchs, étapes, questions) */
  const presAudio = [
    ...(P.pitches || []).map((p) => "pitch-" + p.id + ".mp3"),
    "ask-projet.mp3", "ask-fin.mp3"
  ];
  (P.steps || []).forEach((s) => { if (s.audio) presAudio.push(s.audio.replace(/^assets\/audio\//, "")); });
  (P.qa || []).forEach((q) => presAudio.push("qa-" + q.id.replace(/^q-/, "") + ".mp3"));
  (P.ask || []).forEach((_, i) => presAudio.push("ask-g" + (i + 1) + ".mp3"));
  presAudio.push("epargne-bforbank.mp3", "epargne-produits.mp3", "epargne-regles.mp3", "memo.mp3");
  const missingPres = [...new Set(presAudio)].filter((f) => !fs.existsSync(path.join(root, "assets/audio", f)));
  if (missingPres.length) fail("présentation : audio manquant — " + missingPres.join(", "));
  console.log("Audio présentation : " + new Set(presAudio).size + " mp3");
  console.log("Par cœur : " + (C.scripts || []).length + " blocs · " + (C.answers || []).length + " réponses · " + (C.chiffres || []).length + " chiffres · " + (C.formules || []).length + " formules");
}

/* --- audio complet (livre audio) : chapitres et fichier intégral --- */
const audioPath = path.join(root, "audio.html");
if (fs.existsSync(audioPath)) {
  const ah = fs.readFileSync(audioPath, "utf8");
  for (const src of [...ah.matchAll(/(?:src|href)="([^"#]+)"/g)].map((m) => m[1])) {
    if (/^https?:/.test(src)) continue;
    if (!fs.existsSync(path.join(root, src))) fail("audio.html référence un fichier absent : " + src);
  }
  const lraw = fs.readFileSync(path.join(root, "assets/d-livre.js"), "utf8");
  const L = JSON.parse(lraw.slice(lraw.indexOf("{"), lraw.lastIndexOf("}") + 1));
  (L.chapters || []).forEach((c) => {
    if (!fs.existsSync(path.join(root, c.file))) fail("livre audio : chapitre absent " + c.file);
    (c.parts || []).forEach((p) => { if (!fs.existsSync(path.join(root, p))) fail("livre audio : partie absente " + p); });
  });
  if (!L.full || !fs.existsSync(path.join(root, L.full.file))) fail("livre audio : fichier intégral absent");
  console.log("Livre audio : " + (L.chapters || []).length + " chapitres · " + Math.round((L.full ? L.full.dur : 0) / 60) + " min · " + ((L.chapters || []).length ? "OK" : "?"));
}

/* --- démo E2E : fichiers référencés et captures présentes --- */
const demoPath = path.join(root, "demo.html");
if (fs.existsSync(demoPath)) {
  const dh = fs.readFileSync(demoPath, "utf8");
  for (const src of [...dh.matchAll(/(?:src|href)="([^"#]+)"/g)].map((m) => m[1])) {
    if (/^https?:/.test(src) || src.startsWith("mailto:")) continue;
    if (!fs.existsSync(path.join(root, src))) fail("demo.html référence un fichier absent : " + src);
  }
  const win2 = {};
  try { new Function("window", fs.readFileSync(path.join(root, "assets/demo-data.js"), "utf8"))(win2); }
  catch (e) { fail("assets/demo-data.js ne s'exécute pas : " + e.message); }
  const DD = win2.DEMO || {};
  const imgs = new Set();
  ["accor", "bfor"].forEach((k) => ((DD[k] || {}).screens || []).forEach((s) => imgs.add(s.file)));
  ["accor", "bfor"].forEach((k) => ((DD[k] || {}).bugs || []).forEach((bg) => (bg.evidence || []).forEach((e) => imgs.add(e))));
  for (const img of imgs) if (!fs.existsSync(path.join(root, img))) fail("démo : capture absente " + img);
  const nCases = ((DD.accor || {}).cases || []).length + ((DD.bfor || {}).cases || []).length;
  const nBugs = ((DD.accor || {}).bugs || []).length + ((DD.bfor || {}).bugs || []).length;
  const nScen = (DD.mock || {}).scenarios ? DD.mock.scenarios.length : 0;
  const nReq = (DD.postman || {}).requests ? DD.postman.requests.length : 0;
  console.log("Démo E2E : " + nCases + " cas de test · " + nBugs + " bugs · " + nScen + " mocks · " + nReq + " requêtes Postman · " + imgs.size + " captures");
}

/* --- résumé --- */
const count = (a) => (a ? a.length : 0);
const byTheme = {};
P.qa.forEach((q) => { byTheme[q.theme] = (byTheme[q.theme] || 0) + 1; });
console.log("Contenu : " + count(P.steps) + " étapes · " + count(P.mapping) + " lignes de mapping · " + count(P.pitches) + " pitchs · " + count(P.qa) + " questions · " + count(P.facts) + " faits vérifiés · " + nTodo + " mentions ✎");
console.log("Questions par thème : " + Object.entries(byTheme).map(([k, v]) => k + "=" + v).join(" · "));
if (warnings.length) { console.log("\nAvertissements (" + warnings.length + ") :"); warnings.forEach((w) => console.log("  · " + w)); }
if (errors.length) { console.error("\nErreurs (" + errors.length + ") :"); errors.forEach((e) => console.error("  ✗ " + e)); process.exit(1); }
console.log("\n✓ Validation OK");
