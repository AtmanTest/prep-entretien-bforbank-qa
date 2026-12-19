# Entretien BforBank — QA Agile Front Épargne

Fiche de préparation interactive pour l'entretien **QA Agile Front Épargne** (tribe Épargne & Investissements, squad Front Épargne, groupe Crédit Agricole).

Elle remplace et complète la préparation commerciale d'origine : mêmes questions déjà posées chez BforBank, mais des réponses rédigées, ancrées sur le CV, une lecture exigence par exigence de la fiche de poste, les règles du métier de l'épargne vérifiées, et un mode d'entraînement.

**GitHub Pages :** https://atmantest.github.io/prep-entretien-bforbank-qa/

## Ce que contient le site

| Section | Contenu |
|---|---|
| Déroulé de l'entretien | 6 étapes avec timing, objectif, script, ce qu'ils évaluent, conseils de passage |
| Le poste décodé | La fiche de poste traduite en questions, reliée aux preuves du CV (statut : preuve acquise / à préparer / manque assumé) |
| Pitchs à l'oral | Tour de table, présentation 1 min, Accor 5 min (paiement multi-devises), BRED 5 min (SQL + IA), Oodrive, missions courtes, conclusion |
| Questions / réponses | 27 questions (déjà posées chez BforBank + probables) : accroche 20 s, points, exemple vécu, piège à éviter — filtrables et cherchables |
| Tes questions au client | 15 questions classées par thème, avec ce que la réponse apprend — cochables |
| Épargne & BforBank | Produits 2026 (taux, plafonds, fiscalité), règles de gestion à tester, glossaire express |
| Entraînement | Flashcards aléatoires par thème, avec suivi « à revoir » / « je maîtrise » |
| Checklist & pièges | J-1, jour J, 10 pièges, mémo 6 lignes |

La progression (questions cochées, checklist, cartes maîtrisées) est stockée dans le `localStorage` du navigateur ; rien n'est envoyé ailleurs.

## Arborescence

```
index.html              page unique (structure des sections)
assets/style.css        design system (palette du CV : #102333, #12A594, #D98A1F) + impression
assets/d-meta.js        méta, règles d'or, déroulé, mapping fiche de poste
assets/d-pitches.js     pitchs à l'oral
assets/d-qa.js          questions/réponses + questions à poser
assets/d-metier.js      fiche de poste, épargne & BforBank, checklist, mémo
assets/app.js           rendu, navigation, recherche, progression, flashcards
favicon.svg
.nojekyll               pour GitHub Pages
entretien-bforbank-qa.pdf  version imprimable complète (générée depuis le site)
assets/preview.png      capture d'écran (README)
```

Aucune dépendance, aucun build. Ouvrir `index.html` dans un navigateur suffit ; pour tester en local avec le HTTPS des liens relatifs :

```bash
python3 -m http.server 8080
# puis http://localhost:8080
```

## Les mentions « à personnaliser »

Les éléments marqués `✎` dans le site sont volontairement laissés à ta main :

- tes réussites chiffrées (Accor, BRED) en trois phrases ;
- le temps gagné grâce à l'IA, en heures ou en pourcentage ;
- le nombre de personnes dans tes squads ;
- un cas vécu où tu as challengé un PO / BA ;
- ta banque au quotidien et ce que tu as retenu du parcours BforBank.

Tant qu'ils sont là, ils restent visibles — il n'y a rien à inventer : remplace par tes souvenirs réels.

## Sources et vérifications (19 décembre 2026)

- Fiche de poste `Fiche de poste - QA Agile Front Epargne.pdf`
- CV `CV Thasin Jahangir 2026 - update.pdf`
- Préparation commerciale `BforBank_Preparation_entretien_TJR.pdf` (Harington) — trame de départ
- `bforbank.com` (pages Livret A, LDDS, Livret Bfor+, épargne) — produits et offres en cours
- `economie.gouv.fr`, `service-public.fr`, `banque-france.fr` — taux au 1er août 2026 (Livret A et LDDS 1,7 %, LEP 2,5 %, CEL 1,0 %), plafonds, barème RFR du LEP 2026 (23 028 € pour 1 part)

Les taux réglementés de l'épargne sont révisés au 1er février et au 1er août : vérifie-les la veille de l'entretien.
