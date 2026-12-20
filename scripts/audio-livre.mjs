/* =========================================================================
   scripts/audio-livre.mjs — construit le « livre audio » du site.
   1. Lit les données du site (d-meta, d-pitches, d-qa, d-plus, d-metier, d-parcoeur)
   2. Écrit les narrations à synthétiser (jobs JSON pour kyutai_batch.py)
   3. Écrit assets/d-livre.js : le manifeste des chapitres (réutilisé par audio.html)
   Usage : node scripts/audio-livre.mjs [chemin/jobs.json]
   ========================================================================= */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const jobsPath = process.argv[2] || "/tmp/jobs_livre.json";

const win = {};
for (const f of ["d-meta.js", "d-pitches.js", "d-qa.js", "d-plus.js", "d-metier.js", "d-parcoeur.js"]) {
  new Function("window", fs.readFileSync(path.join(root, "assets", f), "utf8"))(win);
}
const P = win.PREP;
const C = win.PARCOEUR;

function clean(s) {
  return String(s)
    .replace(/<span[^>]*class=["'][^"']*todo[^"']*["'][^>]*>[\s\S]*?<\/span>/g, " à personnaliser ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, " et ").replace(/&#39;/g, "'")
    .replace(/&lt;=/g, " inférieur ou égal à ").replace(/&gt;=/g, " supérieur ou égal à ")
    .replace(/&lt;/g, " inférieur à ").replace(/&gt;/g, " supérieur à ")
    .replace(/&laquo;|&raquo;/g, " ")
    .replace(/≤/g, " inférieur ou égal à ").replace(/≥/g, " supérieur ou égal à ")
    .replace(/[«»"]/g, " ")
    .replace(/€/g, " euros").replace(/%/g, " pour cent").replace(/×/g, " fois ").replace(/→/g, " vers ").replace(/÷/g, " divisé par ")
    .replace(/1er\b/g, "premier")
    .replace(/\//g, " ")
    .replace(/\bjanv\./g, "janvier").replace(/\bfévr\./g, "février").replace(/\bavr\./g, "avril").replace(/\bjuill\./g, "juillet")
    .replace(/\bsept\./g, "septembre").replace(/\boct\./g, "octobre").replace(/\bnov\./g, "novembre").replace(/\bdéc\./g, "décembre")
    .replace(/(\d{4})\s*[–-]\s*(\d{4})/g, "$1 à $2")
    .replace(/(\d+)\s*[–-]\s*(\d+)/g, "de $1 à $2")
    .replace(/\s*[–—]\s*/g, ", ")
    .replace(/(\d+)\+\s*/g, "plus de $1 ")
    .replace(/(\d+)\s*s\b/g, "$1 secondes")
    .replace(/(\d+)\s*min\b/g, "$1 minutes")
    .replace(/\b1 secondes\b/g, "1 seconde").replace(/\b1 minutes\b/g, "1 minute")
    .replace(/\s*\+\s*/g, " puis ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .replace(/\s+/g, " ").trim();
}

/* ---------------- narrations inédites ---------------- */
const N = {};

N["n01-ouverture"] =
  "Bienvenue dans la version audio complète de la préparation à l'entretien QA Agile Front Épargne chez BforBank. " +
  "Ce fichier est fait pour être écouté sans le site : tout ce qui se dit à voix haute y est, dans l'ordre de l'entretien. " +
  "Vous allez entendre, dans l'ordre : les six règles d'or ; le déroulé de l'entretien ; ma présentation, le tour de table et l'introduction d'une minute ; deux focus de mission — Accor pour le mobile, BRED pour la banque, le SQL et l'IA ; Oodrive et les autres missions ; la conclusion ; " +
  "les quarante-trois questions-réponses, regroupées par thème ; mes questions à poser au client ; le métier de l'épargne et BforBank ; les chiffres à connaître et les formules de secours ; les pièges à éviter ; la checklist de la veille et du jour J ; et le mémo en six lignes. Bonne écoute.";

N["n02-regles"] = "Les six règles d'or. " + P.tldr.map((r, i) => {
  const ord = ["Un", "Deux", "Trois", "Quatre", "Cinq", "Six"][i] || (i + 1);
  return ord + " : " + clean(r.t).replace(/[.…]+$/, "") + ". " + clean(r.d);
}).join(" ");

N["n03-deroule"] = "Le déroulé de l'entretien, en six étapes. " + P.steps.map((s) => {
  let t = "Étape " + s.n + " : " + clean(s.title) + ", " + clean(s.dur) + ". " + clean(s.goal) + " ";
  if (s.say && s.n !== "01" && s.n !== "06") t += clean(s.say) + " ";
  return t;
}).join("") +
  "Les questions à poser sur le projet et les questions de fin sont détaillées plus loin, avec leurs réponses attendues. Les deux focus de mission sont au chapitre cinq pour Accor, et au chapitre six pour BRED.";

const THEMES = [
  ["mobile", "Tests mobiles", "Quatre questions."],
  ["recette", "Recette et méthodologie", "Neuf questions."],
  ["anomalies", "Anomalies, API et données", "Six questions."],
  ["situations", "Mises en situation", "Sept questions."],
  ["ia", "IA, équipe et métier", "Onze questions."],
  ["carriere", "Motivation et posture", "Six questions."]
];
N["n09-intro"] =
  "Les quarante-trois questions-réponses, regroupées par thème : tests mobiles ; recette et méthodologie ; anomalies, API et données ; mises en situation ; IA, équipe et métier ; motivation et posture. " +
  "Pour chaque question : l'énoncé, la réponse courte, les points à dérouler, l'exemple vécu et le piège à éviter.";
for (const [id, label, count] of THEMES) N["n09-" + id] = "Thème : " + label + ". " + count;

N["n10-intro"] =
  "Mes questions à poser au client, en cinq familles : la squad et l'organisation ; le produit et la roadmap ; les tests et l'outillage ; la coordination et la communauté ; le cadre de la mission. " +
  "Pour chaque question, ce que la réponse m'apprend.";
N["n11-intro"] = "Le métier de l'épargne et BforBank : l'entreprise, les produits et les taux, puis les règles de gestion à tester.";

N["n12-chiffres"] =
  "Les quatorze chiffres à connaître, vérifiés le dix-neuf décembre deux mille vingt-six. " +
  C.chiffres.map((c) => c[0] + " : " + clean(c[1]).replace("ta carrière", "ma carrière").replace(/[.…]+$/, "") + ". " + clean(c[2]) + ".").join(" ") +
  " Les cinq formules de secours. " + C.formules.map((f) => clean(f.k) + " : " + clean(f.p)).join(" ");

N["n13-pieges"] = "Les pièges à éviter, du plus coûteux au moins grave. " +
  P.checklist.pieges.map((p) => clean(p.t).replace(/[.…]+$/, "") + " : " + clean(p.d)).join(" ");

N["n14-checklist"] = "La checklist de la veille. " + P.checklist.j1.map((x, i) => (i + 1) + ". " + clean(x)).join(" ") +
  " La checklist du jour J. " + P.checklist.jourJ.map((x, i) => (i + 1) + ". " + clean(x)).join(" ");

N["n21-cloture"] =
  "Fin de la version audio complète. Les chiffres cités — plafonds, taux, dates — ont été vérifiés le dix-neuf décembre deux mille vingt-six. Les taux réglementés changent au premier février et au premier août : vérifiez-les la veille. Bon entretien.";

/* ---------------- chapitres ---------------- */
const A = (name) => "assets/audio/" + name + ".mp3";       // audio existant
const Q = (id) => A("qa-" + id.replace(/^q-/, ""));        // audio d'une réponse
const NARR = (key) => "assets/audio/livre/" + key + ".mp3"; // narration inédite
const qaByTheme = (t) => P.qa.filter((q) => q.theme === t).map((q) => Q(q.id));

const chapters = [
  { num: "01", id: "01-ouverture", title: "Ouverture — comment écouter", parts: [NARR("n01-ouverture")] },
  { num: "02", id: "02-regles", title: "Les six règles d'or", parts: [NARR("n02-regles")] },
  { num: "03", id: "03-deroule", title: "Le déroulé de l'entretien", parts: [NARR("n03-deroule")] },
  { num: "04", id: "04-presentation", title: "Ma présentation — tour de table et introduction", parts: [A("pitch-tour"), A("pitch-intro")] },
  { num: "05", id: "05-accor", title: "Focus Accor — le mobile et le multi-devises", parts: [A("pitch-accor")] },
  { num: "06", id: "06-bred", title: "Focus BRED — la banque, le SQL, l'IA", parts: [A("pitch-bred")] },
  { num: "07", id: "07-oodrive", title: "Oodrive et les autres missions", parts: [A("pitch-oodrive"), A("pitch-autres")] },
  { num: "08", id: "08-conclusion", title: "Conclusion et questions finales", parts: [A("pitch-conclusion")] },
  { num: "09", id: "09-qr-mobile", title: "Questions / réponses — tests mobiles (4)", parts: [NARR("n09-intro"), NARR("n09-mobile"), ...qaByTheme("mobile")] },
  { num: "10", id: "10-qr-recette", title: "Questions / réponses — recette et méthodologie (9)", parts: [NARR("n09-recette"), ...qaByTheme("recette")] },
  { num: "11", id: "11-qr-anomalies", title: "Questions / réponses — anomalies, API et données (6)", parts: [NARR("n09-anomalies"), ...qaByTheme("anomalies")] },
  { num: "12", id: "12-qr-situations", title: "Questions / réponses — mises en situation (7)", parts: [NARR("n09-situations"), ...qaByTheme("situations")] },
  { num: "13", id: "13-qr-ia", title: "Questions / réponses — IA, équipe et métier (11)", parts: [NARR("n09-ia"), ...qaByTheme("ia")] },
  { num: "14", id: "14-qr-posture", title: "Questions / réponses — motivation et posture (6)", parts: [NARR("n09-carriere"), ...qaByTheme("carriere")] },
  { num: "15", id: "15-questions-poser", title: "Mes questions à poser au client", parts: [NARR("n10-intro"), A("ask-g1"), A("ask-g2"), A("ask-g3"), A("ask-g4"), A("ask-g5"), A("ask-projet"), A("ask-fin")] },
  { num: "16", id: "16-epargne", title: "L'épargne et BforBank", parts: [NARR("n11-intro"), A("epargne-bforbank"), A("epargne-produits"), A("epargne-regles")] },
  { num: "17", id: "17-chiffres", title: "Les chiffres à connaître et les formules de secours", parts: [NARR("n12-chiffres")] },
  { num: "18", id: "18-pieges", title: "Les pièges à éviter", parts: [NARR("n13-pieges")] },
  { num: "19", id: "19-checklist", title: "La checklist de la veille et du jour J", parts: [NARR("n14-checklist")] },
  { num: "20", id: "20-memo", title: "Le mémo — six lignes", parts: [A("memo")] },
  { num: "21", id: "21-cloture", title: "Clôture", parts: [NARR("n21-cloture")] }
];

/* ---------------- sorties ---------------- */
const jobs = Object.entries(N).map(([id, text]) => ({ id, text: clean(text) }));
fs.writeFileSync(jobsPath, JSON.stringify(jobs, null, 1));

const manifest = {
  generated: "2026-12-20",
  voice: "Kyutai TTS 1.6B (fr, voix developpeuse-3)",
  chapters: chapters.map((c) => ({ num: c.num, id: c.id, title: c.title, file: "assets/audio/livre/" + c.id + ".mp3", parts: c.parts }))
};
fs.writeFileSync(path.join(root, "assets", "d-livre.js"), "window.LIVRE = " + JSON.stringify(manifest, null, 1) + ";\n");

console.log("chapitres :", chapters.length, "| narrations :", jobs.length, "| parties :", chapters.reduce((n, c) => n + c.parts.length, 0));
console.log("jobs ->", jobsPath);
