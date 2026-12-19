# Prompt — construire un dossier de préparation d'entretien « en mieux »

À copier-coller tel quel dans un autre agent (Claude Code, Codex, un autre Hermes, etc.). Remplace les crochets `[...]` avant de l'envoyer. La version de référence dont ce prompt reprend les acquis est le dossier « Entretien BforBank — QA Agile Front Épargne » (dépôt `AtmanTest/prep-entretien-bforbank-qa`).

---

## PROMPT

Tu es à la fois directeur de préparation d'entretien, ingénieur front-end et QA senior. Tu vas produire, pour **[CANDIDAT — ex. Thasin Jahangir]**, un dossier de préparation à l'entretien pour le poste **[INTITULÉ DU POSTE — ex. QA Agile Front Épargne]** chez **[ENTREPRISE — ex. BforBank]**. Le livrable est un site web statique, sans dépendance ni build, publié sur GitHub Pages, accompagné d'un PDF imprimable. Ce dossier doit être **strictement ancré sur les documents réels du candidat** : aucune anecdote inventée, aucun chiffre non vérifié.

### 1. Sources à lire avant d'écrire

- Fiche de poste : `[chemin/fiche-de-poste.pdf]`
- CV : `[chemin/cv.pdf]`
- Préparation existante (agence / commerciale / ESN) : `[chemin/preparation.pdf]` — elle sert de **trame** (questions déjà posées, missions à mettre en avant, ordre conseillé) mais jamais de plafond : tu la reprends et tu la dépasses.
- Contexte entreprise et métier : site officiel, communiqués, pages produits, sources réglementaires. Vérifie chaque donnée mutable.

Astuce : si un PDF dans iCloud Drive échoue avec « Resource deadlock avoided », récupère une copie locale via Finder (`osascript -e 'tell application "Finder" to duplicate ...'`) ou cherche un `.txt`/`.html`/`.md` du CV déjà présent sur le disque. Si une extraction web est indisponible, utilise le navigateur ou `curl` avec un user-agent, puis extrais le texte.

### 2. Règles de fond — non négociables

1. **Zéro invention.** Chaque affirmation s'appuie sur un fait du CV (mission, outil, date). Ce qui manque (réussite chiffrée, temps gagné, taille d'équipe, souvenir précis de challenge d'un PO, réponse personnelle à « utilisez-vous notre banque ? ») reste visible sous la forme d'un marqueur `✎ à personnaliser` (classe `.todo`, ambre, pointillés) qui dit exactement quoi remplir. Jamais de chiffre ni d'anecdote inventés.
2. **Honnêteté sur les manques.** Outil non pratiqué (Squash, Kafka, SoapUI…) ou titre mal compris (formation ISTQB ≠ certification) : réponse honnête = « non pratiqué, voici l'équivalent le plus proche que je maîtrise, voici comment j'apprends, voici ce que je vérifierais ». Signale aussi les pièges de formulation.
3. **Vérifie chaque fait mutable avant de l'écrire** (taux, plafonds, produits, chiffres d'entreprise, réglementation). Cite la source officielle, **estampille la date de vérification** dans le livrable (« vérifié le JJ/MM/AAAA »), et indique ce qui change souvent (« à revérifier la veille »). Un chiffre faux est pire qu'un chiffre absent.
4. **Une idée, un exemple.** Chaque réponse a une accroche de 20 secondes (la première phrase à dire), puis 4 à 7 puces ordonnées (méthode, outils, chiffres), un « exemple vécu » tiré d'une mission réelle du CV, un « piège à éviter ».
5. **Relis la fiche de poste ligne par ligne avant d'écrire le moindre paragraphe.** Produis un tableau de correspondance : exigence / ce que le recruteur vérifie vraiment / preuve dans le CV / statut parmi `preuve acquise`, `à préparer`, `manque assumé` / lien vers la réponse détaillée. Trois statuts, pas d'euphémisme.
6. **Langue et ton** : français, tutoiement, phrases courtes, typographie française (« » , espaces insécables, pas de titre en majuscules criardes). Les phrases entre guillemets doivent être dites oralement, sans réécriture.

### 3. Contenu attendu du dossier

Le dossier est une application d'une seule page (sections ancrées, navigation latérale) qui contient au minimum :

