# Entretien BforBank — QA Agile Front Épargne (v2)

Fiche de préparation interactive pour l'entretien **QA Agile Front Épargne** (tribe Épargne & Investissements, squad Front Épargne, groupe Crédit Agricole).

Elle remplace et complète la préparation commerciale d'origine : mêmes questions déjà posées chez BforBank, mais des réponses rédigées, ancrées sur le CV, une lecture exigence par exigence de la fiche de poste, les règles du métier de l'épargne vérifiées et datées, et des outils pour s'entraîner.

**GitHub Pages :** https://atmantest.github.io/prep-entretien-bforbank-qa/
**Par cœur — à réciter :** https://atmantest.github.io/prep-entretien-bforbank-qa/parcoeur.html
**Démo E2E (Accor & BforBank · Charles Proxy · Postman) :** https://atmantest.github.io/prep-entretien-bforbank-qa/demo.html

## Structure de la fiche : le déroulé numéroté 1 → 6 (`index.html`)

La page principale suit **l'ordre exact de la fiche de préparation (Harington — « Preparation ORDRE »)**, numéroté pareil :

| N° | Étape | Audio lié |
|---|---|---|
| 1 | Tour de table · 20 s | `pitch-tour.mp3` |
| 2 | Le client présente le projet (quoi noter, phrase de liaison) | `step-02.mp3` |
| 3 | Tes questions sur le projet — les 6 questions + les 16 questions classées par famille | `ask-projet.mp3`, `ask-g1…5.mp3` |
| 4 | Ta présentation — le plan en 7 points | `step-04.mp3` |
| 4.a | Introduction · 1 minute | `pitch-intro.mp3` |
| 4.b | Focus sur les missions · ~5 min chacune — blocs numérotés 1→7 comme la fiche | `pitch-accor.mp3`, `pitch-bred.mp3`, `pitch-oodrive.mp3`, `pitch-autres.mp3` |
| 5 | Questions / réponses — 43 questions, 4 thèmes « déjà posées » + 2 thèmes « probables », chaque réponse audio | `step-05.mp3`, `qa-*.mp3` |
| 6 | Conclusion + les 2 questions de fin | `pitch-conclusion.mp3`, `ask-fin.mp3` |
| ✓ | À garder en tête — les 6 règles d'or + les 4 rappels de la fiche | `regles.mp3` |
| A–E | Annexes : fiche de poste décodée · épargne & BforBank (produits, règles, chiffres) · compléter ton dossier · entraînement & examen · checklist, pièges, mémo | `epargne-*.mp3`, `chiffres.mp3`, `checklist.mp3`, `pieges.mp3`, `memo.mp3` |

L'audio n'est plus sur une page séparée : chaque étape du déroulé porte son lecteur (`<audio preload="none">`).


## Pitch oral — l'essentiel pour demain (PDF, 12 pages)

`pitch-bforbank-essentiel.pdf` — la synthèse à imprimer ou à garder ouverte la veille et le jour J, calquée sur la mise en page du « Thasin Pitch » du coach (script minuté, zones coaching, mémo express, fiche technique, pièges). Source : `pitch-essentiel.html` (feuilles A4, imprimable telle quelle).

| Page | Contenu |
|---|---|
| 1 | En-tête + fil du déroulé (1 → 6, horaires) + tour de table 20 s + le client présente + tes 6 questions + 4.a introduction |
| 2 | 4.b Accor — les 7 points de la fiche (secteur, équipe, tâches, 3 Amigos, outils, paiement multi-devises, réussite ✎) |
| 3 | 4.b BRED — 7 points (ARGOS, équipe, tâches, contrôles SQL, IA, vérification, réussite ✎) |
| 4 | 4.b Oodrive, les missions complémentaires (Visiodent, Vinci, Profil), 5 · Q/R, 6 · Conclusion |
| 5 | Par cœur — les 5 blocs à réciter (lignes, mots-clés, piège) |
| 6 | Mémo express (le déroulé en un regard), 6 mnémotechniques, 3 coupe-circuits |
| 7 | Fiche technique — équipes, environnements, fonctionnalités à fond (Accor multi-devises, BRED SQL, Profil images) |
| 8 | Épargne & BforBank — produits, taux, plafonds, 10 règles à citer, la réponse « souscription d'un Livret A » |
| 9–10 | Q/R express — 34 réponses en trois phrases (25 déjà posées chez BforBank + 9 probables) |
| 11 | Les 10 pièges, les 16 questions à poser en réserve (★) |
| 12 | Plan des 24 h, 5 formules de secours, posture, checklist avant d'entrer, la seule chose à retenir |

