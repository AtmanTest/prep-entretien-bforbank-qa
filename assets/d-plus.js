/* =========================================================================
   Complément v2 — mises en situation, motivation & posture, faits vérifiés
   (ajouté par-dessus la banque de questions v1 ; aucune invention)
   ========================================================================= */
(function () {
  var P = window.PREP;
  if (!P) return;

  /* --- nouveaux thèmes --- */
  if (!P.themes.some(function (t) { return t.id === "situations"; })) {
    P.themes.push({ id: "situations", label: "Mises en situation" });
    P.themes.push({ id: "carriere", label: "Motivation & posture" });
  }

  var extra = [
    /* ------------------------------------------------ MISES EN SITUATION */
    {
      id: "q-sit-souscription", theme: "situations",
      q: "Comment testeriez-vous la souscription à un Livret A chez BforBank ?",
      short: "« Je testerais le parcours nominal de bout en bout, puis chaque règle qui l'entoure : unicité du livret, plafond, minimum de 10 €, authentification forte — et l'état final côté back. »",
      points: [
        "<b>Parcours nominal</b> : client connecté → écran produit → souscription → information et conditions → confirmation → authentification forte (DSP2) → l'écran de confirmation → le livret apparaît dans le patrimoine.",
        "<b>Règles de gestion</b> : un seul Livret A par personne (contrôle de l'administration fiscale à l'ouverture) ; versement initial ≥ 10 € ; plafond de versements 22 950 € hors intérêts ; cas du compte joint (deux titulaires).",
        "<b>Cas d'erreur</b> : session expirée en pleine souscription ; double clic sur « Confirmer » (idempotence : une seule ouverture) ; service fiscal indisponible (message clair et reprise) ; client qui possède déjà un Livret A ailleurs.",
        "<b>Mobile</b> : mise en arrière-plan puis reprise, mode avion, retour arrière, push de confirmation.",
        "<b>Vérifications croisées</b> : l'écran, la réponse de l'API (Postman / Charles), la ligne en base (SQL : livret créé, statut, solde, date, titre), et le contrat ou l'avis d'ouverture.",
        "<b>3 Amigos</b> : j'écris les règles en Gherkin avant le développement pour que le PO valide « Livret déjà ouvert = refus » et les bornes de montant."
      ],
      example: "Même démarche que sur le tunnel de paiement Accor : chemin nominal d'abord, puis règles de gestion et cas limites. Et contrôle SQL comme chez BRED.",
      trap: "Répondre « je clique partout ». Sans l'unicité du livret, le plafond et le minimum, on passe à côté de l'essentiel du parcours."
    },
    {
      id: "q-sit-versement", theme: "situations",
      q: "Comment testeriez-vous un versement, ponctuel ou programmé, d'un compte courant vers un Livret A ?",
      short: "« Le cœur, c'est le montant et les bornes : minimum, plafond restant, solde plancher, date de valeur — puis l'idempotence et la trace de l'opération des deux côtés. »",
      points: [
        "<b>Bornes</b> : montant &lt; 10 € refusé ; versement qui dépasse le plafond restant (22 950 € hors intérêts) → refus ou plafonnement selon la règle écrite ; montant nul, négatif, avec décimales, très élevé.",
        "<b>Source</b> : uniquement depuis un compte de dépôt du même titulaire ; compte non approvisionné ; virement d'un compte tiers refusé ; IBAN invalide.",
        "<b>Versement programmé</b> : date d'exécution, récurrence mensuelle, modification du montant, suspension, suppression, échec pour solde insuffisant puis nouvelle tentative, notification d'échec.",
        "<b>Traçabilité</b> : ligne d'opération avec statut (en attente, exécuté, rejeté, annulé), date d'opération et date de valeur ; mise à jour du solde du livret <b>et</b> du compte courant.",
        "<b>Dates de valeur</b> : versement du 1er au 15 → intérêts à compter du 16 ; du 16 à la fin du mois → le 1er du mois suivant.",
        "<b>Double soumission</b> : double clic ou rafraîchissement → un seul débit (clé d'idempotence) ; vérification SQL des deux écritures et des soldes."
      ],
      example: "Accor : l'idempotence du paiement était l'un de mes contrôles clés du tunnel de réservation — même réflexe ici.",
      trap: "Ne pas vérifier l'écriture réciproque (débit du compte courant + crédit du livret) : c'est là que se cachent les soldes incohérents."
    },
    {
      id: "q-sit-cloture", theme: "situations",
      q: "Comment testeriez-vous la clôture d'un livret d'épargne ?",
      short: "« Un parcours court avec beaucoup de conséquences : le solde est versé, les intérêts s'arrêtent à la date, le livret sort du patrimoine — et rien ne doit rester accessible après. »",
      points: [
        "<b>Nominal</b> : demande de clôture → récapitulatif (solde, intérêts, destination du virement) → confirmation explicite (opération irréversible) → virement du solde sur le compte de dépôt → livret retiré du patrimoine.",
        "<b>Règles</b> : intérêts arrêtés à la date de clôture ; solde reversé uniquement vers un compte du même titulaire ; clôture possible avec solde nul ; réouverture d'un Livret A après clôture.",
        "<b>Cas d'erreur</b> : compte de destination clôturé, virement de reversement en échec (le livret doit-il rester ouvert ?), session expirée, double clic sur « Confirmer ».",
        "<b>Après la clôture</b> : le livret n'apparaît plus dans le patrimoine, l'API ne le renvoie plus comme actif, l'historique reste consultable, plus aucune opération (versement, retrait) n'est possible.",
        "<b>Vérifications</b> : écran, API, SQL (statut du livret, écriture de reversement, soldes du livret et du compte courant, arrêté des intérêts), et documents (avis de clôture)."
      ],
      example: "BRED : contrôle des statuts et des écritures de reprise en SQL — même exigence de cohérence après une opération irréversible.",
      trap: "S'arrêter à l'écran de confirmation. La clôture produit des écritures et change des statuts : c'est le back qu'il faut vérifier."
    },
    {
      id: "q-sit-interets", theme: "situations",
      q: "Comment vérifieriez-vous le calcul des intérêts d'un livret (règle des quinzaines) ?",
      short: "« Je partirais des règles écrites, je calculerais l'attendu à la main sur des cas limites de dates, puis je comparerais avec le résultat du batch et l'affichage de l'application. »",
      points: [
        "<b>La règle</b> : intérêts calculés par quinzaine. Un versement du 1er au 15 commence à produire des intérêts le 16 ; un versement à partir du 16, le 1er du mois suivant. Un retrait cesse d'être rémunéré à la fin de la quinzaine précédente. Les intérêts sont capitalisés au 31 décembre ou à la clôture.",
        "<b>Cas limites de dates</b> : versement le 15 puis le 16 ; retrait en cours de quinzaine ; 28 / 29 février (année bissextile) ; 30 et 31 du mois ; clôture en cours de quinzaine ; changement de taux au 1er février ou au 1er août.",
        "<b>Cas limites de montants</b> : petit solde, solde au plafond, arrondi au centime, intérêts capitalisés qui font dépasser le plafond de versements.",
        "<b>Méthode</b> : je calcule l'attendu dans un tableau (montant × taux × nombre de quinzaines / 24) puis je compare au résultat du calcul de l'application — en base (SQL) et à l'écran ; si le job de calcul est accessible, je le relance sur un jeu de données isolé.",
        "<b>Ce que je regarde</b> : le solde, la date de valeur, la période, l'arrondi — pas seulement le montant affiché."
      ],
      example: "BRED : comparaison d'agrégats en SQL entre la base source et la base cible — ici, même logique : calcul attendu contre calcul produit.",
      trap: "Ne vérifier que le montant affiché, sans la date de valeur ni la période : une erreur de quinzaine passe inaperçue."
    },
    {
      id: "q-sit-push", theme: "situations",
      q: "Comment testeriez-vous la notification push « Votre versement est arrivé » ?",
      short: "« Une push se teste sur trois états de l'app et trois états de permission, et pour chacun : le contenu, le lien profond, les doublons. »",
      points: [
        "<b>États de l'app</b> : ouverte (premier plan), en arrière-plan, fermée (tuée).",
        "<b>Permissions</b> : accordée, refusée, révoquée dans les réglages ; appareil sans jeton push (simulateur).",
        "<b>Contenu</b> : titre et corps, montant et devise exacts, aucune donnée sensible superflue, badge ; une notification par opération ou regroupée selon la règle.",
        "<b>Lien profond</b> : la push ouvre le détail de la bonne opération, même app fermée ; retour arrière cohérent.",
        "<b>Cas limites</b> : doublons, notification expirée (TTL), plusieurs appareils, désinstallation / réinstallation, environnement de test (sandbox APNs) vs production.",
        "<b>Côté back</b> : l'envoi est déclenché par l'opération (et non par le front) ; le rejet ou l'échec d'envoi est tracé."
      ],
      example: "Accor : push de confirmation de réservation testée app ouverte, en arrière-plan et fermée, avec le lien profond vers la réservation.",
      trap: "Tester uniquement app ouverte, et oublier la permission révoquée ou l'appareil sans jeton."
    },
    {
      id: "q-sit-regression", theme: "situations",
      q: "Comment organiseriez-vous la non-régression d'une refonte d'écran d'épargne, par exemple la page « Mon épargne » ?",
      short: "« Je cartographie ce qui est touché — écrans, règles, API, données — puis j'en déduis une TNR ciblée, des tests exploratoires et ce qui doit rester en manuel. »",
      points: [
        "<b>Cartographier</b> : ce qui lit les mêmes données (synthèse, détail du livret, simulateur, historique des opérations, documents), les API consommées, les règles partagées (soldes, plafonds, intérêts).",
        "<b>Sélectionner</b> : les cas liés via la matrice de couverture (Xray / Squash), les cas issus des derniers correctifs, les E2E critiques (versement, retrait, clôture).",
        "<b>Étendue</b> : desktop et application mobile, navigateurs ; jeux de données représentatifs (compte vierge, au plafond, multi-livrets).",
        "<b>Non-régression visuelle</b> : captures avant / après des écrans clés, comparées une par une — l'œil ne suffit pas.",
        "<b>Exploratoire ciblé</b> : parcours de bord, libellés, langues, gros montants, accessibilité de base.",
        "<b>Ce qui sort de la TNR</b> : les scénarios stables et critiques deviennent candidats à l'automatisation ; le reste est manuel et documenté. Critères de sortie et PV à la fin."
      ],
      example: "Oodrive : TNR automatisée (Ranorex) sur les versions majeures. Accor : matrice appareils × versions pour la compatibilité.",
      trap: "Rejouer toute la TNR sans hiérarchiser : le temps est fini, le risque ne l'est pas."
    },
    {
      id: "q-sit-data", theme: "situations",
      q: "Comment testeriez-vous une migration de données de livrets d'un ancien système vers un nouveau ?",
      short: "« Comme chez BRED : comparer source et cible sur la volumétrie, les montants, les clés et les dates, puis vérifier que chaque donnée vient de la bonne source. »",
      points: [
        "<b>Avant</b> : profilage des données sources — nombre d'enregistrements, valeurs nulles, doublons, formats de dates, statuts (actif, clôturé).",
        "<b>Jeux de référence</b> : cas limites (solde nul, au plafond, date ancienne, livret clôturé, compte joint).",
        "<b>Après</b> : comparaison source / cible — volumétrie, unicité des identifiants, intégrité référentielle, agrégats (somme des soldes par produit, par statut), dates, statuts.",
        "<b>La bonne source</b> : jointure entre l'ancienne et la nouvelle base pour vérifier que chaque donnée vient de la bonne table.",
        "<b>Les montants qui bougent</b> : rapprocher les intérêts capitalisés avant et après migration, et justifier chaque écart.",
        "<b>Bascule</b> : réconciliation signée (écarts = 0 ou justifiés), rejeu de la migration (idempotence), pas de doublon après un second passage."
      ],
      example: "BRED : contrôles SQL de la reprise des données de l'ancienne base (COM) vers la nouvelle, sur la bonne source.",
      trap: "Ne contrôler que le nombre de lignes. Les écarts de montants et de dates sont les plus coûteux et les plus discrets."
    },

    /* ------------------------------------------------ MOTIVATION & POSTURE */
    {
      id: "q-pourquoi-vous", theme: "carriere",
      q: "Pourquoi vous plutôt qu'un autre candidat ?",
      short: "« Parce que je réunis les trois briques du poste — la banque, le mobile et l'API, l'IA — et que je les ai pratiquées, pas seulement lues. »",
      points: [
        "<b>Banque</b> : 3 ans chez BRED Banque Populaire — facturation électronique, SQL Oracle, Mainframe, conformité réglementaire, TVA.",
        "<b>Mobile et API</b> : 3 ans et demi chez Accor — iOS / Android dans plus de 100 pays, Charles Proxy, BrowserStack, TestFlight, Crashlytics.",
        "<b>IA</b> : usage quotidien et encadré, certificat Prompt Engineering (IBM / Coursera), et la recette d'une brique d'IA précoce chez Profil Technology.",
        "<b>Méthode</b> : Xray / Zephyr, TNR, 3 Amigos, PV de recette, Go/NoGo — avec des exemples vécus sur chacun.",
        "<b>Posture</b> : missions longues (3 ans chez BRED, 3 ans et demi chez Accor), je ne bluffe pas, et je propose déjà ce que j'apporterais : Squash pris en main en quelques jours, et un retour d'expérience IA pour le chapter QA."
      ],
      example: "BRED (3 ans, banque) puis Accor (3 ans et demi, mobile) : des missions longues, c'est mon mode de fonctionnement.",
      trap: "Répondre par des adjectifs (« rigoureux, motivé ») sans preuve. Tes trois exemples sont ta réponse."
    },
    {
      id: "q-bug-rate", theme: "carriere",
      q: "Racontez-moi un bug qui vous a échappé, ou un échec professionnel.",
      short: "« Un défaut trouvé en production est d'abord une leçon sur ce qu'on n'a pas testé : je dis ce que j'en ai tiré et ce que j'ai changé dans ma méthode. »",
      points: [
        "<b>Le format</b> : le fait → ce que ça a coûté → l'analyse de cause (scénario manquant ? jeu de données inadapté ? règle non écrite ? erreur de manipulation ?) → ce qui a changé dans le référentiel ou la méthode → ce qui s'est passé ensuite.",
        "<span class='todo'>Choisis un vrai souvenir, sans le dramatiser : ce qui compte, c'est l'analyse et la correction, pas la faute.</span>",
        "<b>Deux exemples de causes classiques</b> que tu peux citer comme leçons générales : un cas limite non testé faute de jeu de données → ajouté au référentiel TNR ; un écart invisible à l'écran → contrôle SQL systématisé.",
        "Ce qu'il ne faut jamais faire : accuser une personne, ou minimiser (« ce n'était pas grave »)."
      ],
      example: "La leçon que je répète depuis BRED : ne jamais se fier au seul affichage, contrôler la donnée en base.",
      trap: "Répondre « aucun bug ne m'a jamais échappé ». Personne n'y croit, et ça sonne faux."
    },
    {
      id: "q-feedback", theme: "carriere",
      q: "Comment réagissez-vous quand on critique votre travail ou conteste une de vos anomalies ?",
      short: "« Je sépare le fait de la personne : je vérifie d'abord si la critique est fondée, je la traite comme une information sur mon test. »",
      points: [
        "<b>Vérifier</b> : reproduire, relire la règle ou la spécification, confronter aux preuves (trace réseau, requête SQL, capture).",
        "<b>Si l'autre a raison</b> : le dire simplement, corriger l'anomalie ou la criticité — et l'écrire.",
        "<b>Si j'ai raison</b> : présenter les faits calmement, proposer un arbitrage par le PO, accepter la décision une fois documentée.",
        "<b>La forme</b> : des faits dans le ticket, jamais de jugement sur une personne ; une anomalie se discute, une personne non.",
        "<b>La trace</b> : une anomalie rejetée ou requalifiée, c'est une occasion d'ajouter le cas ou la preuve qui manquait au référentiel."
      ],
      example: "Accor / BRED : anomalies rejetées ou requalifiées — j'ajoutais les faits manquants (trace Charles, requête SQL) avant d'en rediscuter.",
      trap: "Répondre « je ne me trompe jamais » ou « ça m'est égal ». La bonne réponse est : faits, correction, apprentissage."
    },
    {
      id: "q-remote", theme: "carriere",
      q: "Comment travaillez-vous à distance ? Ce poste prévoit 2 jours de télétravail maximum, à Paris La Défense le reste du temps.",
      short: "« J'ai travaillé en hybride chez Accor et BRED : à distance, la règle est simple — je rends mon avancement visible et je ne bloque personne. »",
      points: [
        "<b>Visibilité</b> : avancement au daily (exécutés, restants, bloqués), anomalies ouvertes le jour même, tableau de campagne à jour.",
        "<b>Écrit</b> : tout ce qui est décidé est écrit — ticket, commentaire Jira, Confluence — pour que personne n'ait à demander.",
        "<b>Disponibilité</b> : je donne mes créneaux et je réponds vite aux questions de la squad ; caméra allumée en visio, démo préparée.",
        "<b>Mobilité</b> : je suis à Paris / Île-de-France ; 3 jours sur site à La Défense et 2 jours à distance me conviennent.",
        "<b>Autonomie</b> : je signale un risque tôt plutôt que de livrer en retard sans prévenir."
      ],
      example: "BRED et Accor : équipes en agile, daily, démo et rétro en visio ; l'écrit était la mémoire de l'équipe.",
      trap: "Dire « je suis très autonome » sans expliquer comment l'équipe voit ce que tu fais."
    },
    {
      id: "q-tjm", theme: "carriere",
      q: "Quelles sont vos prétentions tarifaires, votre TJM ?",
      short: "« Le tarif a déjà été discuté en amont avec mon agent ; je peux vous transmettre les conditions précises par écrit dès aujourd'hui. Je suis disponible immédiatement. »",
      points: [
        "Ne pas improviser un chiffre en séance : je renvoie aux conditions négociées avec l'agent, ou au devis.",
        "Le cadre : freelance SASU ATMAN, facturation directe ou sous-traitance via ESN.",
        "Disponibilité immédiate, missions longues privilégiées.",
        "Si on insiste : je donne la fourchette déjà annoncée par l'agent — <span class='todo'>note ici le TJM ou la fourchette communiquée par ton agent, pour ne pas improviser.</span>",
        "Ne pas mélanger TJM et rythme (jours sur site, durée) : ce sont deux sujets distincts."
      ],
      example: "Freelance SASU ATMAN, facturation directe ou sous-traitance via ESN — disponible immédiatement.",
      trap: "Donner un chiffre différent de celui annoncé par l'agent, ou négocier à chaud."
    },
    {
      id: "q-rgpd", theme: "carriere",
      q: "Comment intégrez-vous la protection des données personnelles dans vos tests ?",
      short: "« Je ne mets jamais de données réelles dans mes jeux de test, je vérifie ce que l'API renvoie, et je signale toute fuite ou exposition de données comme une anomalie majeure. »",
      points: [
        "<b>Jeux de données</b> : comptes de test fictifs ou anonymisés ; jamais de copie de production non anonymisée.",
        "<b>Réponses API</b> : pas de données personnelles inutiles, pas de données d'un autre client — je teste le contrôle d'accès (modifier un identifiant dans la requête et vérifier que l'accès est refusé).",
        "<b>Écrans et logs</b> : pas de numéro de compte complet, pas de mot de passe, pas de code ; je vérifie ce qui apparaît dans les traces.",
        "<b>Banque</b> : authentification forte (DSP2), gestion de session, consentements et mentions.",
        "<b>IA</b> : jamais de données client, de secrets ou de jetons dans un prompt ; je vérifie la politique d'outil de l'entreprise.",
        "<b>Réflexe</b> : dès que je vois passer une donnée sensible hors de son périmètre, c'est une anomalie — pas un détail."
      ],
      example: "BRED : environnement bancaire, jeux de test non réels, contrôles SQL en lecture. Accor : aucune donnée client réelle dans les jeux de test.",
      trap: "Répondre « ce n'est pas mon sujet, c'est la conformité ». Le QA voit passer les données avant tout le monde."
    }
  ];
  extra.forEach(function (q) { P.qa.push(q); });

  /* --- faits vérifiés (section Épargne) --- */
  P.facts = [
    { fait: "Livret A — taux", valeur: "1,7 % net", source: "economie.gouv.fr, banque-france.fr", date: "1er août 2026", st: "rev" },
    { fait: "LDDS — taux", valeur: "1,7 % net (indexé sur le Livret A)", source: "info.gouv.fr", date: "1er août 2026", st: "rev" },
    { fait: "LEP — taux", valeur: "2,5 % net (maintenu)", source: "economie.gouv.fr", date: "1er août 2026", st: "rev" },
    { fait: "CEL — taux", valeur: "1,0 % net", source: "LégiFiscal", date: "1er février 2026", st: "rev" },
    { fait: "Plafonds", valeur: "Livret A 22 950 € · LDDS 12 000 € · LEP 10 000 € · Livret Jeune 1 600 € · PEL 61 200 € · CEL 15 300 €", source: "service-public.fr, economie.gouv.fr", date: "2026", st: "stable" },
    { fait: "LEP — condition de revenus", valeur: "RFR ≤ 23 028 € pour 1 part (métropole), + 6 149 € par demi-part", source: "service-public.gouv.fr (F2367)", date: "2026", st: "rev" },
    { fait: "Unicité", valeur: "Un seul Livret A et un seul LDDS par personne (contrôle fiscal à l'ouverture)", source: "service-public.fr, bforbank.com", date: "2026", st: "stable" },
    { fait: "Règle de la quinzaine", valeur: "Versement du 1er au 15 → intérêts dès le 16 ; du 16 à la fin du mois → le 1er du mois suivant", source: "bforbank.com (FAQ Livret A)", date: "2026", st: "stable" },
    { fait: "Minimum BforBank", valeur: "10 € par versement ou retrait ; solde du livret ≥ 10 € ; virements uniquement", source: "bforbank.com (FAQ Livret A)", date: "2026", st: "stable" },
    { fait: "Livret Bfor+ (CSL)", valeur: "3,5 % brut pendant 12 mois, offre jusqu'au 3 décembre 2026 ; dépôt initial ≥ 10 €", source: "newsroom.bforbank.com, bforbank.com", date: "2 novembre 2026", st: "rev" },
    { fait: "BforLife (assurance-vie)", valeur: "3,26 % net en 2025", source: "bforbank.com", date: "2026", st: "rev" },
    { fait: "PEA / PEA-PME / CTO", valeur: "PEA 150 000 € de versements · PEA-PME 225 000 € (plafond cumulé) · CTO sans plafond · PFU 30 %", source: "economie.gouv.fr, bforbank.com", date: "2026", st: "stable" },
    { fait: "Garantie des dépôts", valeur: "100 000 € par client et par banque (FGDR)", source: "bforbank.com", date: "2026", st: "stable" },
    { fait: "BforBank", valeur: "Banque en ligne du groupe Crédit Agricole, créée en 2009", source: "credit-agricole.com", date: "2026", st: "stable" }
  ];

  /* --- section « à compléter » : libellés des huit souvenirs --- */
  P.todoLabels = {
    0: "Taille de la squad Accor (devs, QA, BA)",
    1: "Ta réussite Accor en 3 phrases (problème, action, résultat)",
    2: "Combien de réservations / clients concernés par cette réussite",
    3: "Combien de scénarios Gherkin et de campagnes menées chez Accor",
    4: "Un exemple où tu as dit non à temps (Go/NoGo)",
    5: "Le temps gagné grâce à l'IA chez BRED (chiffre honnête)",
    6: "Ta réussite BRED en 3 phrases",
    7: "Un souvenir où tu as challengé un PO ou un BA",
    8: "Comment tu as réécrit ce souvenir (tes faits)",
    9: "Ce que tu as réellement partagé avec une équipe (IA)",
    10: "Effectifs exacts de ta squad Accor",
    11: "Ta banque au quotidien / ton observation du parcours BforBank",
    12: "Le TJM ou la fourchette annoncés par ton agent",
    13: "Un bug qui t'a échappé ou un échec — ton souvenir réel"
  };
})();