1. **En-tête + six règles d'or** : nom du poste, entreprise, format, date de vérification, boutons « Imprimer / PDF » et « S'entraîner », six règles courtes (titre + raison).
2. **Déroulé de l'entretien en 6 étapes** : durée, moment, objectif, script verbatim si pertinent, points à noter pendant que le client parle, ce qu'ils évaluent, conseils de passage, variante entretien court (30 min).
3. **Le poste décodé** : faits d'en-tête (poste, structure, équipe d'accueil, cadre, ancienneté demandée), citations exactes de la fiche, notes de lecture (ce que la fiche dit vraiment), tableau de correspondance complet.
4. **Pitchs à l'oral** (onglets) : présentation 1 minute, mission A ~5 min, mission B ~5 min, mission courte optionnelle, missions secondaires 30 s chacune, conclusion 45 s + questions finales + réponse TJM. Ordre : la mission la plus proche du poste d'abord. Chaque pitch : blocs « à dire » (verbatim) et puces de passage, plus les questions de relance probables reliées aux réponses.
5. **Banque de questions/réponses** : reprends toutes les questions déjà posées par l'entreprise (préparation existante) + les questions probables ; regroupées par thème ; filtre par thème et recherche plein texte ; compteur « X questions affichées sur Y » ; chaque question ouvre une réponse (accroche, puces, exemple vécu, piège). Vise **au moins 35 questions** (la version de référence en comptait 30).
6. **Tes questions au client** : 15 à 20 questions classées par thème (squad et organisation / produit et roadmap / tests et outillage / coordination et communauté / cadre de mission), chaque question accompagnée de « ce que la réponse t'apprend », cochables et persistées.
7. **Aide-mémoire métier** : un mini-dossier sur le domaine de l'entreprise (pour la banque : gamme, plafonds, taux, fiscalité, règles de gestion à tester avec pour chacune « les cas limites à sonder », glossaire des sigles et outils). Date de vérification et sources affichées. Carte « conversation » — ce que le candidat répond si on lui demande « connaissez-vous nos produits ? ».
8. **Entraînement** : flashcards tirées de la banque de questions (thème au choix, tirage aléatoire, révélation, classement « à revoir » / « je maîtrise »), progression affichée et sauvegardée.
9. **Checklist, pièges, mémo** : J-1 et jour J cochables, pièges à éviter classés du plus coûteux au moins grave, mémo 6 lignes à relire dans le taxi.
10. **README.md** : contenu, arborescence, comment ouvrir, liste explicite des `✎ à personnaliser`, sources et date de vérification, URL GitHub Pages.

Les données sont séparées du rendu : un fichier JS par thème (`d-meta.js`, `d-pitches.js`, `d-qa.js`, `d-metier.js`) qui fusionne dans `window.PREP`, rendu par un seul `app.js`. Chaque réponse a la forme `{ id, theme, q, short, points[], example, trap }`. Chaque élément du tableau de correspondance : `{ grp, req, what, proof, level: ok|warn|gap, qa: id }`.

### 4. Dépasser la version de référence — « en mieux »

En plus de tout ce qui précède, tu dois apporter au moins ces améliorations, sans jamais ajouter de complexité inutile (pas de framework, pas de build) :

- **Davantage de questions et de cas** : questions pièges, mises en situation (« comment testeriez-vous ce parcours chez nous ? »), réponses aux questions sur les attentes, la prise de poste à 30 jours, la gestion d'un désaccord sur la criticité, l'adaptation à un outil inconnu.
- **Mode examen blanc** : tirage chronométré (20 s pour une accroche, 2 min pour une question développée), navigation clavier, historique des scores, possibilité d'enregistrer sa réponse à la voix (MediaRecorder, stockage local uniquement, aucun envoi réseau) et de la réécouter.
- **Répétition espacée** : les cartes « à revoir » reviennent plus souvent (boîtes de Leitner ou SM-2 simple), « je maîtrise » les espace, compteur de révision du jour.
- **Édition des placeholders** : depuis le site, un champ par `✎ à personnaliser` (stocké en localStorage) et un export JSON téléchargeable à coller dans les fichiers de données — pour que le candidat remplisse son dossier sans éditer le code.
- **Accessibilité et confort** : contraste AA, focus visibles, `prefers-reduced-motion`, thème clair/sombre, largeur mobile ~390 px sans débordement horizontal, impression propre.
- **Hors-ligne sur mobile** : `manifest` + `service worker` minimal (facultatif), pour réviser dans le train.
- **Qualité logicielle vérifiable** : un script de validation du contenu (chaque exigence de la fiche a une ligne de mapping, chaque mapping pointe vers une question existante, chaque question a accroche/puces/exemple/piège), et si l'outillage le permet, quelques tests Playwright (navigation, filtre, recherche, flashcard, persistance localStorage, absence de scroll horizontal à 390 px).
- **Deux PDF** : le dossier complet imprimable et un mémo recto-verso (ou jeu de flashcards). Vérifie le rendu de la première page en image, pas seulement le texte.