## Page « Par cœur » — `parcoeur.html`

Tout ce qui se dit à voix haute, écrit pour être appris par cœur : des phrases courtes, complètes techniquement, une idée par phrase.

| Section | Contenu |
|---|---|
| Les 5 blocs à réciter | L'ossature du récit : qui je suis (45 s), Accor (60–90 s), BRED (60–90 s), la méthode — tester une US d'épargne (60 s), pourquoi BforBank (45 s). Phrases numérotées, mots-clés, piège |
| 21 réponses par cœur | Les questions les plus probables, chacune en **trois phrases** : la réponse directe, le détail technique, l'exemple. Trois mots pour se rappeler, un chiffre à placer, lien vers la fiche complète |
| Les 14 chiffres | Plafonds, taux, dates, minima — vérifiés le 19/12/2026, avec la raison de les retenir |
| Les 5 formules de secours | Quand tu ne sais pas, quand la question est vague, pour structurer, pour placer l'exemple, pour reprendre la main |
| Comment réciter | La méthode des trois passes et le plan sur six jours |

Le bouton **« Masquer les textes (mode écran) »** cache les phrases en `visibility: hidden` : la page ne bouge pas d'un pixel, tu récites, puis tu affiches pour vérifier. PDF imprimable : `parcoeur-bforbank.pdf` (14 pages).

**Audio** : chaque bloc et chaque réponse a son lecteur (`assets/audio/pc-*.mp3`, 26 fichiers, 4,3 Mo). La fiche de préparation a aussi ses audios : **toute la présentation orale** — les 7 pitchs (`pitch-*.mp3`, du tour de table 20 s à la conclusion, avec les focus Accor et BRED en version longue de ~4 min), les 5 autres étapes du déroulé (`step-02/04/05.mp3`), les **43 réponses** (`qa-*.mp3`) et les 5 groupes de questions à poser (`ask-g1…5.mp3`), l'épargne (`epargne-bforbank/produits/regles.mp3`) et le mémo (`memo.mp3`). Voix française générée en local avec **Kyutai TTS 1.6B** (MLX, `kyutai/tts-1.6b-en_fr`, voix `unmute-prod-website/developpeuse-3.wav`), 24 kHz mono, 64 kbps — rien ne quitte le Mac. Hermes Agent utilise cette même voix par défaut (`tts.provider: kyutai`, provider `command` → `~/.hermes/tts/kyutai_tts.sh`).

## Design : calme et fixe (`assets/style3.css`)

Chargée en dernier sur les trois pages, elle neutralise tout mouvement : `scroll-behavior: auto`, aucune animation, aucune transition, aucun `translateY` au survol, aucun `transform` au clic. Le fond est plat, les cartes sont des aplats, les hauteurs du mini-Postman et du simulateur sont bloquées pour que la page ne saute pas. Les onglets tiennent sur une ligne (libellés courts : Mobile, Recette, Anomalies & API, IA & métier, Situations, Posture).

## La démo de bout en bout — `demo.html`

Une seconde page, dans le même site, qui déroule la démarche QA comme en mission sur **deux parcours mobiles (iOS & Android)**, avec des exemples concrets, des captures, des mocks et un rappel de tout :

