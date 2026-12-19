# Entretien BforBank — QA Agile Front Épargne (v2)

Fiche de préparation interactive pour l'entretien **QA Agile Front Épargne** (tribe Épargne & Investissements, squad Front Épargne, groupe Crédit Agricole).

Elle remplace et complète la préparation commerciale d'origine : mêmes questions déjà posées chez BforBank, mais des réponses rédigées, ancrées sur le CV, une lecture exigence par exigence de la fiche de poste, les règles du métier de l'épargne vérifiées et datées, et des outils pour s'entraîner.

**GitHub Pages :** https://atmantest.github.io/prep-entretien-bforbank-qa/

## Nouveautés de la v2

| Sujet | v1 | v2 |
|---|---|---|
| Questions / réponses | 30 | **43** dont 7 mises en situation (« comment testeriez-vous la souscription à un Livret A, un versement, une clôture, les intérêts par quinzaine, une push, une TNR, une migration ? ») et 6 sur la motivation et la posture |
| Faits vérifiés | une note en bas de section | **tableau de 14 faits** : valeur, source, date, fraîcheur (stable / à revérifier) |
| ✎ à personnaliser | à modifier dans le code | **section 07 « Complète ton dossier »** : un champ par info, remplacement en direct sur tout le site, sauvegarde locale, export JSON |
| Entraînement | flashcards aléatoires | **répétition espacée** (boîtes de Leitner 1–5, échéances par jour) + **examen blanc chronométré** (20 s ou 2 min par question, score du jour, enregistrement vocal local via `MediaRecorder`) |
| Thème | sombre | **clair / sombre** (bouton ☾) |
| Hors-ligne | non | **PWA** : `manifest.webmanifest` + service worker réseau-d'abord |
| Mémo | dans la page | **`memo.html` + PDF 2 pages** (`memo-entretien-bforbank-qa.pdf`), en plus du dossier complet |
| Contrôle qualité | vérifications manuelles | **`scripts/validate.mjs`** (zéro dépendance) : ids uniques, champs obligatoires, mapping → question existante, sections présentes, fichiers du service worker |
| Accessibilité | partielle | focus visibles, `prefers-reduced-motion`, contrastes AA sur les deux thèmes |

## Ce que contient le site

| Section | Contenu |
|---|---|
| Déroulé de l'entretien | 6 étapes avec timing, objectif, script, ce qu'ils évaluent, conseils de passage |
| Le poste décodé | La fiche de poste traduite en questions, reliée aux preuves du CV (statut : preuve acquise / à préparer / manque assumé) |
| Pitchs à l'oral | Tour de table, présentation 1 min, Accor 5 min (paiement multi-devises), BRED 5 min (SQL + IA), Oodrive, missions courtes, conclusion |
| Questions / réponses | 43 questions (déjà posées + probables + mises en situation) : accroche 20 s, points, exemple vécu, piège à éviter — filtrables et cherchables |
| Tes questions au client | 16 questions classées par thème, avec ce que la réponse apprend — cochables |
| Épargne & BforBank | Produits 2026 (taux, plafonds, fiscalité), règles de gestion à tester, **faits vérifiés**, glossaire express |
| Complète ton dossier | Éditeur des 14 mentions ✎ avec export JSON |
| Entraînement & examen | Flashcards en répétition espacée + examen blanc chronométré |
| Checklist & pièges | J-1, jour J, 10 pièges, mémo 6 lignes |

La progression (questions cochées, checklist, cartes, infos personnalisées, historique d'examen) est stockée dans le `localStorage` du navigateur ; rien n'est envoyé ailleurs.

## Arborescence

```
index.html                    page unique (structure des sections)
memo.html                     mémo imprimable (2 pages A4)
assets/style.css              design system (palette du CV : #102333, #12A594, #D98A1F) + impression
assets/style2.css             thème clair, examen, éditeur ✎, faits vérifiés, accessibilité
assets/d-meta.js              méta, règles d'or, déroulé, mapping fiche de poste
assets/d-pitches.js           pitchs à l'oral
assets/d-qa.js                30 questions/réponses + questions à poser
assets/d-plus.js              13 questions supplémentaires (mises en situation, posture), faits vérifiés, libellés ✎
assets/d-metier.js            fiche de poste, épargne & BforBank, checklist, mémo
assets/app.js                 rendu, navigation, recherche, progression, flashcards Leitner, examen, éditeur ✎
sw.js · manifest.webmanifest  hors-ligne (PWA)
scripts/validate.mjs          validation du contenu (node scripts/validate.mjs)
favicon.svg · .nojekyll
entretien-bforbank-qa.pdf     dossier complet imprimable
memo-entretien-bforbank-qa.pdf  mémo recto-verso
assets/preview.png            capture d'écran (README)
```

Aucune dépendance, aucun build. Ouvrir `index.html` dans un navigateur suffit ; pour tester en local :

```bash
python3 -m http.server 8080     # puis http://localhost:8080
node scripts/validate.mjs       # contrôle du contenu
```

## Les mentions « à personnaliser »

Les 14 éléments marqués `✎` sont regroupés en section 07 (et restent visibles dans le texte tant qu'ils ne sont pas remplis) :

- réussites chiffrées Accor et BRED (problème → action → résultat) ;
- temps gagné grâce à l'IA, taille des squads, nombre de scénarios / campagnes ;
- un cas vécu où tu as challengé un PO ou un BA ;
- un bug qui t'a échappé (vraie leçon) ;
- ta banque au quotidien et ce que tu as retenu du parcours BforBank ;
- le TJM ou la fourchette annoncés par ton agent.

Tu peux les saisir directement dans le site (section 07) — ils remplacent la mention partout, restent dans ce navigateur, et « Exporter mes réponses » produit un JSON à figer dans les fichiers de données si tu veux les conserver.

## Sources et vérifications (19 décembre 2026)

- Fiche de poste `Fiche de poste - QA Agile Front Epargne.pdf`
- CV `CV Thasin Jahangir 2026 - update.pdf`
- Préparation commerciale `BforBank_Preparation_entretien_TJR.pdf` (Harington) — trame de départ
- `bforbank.com` (pages Livret A, LDDS, Livret Bfor+, épargne) — produits et offres en cours
- `economie.gouv.fr`, `service-public.fr`, `banque-france.fr`, `info.gouv.fr` — taux au 1er août 2026 (Livret A et LDDS 1,7 %, LEP 2,5 %, CEL 1,0 %), plafonds, barème RFR du LEP 2026 (23 028 € pour 1 part)

Les taux réglementés de l'épargne sont révisés au 1er février et au 1er août : vérifie-les la veille de l'entretien. Le tableau « Faits vérifiés » de la section 06 donne la source et la date de chaque chiffre.