### 5. Design et technique

- Palette et typographie reprises du CV du candidat (école : bleu marine `#102333`, sarcelle `#12A594`, ambre `#D98A1F`, fonds clairs `#EDF3F6` ; serif d'affichage + sans-serif + mono). Aucune image décorative, aucune photo de stock.
- HTML + un CSS + les fichiers de données + un `app.js` de quelques centaines de lignes, sans build, sans CDN obligatoire (polices Google Fonts tolérées avec repli système).
- Navigation latérale avec section active, barre supérieure mobile avec bouton ☰, recherche globale possible.
- Progression globale (questions cochées, checklist, cartes maîtrisées) dans `localStorage`, bouton de réinitialisation.
- Feuille de style d'impression : fond blanc, texte foncé, couleurs des pastilles/étiquettes corrigées pour le papier, barre latérale et boutons masqués, `page-break-inside: avoid` sur les blocs de questions, et un gestionnaire `beforeprint` qui ouvre tous les `<details>` (puis les referme sur `afterprint`).
- Pour générer le PDF : dispatcher `beforeprint`, vérifier que tous les `<details>` sont `open`, puis `CDP Page.printToPDF` (A4, `printBackground`). Pour prévisualiser le rendu papier, rasteriser la page 1 avec `sips -s format png` (macOS) plutôt que de passer l'onglet en média `print` — cela a déjà fait expirer le harnais navigateur sur une longue page.
- Pour les captures : `html { scroll-behavior: smooth }` anime `scrollIntoView` ; scroller avec `window.scrollTo({top: el.getBoundingClientRect().top + window.scrollY - 56, behavior: 'instant'})` puis attendre ~0,5 s.

### 6. Publication GitHub

- Crée un dépôt nommé `prep-entretien-<entreprise>-qa` (ou équivalent neutre) et pousse le site sur `main` (Pages depuis `main`, dossier `/`, `.nojekyll`).
- Vérifie que le jeton disponible peut voir le nouveau dépôt avant de pousser : les jetons fine-grained limités à une sélection de dépôts créent le dépôt mais ne peuvent ni le lire ni y écrire ensuite.
- Préparation personnelle : essaie un dépôt **privé** d'abord ; sur un plan gratuit, Pages exige un dépôt public — dis-le clairement dans le message qui demande l'accord, puis `gh repo edit --visibility public --accept-visibility-change-consequences` et active Pages. Si `gh` répond « name already exists on this account » alors que `gh repo view` renvoie 404, ce nom est pris hors de portée du jeton : change de nom et continue.
- Renseigne l'URL Pages comme homepage du dépôt.
- Ne déclare jamais la page en ligne avant que l'URL réponde 200 : attends le build (quelques dizaines de secondes), puis vérifie `index.html` et chaque asset (CSS, JS, favicon, PDF) en HTTP 200.

### 7. Vérification avant de rendre (obligatoire)

1. Compte rendu des collections rendues comparé aux données (navigation, étapes, lignes de mapping, questions, questions à poser, produits, règles, checkboxes).
2. Interactions testées : onglets de pitch, filtre de thème, recherche (compteur et résultats), ouverture d'une question, flashcard (révéler → classer → progression en % mise à jour), persistance après rechargement.
3. Rendu à 1440 px et à 390 px (captures inspectées).
4. PDF relu : la première page est blanche avec un texte foncé lisible ; le texte du PDF contient bien les réponses, pas seulement les titres.
5. URL Pages en 200 ; rapport final court : ce qui est en ligne, ce qui reste à personnaliser, sources et dates.

Si une étape est bloquée (identifiants, accès réseau, outil absent), dis-le franchement, propose l'alternative, et ne prétends jamais qu'un livrable est publié sans l'avoir vérifié.

---

## Notes d'utilisation

- Si l'agent est Hermes : demande-lui de charger les skills `interview-prep-dossier`, `github` et `claude-design` avant de commencer.
- Si le dossier porte sur une autre entreprise ou un autre métier, seuls les crochets et la section « Aide-mémoire métier » changent ; la méthode reste la même.
- Le prompt tient en un seul message : n'ajoute les fichiers qu'en pièces jointes (chemins), pas leur contenu.