| Section | Contenu |
|---|---|
| Vue d'ensemble | La chaîne QA en 7 étapes, les 4 anomalies de la démo et leur leçon |
| Accor — E2E | Paiement multi-devises : US-2145 en Gherkin + critères d'acceptation, 8 cas de test (OK/KO), 3 captures d'écran iOS/Android, BUG-218 (double paiement, critique) et BUG-219 (taux non rafraîchi), traces réseau |
| BforBank — E2E | Livret A : US-1082 (souscription) et US-1090 (versement), 8 cas de test, 3 captures, BUG-511 (versement au-delà du plafond de 22 950 € accepté sur iOS, critique) et BUG-512 (livret clôturé encore proposé), requête SQL de contrôle |
| **Charles Proxy** | Pourquoi l'utiliser, installation iOS (proxy + certificat + réglage des certificats) et Android (proxy, certificat CA, builds de recette, Android 7+), lire une trace en 6 questions, 6 gestes utiles (Map Local, Breakpoints, Rewrite, Throttle, Repeat, Save .chls), **3 captures Charles** (double POST, réponse 200 hors plafond, Map Local 400), tableau fonction → besoin, limites et certificate pinning |
| Mocks & données | Simulateur interactif : 9 scénarios (nominal, taux expiré, double soumission, 500, double livret, plafond, BUG-511, timeout) qui pilotent un téléphone iOS/Android et affichent la réponse JSON ; jeux de données et matrice scénario → réponse |
| **Postman** | Environnement, collection en 4 dossiers, **mini-Postman interactif** (7 requêtes, bouton Send, réponse + Test Results), scripts `pm.test` (200, 400 plafond, 409 idempotence), pré-requête d'authentification, Newman en CI ; 3 captures Postman |
| Rappel de tout | Comment raconter la démo en entretien, correspondance avec la fiche de poste BforBank, glossaire |

Tout est **fictif et pédagogique** : les écrans (iOS 17 / Android 14), les données, les anomalies et les journaux sont reconstitués pour illustrer la démarche. Les captures de cette page (`assets/demo/*.png`) sont générées à partir de `assets/demo/_shots.html` (même CSS et mêmes rendus que le site).

## Nouveautés de la v2

| Sujet | v1 | v2 |
|---|---|---|
| Questions / réponses | 30 | **43** dont 7 mises en situation (« comment testeriez-vous la souscription à un Livret A, un versement, une clôture, les intérêts par quinzaine, une push, une TNR, une migration ? ») et 6 sur la motivation et la posture |
| Faits vérifiés | une note en bas de section | **tableau de 14 faits** : valeur, source, date, fraîcheur (stable / à revérifier) |
| ✎ à personnaliser | à modifier dans le code | **annexe C « Complète ton dossier »** : un champ par info, remplacement en direct sur tout le site, sauvegarde locale, export JSON |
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
index.html                    fiche de préparation (sections 01 à 09)
parcoeur.html                 page « Par cœur » : 5 blocs, 21 réponses, 14 chiffres, 5 formules
assets/style3.css             couche « calme » (zéro mouvement) + styles de la page par cœur
assets/d-parcoeur.js          données « par cœur » (scripts, réponses en 3 phrases, chiffres, formules)
assets/parcoeur.js            rendu de la page par cœur (navigation, mode écran, thème)
assets/audio/*.mp3            95 audios (~82 min) : « par cœur », pitchs, étapes, 43 réponses, questions, épargne, règles, chiffres, pièges, checklist, mémo — voix Kyutai TTS 1.6B
parcoeur-bforbank.pdf         PDF « par cœur » (14 pages)
demo.html                     démo E2E Accor & BforBank : Charles Proxy, mocks, Postman
memo.html                     mémo imprimable (2 pages A4)
assets/demo.css               composants de la démo (téléphones, Charles, Postman, bugs)
assets/demo-data.js           données de la démo (US, cas de test, anomalies, mocks, requêtes)
assets/demo.js                rendu de la démo (écrans, simulateur, mini-Postman)
assets/demo/_shots.html       fabrique des captures (paramètre ?shot=…)
assets/demo/*.png             12 captures : 6 écrans téléphone, 3 Charles, 3 Postman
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
