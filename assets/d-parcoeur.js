/* =========================================================================
   PAR CŒUR — tout ce qui se récite à voix haute.
   Règle d'écriture : une réponse = trois phrases.
   (1) la réponse directe · (2) le détail technique · (3) l'exemple ou la règle.
   Aucun fait, chiffre ou anecdote inventé : tout vient du CV et de la fiche.
   ========================================================================= */
window.PARCOEUR = {
  meta: {
    updated: "19 décembre 2026",
    stats: [
      ["5", "blocs à réciter (le récit complet)"],
      ["21", "réponses par cœur (3 phrases chacune)"],
      ["14", "chiffres à connaître"],
      ["5", "formules de secours"]
    ]
  },

  /* ---------------------------------------------------------------------
     LES 5 BLOCS — le récit complet, de l'ouverture à la conclusion
     --------------------------------------------------------------------- */
  scripts: [
    {
      id: "pc-s1",
      num: "01",
      title: "Qui je suis — l'ouverture",
      dur: "45 s",
      when: "Quand ils disent : « présentez-vous » ou « racontez-moi votre parcours ».",
      lines: [
        "« Vingt ans d'informatique, quinze ans de test logiciel : j'ai commencé en 2007 chez un éditeur de logiciels, <b>Profil Technology</b>. »",
        "« De 2019 à 2022, j'ai été <b>lead QA mobile chez Accor</b> : les applications de réservation iOS et Android, dans plus de cent pays. »",
        "« D'avril 2023 à mai 2026, chez <b>BRED Banque Populaire</b> : la recette IT d'un outil de facturation électronique, avec Xray et SQL Oracle. »",
        "« Depuis juin 2026, je suis freelance, disponible immédiatement, et je cherche une mission longue. »",
        "« Je commence par la plus proche de votre besoin : <b>Accor</b> pour le mobile et les parcours, puis <b>BRED</b> pour la banque. »"
      ],
      keys: ["2007 Profil", "2019 Accor", "2023 BRED", "2026 freelance"],
      trap: "Ne pas dérouler tout le CV : ces cinq phrases suffisent. Après, tu poses la question : « par quoi voulez-vous que je commence ? »"
    },
    {
      id: "pc-s2",
      num: "02",
      title: "Accor — le mobile, de bout en bout",
      dur: "60–90 s",
      when: "Première mission racontée, car c'est la plus proche du poste : mobile + API + parcours E2E.",
      lines: [
        "« Chez Accor, j'étais <b>Mobile QA Lead</b> sur la squad réservation : trois ans et quatre mois, de septembre 2019 à décembre 2022. »",
        "« Les applications iOS et Android sont déployées dans <b>plus de cent pays</b> : je menais les campagnes fonctionnelles, la non-régression et la compatibilité, sur appareils réels et <b>BrowserStack</b>. »",
        "« Je travaillais en <b>Gherkin</b>, avec Jira et Xray : chaque scénario relié à son user story, chaque anomalie qualifiée avec ses preuves. »",
        "« Ma fonctionnalité de référence, c'est le <b>paiement multi-devises</b> : devise de l'hôtel contre devise de carte, taux garanti, arrondi, double clic — et je lisais les requêtes sous <b>Charles Proxy</b> pour dire si le défaut venait de l'app ou de l'API. »",
        "« Je portais le <b>Go/NoGo</b> au product management, sur des critères écrits. »"
      ],
      keys: ["100 pays", "iOS + Android", "E2E Gherkin", "Charles Proxy", "Go/NoGo"],
      trap: "Ne dis jamais « je testais l'app » sans dire sur quoi : appareils réels, BrowserStack, TestFlight, Crashlytics."
    },
    {
      id: "pc-s3",
      num: "03",
      title: "BRED — la banque, le SQL, l'IA",
      dur: "60–90 s",
      when: "Deuxième mission : c'est elle qui prouve la banque, la donnée et l'IA.",
      lines: [
        "« Chez BRED Banque Populaire, trois ans, d'avril 2023 à mai 2026 : la <b>recette IT d'ARGOS</b>, la chaîne de facturation électronique, en B2B et B2C. »",
        "« Je rédigeais les cas de test et les <b>cahiers de recette sous Xray</b>, à partir des user stories, et je pilotais les campagnes jusqu'au rejet ou à la validation. »",
        "« Ma valeur ajoutée, c'étaient les <b>contrôles SQL</b> sur la reprise de données : volumétrie, doublons, sommes TTC et TVA — et la vérification que chaque donnée venait de la bonne source. »",
        "« J'utilise l'<b>IA</b> pour le brouillon de cas de test, la reformulation Gherkin et les requêtes de contrôle — jamais pour le jugement, et jamais avec des données clients. »"
      ],
      keys: ["ARGOS", "Xray", "SQL Oracle", "bonne source", "IA relue"],
      trap: "Le SQL n'est pas un détail : c'est ce qui te distingue d'un testeur d'écran. Garde la phrase « la bonne source »."
    },
    {
      id: "pc-s4",
      num: "04",
      title: "La méthode — tester une US d'épargne",
      dur: "60 s",
      when: "Sur toute mise en situation : « comment testeriez-vous… ? » — c'est le squelette de ta réponse.",
      lines: [
        "« Pour une US d'épargne, je commence par la <b>règle écrite</b> : plafond, minimum, unicité, date de valeur. C'est elle qui donne les cas, pas l'écran. »",
        "« J'écris d'abord le <b>chemin nominal en Gherkin</b>, puis les <b>bornes</b> : 9,99 €, 10 €, 22 949 €, 22 950 €, 22 951 €. »",
        "« Ensuite les <b>états</b> : en attente, exécuté, rejeté, clôturé — et les transitions interdites. »",
        "« Et je vérifie à trois niveaux : l'<b>écran</b>, la réponse d'<b>API</b>, et la ligne en <b>base</b> en SQL. »",
        "« Pour finir, la non-régression des écrans touchés et le cas de la double soumission : un seul débit. »"
      ],
      keys: ["règle", "Gherkin", "bornes", "états", "écran/API/SQL"],
      trap: "Ne commence pas par « je clique sur… ». Commence par la règle. C'est ce qu'ils écoutent."
    },
    {
      id: "pc-s5",
      num: "05",
      title: "Pourquoi BforBank — la clôture",
      dur: "45 s",
      when: "Quand ils demandent tes motivations, ou en conclusion si tu prends la main.",
      lines: [
        "« Trois raisons. <b>Le métier</b> : l'épargne réglementée a des règles simples à énoncer et exigeantes à tester — plafond, unicité, quinzaine, clôture. »",
        "« <b>L'équipe</b> : une squad où le QA fait les 3 Amigos, porte les scénarios de bout en bout et défend le Go/NoGo. C'est ma façon de travailler depuis Accor et BRED. »",
        "« <b>La méthode</b> : l'outillage, la communauté QA et l'IA — j'ai déjà structuré une pratique QA chez Oodrive, et je peux recommencer ici. »",
        "« <b>Quelles sont les prochaines étapes ?</b> »"
      ],
      keys: ["métier", "squad", "méthode", "question"],
      trap: "Ne termine pas sur « voilà ». Termine par la question : c'est toi qui gardes la main."
    }
  ],

  /* ---------------------------------------------------------------------
     21 RÉPONSES PAR CŒUR — trois phrases chacune
     --------------------------------------------------------------------- */
  answers: [
    {
      id: "pc-mobile", q: "Comment testez-vous une application mobile ?", ref: "q-mobile-devices",
      say: [
        "« Sur les trois supports, chacun pour une raison précise : les appareils physiques pour le matériel, la biométrie et le réseau réel ; BrowserStack pour la couverture des modèles et des versions d'OS ; les émulateurs pour la mise au point. »",
        "« Je couvre iOS et Android, la version d'OS la plus ancienne supportée et la plus récente, et je rejoue chaque parcours en conditions dégradées : réseau coupé, app en arrière-plan, mise à jour. »",
        "« Chez Accor, c'était TestFlight pour les builds iOS et Crashlytics pour vérifier les crashs après correction. »"
      ],
      keys: ["physique", "BrowserStack", "dégradé"], nb: "2 OS · 100+ pays"
    },
    {
      id: "pc-api", q: "Comment testez-vous une API ?", ref: "q-api",
      say: [
        "« Je lis le contrat d'abord — Swagger ou la documentation — pour connaître les chemins, les champs obligatoires et les codes d'erreur. »",
        "« Ensuite je rejoue dans Postman : cas passant, cas d'erreur, champ manquant, type faux, droits d'accès — et je vérifie le code HTTP, le corps et les en-têtes. »",
        "« Je termine par une requête SQL : ce que l'API a répondu doit se retrouver dans la base. »"
      ],
      keys: ["contrat", "Postman", "SQL"], nb: "200 · 400 · 401 · 409 · 500"
    },
    {
      id: "pc-reseau", q: "Charles Proxy, comment l'utilisez-vous ?", ref: "q-mobile-network",
      say: [
        "« Charles s'interpose entre le téléphone et l'API : je lis la requête et la réponse — méthode, URL, en-têtes, corps, code HTTP, temps de réponse. »",
        "« Ça me permet de trancher : une requête mal formée, c'est l'app ; une réponse 200 incohérente, c'est le back ; une clé d'idempotence absente, c'est le contrat. »",
        "« Et pour les cas rares — 400, 409, 500, timeout — je fabrique la réponse avec Map Local ou Throttle, sans attendre que le back soit prêt. »"
      ],
      keys: ["lire", "trancher", "Map Local"], nb: "400 · 409 · 500"
    },
    {
      id: "pc-e2e", q: "Un scénario de bout en bout, comment le déroulez-vous ?", ref: "q-mobile-e2e",
      say: [
        "« Du lancement de l'app à l'écran de confirmation : connexion, recherche, disponibilité, chambre, tarif, devise, paiement, confirmation. »",
        "« Je le joue d'abord en chemin nominal, puis en conditions dégradées : réseau coupé en plein paiement, app en arrière-plan, retour arrière, double clic. »",
        "« Et je vérifie l'état final aux trois niveaux : l'écran, la réponse d'API, la base. »"
      ],
      keys: ["chemin complet", "dégradé", "état final"], nb: "3 niveaux"
    },
    {
      id: "pc-anomalie", q: "Comment rédigez-vous une anomalie ?", ref: "q-anomalie-redac",
      say: [
        "« Titre actionnable, étapes numérotées, résultat attendu, résultat obtenu, preuves : capture, trace réseau, log. »",
        "« Un développeur doit pouvoir la reproduire sans me poser une seule question. »",
        "« Pour la criticité, je regarde l'impact métier : un plafond dépassé ou un double débit, c'est critique ; un libellé mal aligné, c'est mineur. »"
      ],
      keys: ["titre", "étapes", "impact"], nb: "reproductible en 1 lecture"
    },
    {
      id: "pc-ecarter", q: "Comment écartez-vous un faux bug : données, environnement, spécification ?", ref: "q-anomalie",
      say: [
        "« Je reproduis deux fois, puis je pose trois questions : mes données sont-elles bonnes, l'environnement est-il sain, la règle attendue est-elle écrite ? »",
        "« Ensuite je regarde l'échange réseau sous Charles et la base en SQL : si la requête part bien et que la réponse est fausse, ce n'est plus l'environnement. »",
        "« Et si la spécification est muette, ce n'est pas un bug : c'est une question au PO. »"
      ],
      keys: ["2 fois", "3 questions", "spec"], nb: "3 filtres"
    },
    {
      id: "pc-3amigos", q: "Quel est votre rôle dans les 3 Amigos ?", ref: "q-3amigos",
      say: [
        "« Les 3 Amigos, c'est le métier, le développeur et le test qui relisent la user story avant qu'elle soit développée. »",
        "« Mon rôle, c'est de challenger la testabilité : qu'est-ce qui se passe si le client a déjà un Livret A, si le montant est à un centime du plafond, si le service fiscal ne répond pas ? »",
        "« Et je transforme les critères d'acceptation en scénarios Gherkin, que le PO peut relire. »"
      ],
      keys: ["avant le code", "question gênante", "Gherkin"], nb: "3 rôles"
    },
    {
      id: "pc-strategie", q: "Comment construisez-vous une stratégie de test ?", ref: "q-strategie",
      say: [
        "« Je pars du risque : ce qui peut casser et ce que ça coûterait. »",
        "« Je décline en plan de test, cas rattachés aux user stories, campagnes, et critères d'entrée et de sortie écrits. »",
        "« Et je priorise : ce qui est critique et probable passe avant ; le reste est planifié. »"
      ],
      keys: ["risque", "critères", "priorité"], nb: "entrée / sortie"
    },
    {
      id: "pc-squash", q: "Connaissez-vous Squash ?", ref: "q-squash",
      say: [
        "« Je ne l'ai pas utilisé ; je connais Xray, Zephyr, TestRail et TestLink. »",
        "« C'est la même logique : exigence, cas de test, campagne, exécution, anomalie. »",
        "« Donnez-moi l'accès à une campagne, je suis autonome en deux ou trois jours. »"
      ],
      keys: ["non", "même logique", "2–3 jours"], nb: "0 jour de bluff"
    },
    {
      id: "pc-istqb", q: "Êtes-vous certifié ISTQB ?", ref: "q-istqb",
      say: [
        "« J'ai suivi la formation ISTQB Foundation Level en 2015 chez Learning Tree : c'est une attestation de formation, pas la certification. »",
        "« Les techniques, je les utilise tous les jours : partitions d'équivalence, valeurs limites, tables de décision, transitions d'état. »",
        "« Un exemple : sur le paiement multi-devises, une table de décision — montant exact, arrondi, devise sans décimale, taux expiré. »"
      ],
      keys: ["formé 2015", "4 techniques", "table de décision"], nb: "2015 · Learning Tree"
    },
    {
      id: "pc-ia", q: "Comment utilisez-vous l'IA dans vos tests ?", ref: "q-ia",
      say: [
        "« L'IA me fait gagner du temps sur la conception et la rédaction : brouillon de cas de test, reformulation Gherkin, requêtes SQL de contrôle. »",
        "« Elle ne décide pas : je relis chaque sortie contre la spécification et je la valide par un test réel. »",
        "« Et je ne lui confie jamais de données clients ni de données de production. »"
      ],
      keys: ["brouillon", "je relis", "jamais de données"], nb: "certificat IBM 2025"
    },
    {
      id: "pc-ia-test", q: "Comment testeriez-vous une fonctionnalité d'IA ?", ref: "q-ia-test",
      say: [
        "« On ne teste plus une règle déterministe mais un comportement probabiliste : une même entrée peut donner deux sorties différentes. »",
        "« Alors je teste des propriétés et des plages — format de sortie, contraintes respectées, pas de contenu interdit, cohérence — sur un jeu de référence étiqueté, avec faux positifs et faux négatifs. »",
        "« Je l'ai fait chez Profil Technology, sur une brique de détection d'images, entre 2011 et 2016. »"
      ],
      keys: ["probabiliste", "propriétés", "2011–2016"], nb: "faux positifs / faux négatifs"
    },
    {
      id: "pc-data", q: "Comment testez-vous une migration de données ?", ref: "q-sit-data",
      say: [
        "« Comme chez BRED : je compare la base source et la base cible sur la volumétrie, les montants, les clés et les dates. »",
        "« Je vérifie l'intégrité — doublons, références, valeurs obligatoires — et surtout que chaque donnée provient de la bonne source. »",
        "« Les requêtes sont rejouées à chaque vague de reprise, et leurs résultats conservés comme preuves. »"
      ],
      keys: ["volumétrie", "intégrité", "bonne source"], nb: "source = cible"
    },
    {
      id: "pc-souscription", q: "Comment testeriez-vous la souscription d'un Livret A ?", ref: "q-sit-souscription",
      say: [
        "« Le nominal d'abord : écran produit, conditions, confirmation, authentification forte, puis le livret visible dans le patrimoine. »",
        "« Puis les règles : un seul Livret A par personne, versement initial de 10 € minimum, plafond de 22 950 € hors intérêts, cas du compte joint. »",
        "« Et les erreurs : session expirée, double clic sur Confirmer, service fiscal indisponible, client déjà titulaire ailleurs. »"
      ],
      keys: ["nominal", "3 règles", "erreurs"], nb: "22 950 € · 10 €"
    },
    {
      id: "pc-versement", q: "Comment testeriez-vous un versement sur le Livret A ?", ref: "q-sit-versement",
      say: [
        "« Le cœur, c'est le montant et les bornes : moins de 10 € refusé, plafond restant, solde plancher du compte source, date de valeur. »",
        "« Ensuite l'idempotence : double clic ou rafraîchissement donnent un seul débit — et je vérifie les deux écritures, le débit du compte courant et le crédit du livret. »",
        "« Versement du 1er au 15 : intérêts à compter du 16 ; du 16 à la fin du mois : le 1er du mois suivant. »"
      ],
      keys: ["bornes", "idempotence", "date de valeur"], nb: "1–15 → 16 · 16–31 → 1er"
    },
    {
      id: "pc-cloture", q: "Et la clôture d'un livret ?", ref: "q-sit-cloture",
      say: [
        "« Nominal : demande, récapitulatif, confirmation explicite, virement du solde, retrait du patrimoine. »",
        "« Règles : intérêts arrêtés à la date, solde reversé vers un compte du même titulaire, plus aucune opération possible ensuite. »",
        "« Et je vérifie le back : statut du livret, écriture de reversement, soldes, avis de clôture. »"
      ],
      keys: ["irréversible", "même titulaire", "back"], nb: "0 opération après"
    },
    {
      id: "pc-interets", q: "Comment vérifieriez-vous le calcul des intérêts (règle des quinzaines) ?", ref: "q-sit-interets",
      say: [
        "« Je partirais de la règle écrite, et je calculerais l'attendu à la main : montant × taux × nombre de quinzaines, divisé par 24. »",
        "« Cas limites de dates : versement le 15 puis le 16, retrait en cours de quinzaine, 29 février, changement de taux au 1er février ou au 1er août. »",
        "« Puis je compare avec le résultat de l'application — en base et à l'écran — et je regarde la date de valeur, pas seulement le montant. »"
      ],
      keys: ["règle", "dates limites", "÷ 24"], nb: "× taux × quinzaines / 24"
    },
    {
      id: "pc-epargne", q: "Que savez-vous des produits d'épargne de BforBank ?", ref: "q-epargne",
      say: [
        "« Chez BforBank : le Livret A et le LDDS, le Livret Bfor+ à 3,5 % brut pendant 12 mois, l'assurance-vie BforLife, et côté investissement le PEA, le PEA-PME et le compte-titres. »",
        "« Côté règles : Livret A plafonné à 22 950 €, LDDS à 12 000 €, LEP à 10 000 €, un seul Livret A par personne, intérêts par quinzaine. »",
        "« Pour un QA, c'est la matière première des cas de test : chaque plafond est une borne. »"
      ],
      keys: ["22 950", "12 000", "10 000", "10 €"], nb: "1,7 % · 2,5 % · 3,5 %"
    },
    {
      id: "pc-pourquoi", q: "Pourquoi BforBank, pourquoi ce poste ?", ref: "q-motivation",
      say: [
        "« Pour le métier : l'épargne réglementée a des règles concrètes et vérifiables — plafonds, versements, clôture, quinzaine. »",
        "« Pour la squad : un QA qui fait les 3 Amigos, porte les scénarios de bout en bout et défend le Go/NoGo. »",
        "« Et pour la méthode : l'outillage et l'IA, que je pratique depuis trois ans. »"
      ],
      keys: ["métier", "squad", "méthode"], nb: "3 raisons"
    },
    {
      id: "pc-tjm", q: "Vos prétentions tarifaires, votre TJM ?", ref: "q-tjm",
      say: [
        "« Le tarif a été discuté en amont avec mon agent ; je vous transmets les conditions précises par écrit dès aujourd'hui. »",
        "« Je suis freelance, facturation directe ou sous-traitance via ESN, et disponible immédiatement. »",
        "« Je privilégie les missions longues — trois ans chez BRED, trois ans et demi chez Accor. »"
      ],
      keys: ["agent", "écrit", "dispo"], nb: "dispo immédiate"
    },
    {
      id: "pc-remote", q: "Comment travaillez-vous à distance ?", ref: "q-remote",
      say: [
        "« J'ai travaillé en hybride chez Accor et BRED, et à distance la règle est simple : mon avancement est visible au daily. »",
        "« Tout ce qui est décidé est écrit — ticket, commentaire Jira, Confluence — pour que personne n'ait à demander. »",
        "« Et je signale un risque tôt plutôt que de livrer en retard sans prévenir. »"
      ],
      keys: ["visible", "écrit", "tôt"], nb: "2 j à distance / 3 sur site"
    }
  ],

  /* ---------------------------------------------------------------------
     LES CHIFFRES — vérifiés le 19/12/2026
     --------------------------------------------------------------------- */
  chiffres: [
    ["2007", "Début de ta carrière, chez Profil Technology", "« vingt ans d'IT, quinze ans de test »"],
    ["15 ans", "De test logiciel (2011–2026)", "Crédibilité, sans sur-vendre"],
    ["100+ pays", "Déploiement des apps Accor", "L'échelle du mobile"],
    ["3 ans 4 mois", "Accor, sept. 2019 – déc. 2022", "Mission longue, mobile"],
    ["3 ans", "BRED, avr. 2023 – mai 2026", "Mission longue, banque"],
    ["22 950 €", "Plafond de versements du Livret A, hors intérêts", "La borne à citer, et ses voisines : 22 949 / 22 951"],
    ["12 000 €", "Plafond du LDDS", "Même règles que le Livret A"],
    ["10 000 €", "Plafond du LEP (RFR ≤ 23 028 € pour 1 part)", "Condition de revenu"],
    ["10 €", "Minimum de versement chez BforBank", "La borne basse des cas de test"],
    ["1,7 %", "Taux du Livret A et du LDDS, depuis le 1er août 2026", "Net, exonéré d'impôt et de prélèvements"],
    ["2,5 %", "Taux du LEP, maintenu au 1er août 2026", "Le seul taux « plus haut »"],
    ["3,5 %", "Livret Bfor+ brut, 12 mois (offre jusqu'au 3 déc. 2026)", "Réduire : 12 mois, puis le taux normal"],
    ["24", "Quinzaines par an", "Intérêts = montant × taux × quinzaines / 24"],
    ["45–60 min", "Format de l'entretien, 2 à 3 interlocuteurs", "Paris La Défense ou visio"]
  ],

  /* ---------------------------------------------------------------------
     LES FORMULES — ce qui débloque n'importe quelle question
     --------------------------------------------------------------------- */
  formules: [
    { k: "Quand tu ne sais pas", p: "« Je ne l'ai pas pratiqué, et je préfère le dire. Ce que je connais de proche, c'est … ; ce que je ferais en premier, c'est … ; et je peux être autonome en deux ou trois jours. »" },
    { k: "Quand la question est vague", p: "« Vous voulez dire sur le parcours de souscription ou sur l'écran de versement ? » — reformuler avant de répondre, c'est déjà la moitié de la réponse." },
    { k: "Pour structurer n'importe quelle réponse", p: "« Trois points : d'abord … ; ensuite … ; et enfin … » — puis chaque point avec un fait, pas un adjectif." },
    { k: "Pour placer ton exemple", p: "« Un exemple : chez Accor, … » ou « Chez BRED, … » — une réponse sans exemple ne prouve rien." },
    { k: "Pour reprendre la main", p: "« Et pour vous, comment ça se passe aujourd'hui sur ce point ? » puis « Quelles sont les prochaines étapes ? »" }
  ],

  /* ---------------------------------------------------------------------
     LA MÉTHODE — comment réciter
     --------------------------------------------------------------------- */
  methode: [
    { t: "Une réponse = trois phrases", d: "La réponse directe, le détail technique, l'exemple. Si tu as ces trois phrases, tu as la réponse complète." },
    { t: "Apprends par blocs, pas par pages", d: "Les 5 scripts d'abord (l'ossature). Les 21 réponses ensuite, 7 par jour. Les chiffres en dernier — ils se retiennent par la répétition." },
    { t: "À voix haute, toujours", d: "Lire en silence ne suffit pas : réciter différemment de lire. Un script récité trois fois est acquis pour la journée." },
    { t: "Le mode « écran »", d: "Masque les textes avec le bouton et récite : le texte disparaît mais garde sa place, donc rien ne bouge et tu ne triches pas." },
  ],
  plan: [
    { j: "Jour 1", d: "Lire les 5 scripts à voix haute, 3 fois chacun. Ne retenir que les mots-clés." },
    { j: "Jour 2", d: "Réciter les 5 scripts sans lire (mode écran). Puis les 7 premières réponses." },
    { j: "Jour 2 soir", d: "Réponses 8 à 14, à voix haute." },
    { j: "Jour 3", d: "Réponses 15 à 21, puis les 14 chiffres, puis les 5 formules." },
    { j: "J-1", d: "Examen blanc sur la fiche : 20 s par question, 10 questions. Relire les chiffres la veille au soir." },
    { j: "Jour J", d: "Mémo 6 lignes dans le taxi. Puis, pour chaque bloc, la phrase 1 — elle suffit à démarrer." }
  ]
};
