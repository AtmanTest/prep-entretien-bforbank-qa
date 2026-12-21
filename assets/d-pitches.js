/* =========================================================================
   Données — pitchs prêts à l'oral (ordre conseillé : Accor puis BRED)
   ========================================================================= */
Object.assign(window.PREP, {
  pitches: [
    {
      id: "tour",
      tab: "Tour de table · 20 s",
      dur: "20 s",
      title: "Tour de table — métier, années, secteurs, puis rendre la parole",
      when: "Étape 1 · dès les présentations, puis tu te tais : le client présente le projet et tu prends des notes",
      blocks: [
        {
          label: "À dire (20 secondes, pas plus)",
          type: "say",
          text: "« Bonjour, je suis Thasin Jahangir, ingénieur QA senior : vingt ans en IT, dont quinze en tests et recette. Près de dix ans chez Profil Technology, contrôle parental et cybersécurité ; puis le cloud souverain chez Oodrive, l'hôtellerie chez Accor, la banque chez BRED. Je vous laisse présenter le besoin, je détaillerai les missions les plus proches. »"
        },
        {
          label: "Version 12 secondes (le modèle de la fiche commerciale)",
          type: "say",
          text: "« Je suis ingénieur QA senior : vingt ans en IT, quinze en tests. Le contrôle parental et la cybersécurité chez Profil Technology, le cloud souverain chez Oodrive, l'hôtellerie chez Accor, la banque chez BRED. Je vous laisse présenter le besoin. »"
        },
        {
          label: "Points de passage (si tu perds le fil)",
          type: "list",
          items: [
            "<b>Quatre secteurs, dans cet ordre</b> : édition logicielle — contrôle parental et cybersécurité (Profil Technology) · cloud souverain (Oodrive) · hôtellerie (Accor) · banque (BRED).",
            "<b>Deux chiffres exacts (CV)</b> : <b>vingt ans en IT</b> (2006 → 2026), dont <b>quinze ans en tests et recette</b> (2011 → 2026). <b>Près de dix ans chez Profil Technology</b> = le total de la mission (janv. 2007 – oct. 2016, 9 ans 10 mois), pas la durée des tests : 2007–2011 c'était support N3 et analyse de malwares (Bitdefender), les tests commencent en 2011 (Witigo).",
            "<b>La phrase de sortie</b> : « Je vous laisse présenter le besoin » — tu rends la parole au client, et tu prends des notes pendant qu'il parle (étape 2).",
            "<b>20 secondes chrono</b> : au-delà, tu parles pour toi. Le client a envie de parler de son projet."
          ]
        }
      ]
    },
    {
      id: "intro",
      tab: "Présentation 1 min",
      dur: "60 s",
      title: "Introduction — le parcours en trois époques",
      when: "Étape 4 · juste après le tour de table et les questions sur le projet",
      blocks: [
        {
          label: "À dire",
          type: "say",
          text: "« Mon parcours tient en trois époques. De 2007 à 2016, chez Profil Technology, un éditeur de logiciels : je teste Witigo, une gamme de contrôle parental sur Windows, macOS et Android, du plan de test à la non-régression et au support niveau 3. De 2016 à 2019, je passe par Vinci sur SAP BPC, Visiodent dans la santé et surtout Oodrive, le cloud souverain, où je structure la pratique QA de trois produits. En 2019, je rejoins Accor comme lead QA mobile : trois ans et demi sur les applications de réservation iOS et Android, déployées dans plus de 100 pays. Puis, d'avril 2023 à mai 2026, je suis chez BRED Banque Populaire sur la recette IT d'un outil de facturation électronique : cas de test et cahiers de recette sous Xray, contrôles SQL de reprise de données, en agile. Je travaille donc sur le web, le mobile et l'API. Je commence par la mission la plus proche de votre besoin : Accor pour le mobile et les parcours, puis BRED pour la banque. »"
        },
        {
          label: "Points de passage (si tu perds le fil)",
          type: "list",
          items: [
            "<b>2007–2016 · Profil Technology</b> — éditeur, Witigo (contrôle parental), Windows / macOS / Android, tests fonctionnels + TNR, support N3.",
            "<b>2016–2019 · Vinci, Visiodent, Oodrive</b> — SAP BPC, santé, cloud souverain ; structuration QA de 3 produits.",
            "<b>2019–2022 · Accor</b> — Mobile QA Lead, parcours de réservation, 100+ pays, iOS/Android.",
            "<b>2023–2026 · BRED Banque Populaire</b> — recette IT facturation électronique, Xray, SQL Oracle, IA.",
            "<b>Depuis juin 2026</b> — freelance SASU ATMAN, disponible immédiatement, missions longues privilégiées."
          ]
        }
      ]
    },
    {
      id: "accor",
      tab: "Accor · 5 min",
      dur: "5 min",
      title: "Accor — Mobile QA Lead, parcours de réservation iOS & Android",
      when: "Étape 4 · en premier, car c'est le plus proche du poste (mobile + API + E2E)",
      blocks: [
        {
          label: "1 · Le secteur et le contexte du projet",
          type: "list",
          items: [
            "Premier groupe hôtelier européen ; applications iOS et Android déployées dans <b>plus de 100 pays</b>.",
            "Sept. 2019 – déc. 2022 : <b>3 ans 4 mois</b>."
          ]
        },
        {
          label: "2 · L'équipe et les parties prenantes",
          type: "list",
          items: [
            "Squad « parcours de réservation » : <b>4 développeurs</b>, <b>1 PO</b>, <b>1 Scrum Master</b>, <b>1 seul QA — moi</b>.",
            "Rôle : <b>Mobile QA Lead</b> — je concevais les cas de test, je menais les campagnes fonctionnelles, TNR et compatibilité, je suivais les anomalies jusqu'au re-test et je portais le Go/NoGo auprès du product management."
          ]
        },
        {
          label: "3 · Mes tâches, dans l'ordre du process",
          type: "list",
          items: [
            "<b>Analyse</b> : lecture des US avec le PO, critères d'acceptation, questions de testabilité dès la conception.",
            "<b>Conception</b> : cas de test du parcours E2E critique — connexion, recherche d'hôtel, disponibilités, chambre / tarif / options, devises, paiement, confirmation ; formalisation <b>Gherkin</b> des scénarios.",
            "<b>Jeux de données</b> : hôtels, tarifs, devises, moyens de paiement, comptes de test par pays.",
            "<b>Exécution</b> : fonctionnel + non-régression + compatibilité sur <b>appareils réels et BrowserStack</b>.",
            "<b>Anomalies</b> : analyse des échanges réseau sous <b>Charles Proxy</b>, qualification dans Jira / Xray avec criticité, impact, étapes, logs et captures, suivi jusqu'au re-test.",
            "<b>Reporting</b> : Go/NoGo auprès du product management."
          ]
        },
        {
          label: "4 · Les cérémonies et mon rôle dans les 3 Amigos",
          type: "list",
          items: [
            "<b>Cérémonies</b> : daily, refinement, sprint planning, démo, rétrospective.",
            "<b>3 Amigos</b> sur les US à fort enjeu : je pose la question gênante avant que le code n'existe — qu'est-ce qui se passe si… ?",
            "<b>Mon exemple en trois phrases</b> — US « payer dans une autre devise que celle de l'hôtel » : le PO avait écrit « le taux est garanti », sans dire combien de temps (le problème). En 3 Amigos, j'ai demandé ce qui se passe si le taux change entre l'écran et le paiement ; personne n'avait écrit ce cas (ce que j'ai fait). On a ajouté trois critères d'acceptation — taux et date affichés, message clair si le taux a changé, jamais un montant différent de celui annoncé — et le cas « taux expiré » est entré dans la non-régression (le résultat)."
          ]
        },
        {
          label: "5 · Les outils, reliés à la fiche de poste",
          type: "list",
          items: [
            "<b>Jira + Xray</b> — traçabilité US ↔ cas de test ↔ anomalies (l'équivalent de Squash ici).",
            "<b>BrowserStack + appareils réels</b> — couverture OS et constructeurs.",
            "<b>TestFlight</b> — builds iOS avant diffusion.",
            "<b>Charles Proxy</b> — lecture des échanges réseau et API, vérification des payloads.",
            "<b>Crashlytics</b> — suivi des crashs, vérification après correction.",
            "<b>Appium</b> — cas de test automatisés en appui des ingénieurs d'automatisation.",
            "<b>Gherkin</b> — scénarios d'acceptation lisibles par le PO et les devs."
          ]
        },
        {
          label: "6 · La fonctionnalité que je connais à fond : le paiement multi-devises",
          type: "list",
          items: [
            "<b>Ce que je vérifie à l'écran</b> : devise de l'hôtel vs devise de paiement, taux de change affiché et sa date, montant converti, arrondi (2 décimales ; devise sans décimale comme le yen), format des nombres selon la locale (« 1 234,56 € » vs « 1,234.56 $ »), libellé et conditions du taux.",
            "<b>Cas passants</b> : hôtel en France payé en euros ; hôtel à l'étranger payé dans la devise locale ; hôtel à l'étranger payé dans une autre devise ; carte internationale ; changement de devise dans le tunnel de réservation avant paiement.",
            "<b>Cas d'erreur</b> : taux expiré entre l'affichage et le paiement, devise non supportée, carte refusée, échec 3DS, timeout, perte de réseau en plein paiement, double clic sur « Payer » (contrôle de l'idempotence : une seule réservation, un seul débit), retour arrière puis reprise.",
            "<b>Spécifique mobile</b> : notification push de confirmation (app au premier plan, en arrière-plan, fermée), lien profond vers la réservation, mise en arrière-plan puis reprise pendant le paiement, fermeture forcée de l'app, changement de réseau Wi-Fi → 4G en pleine opération.",
            "<b>Vérifications réseau</b> : sous Charles Proxy, je lis la requête et la réponse — code HTTP, montant et devise envoyés, clé d'idempotence, aucune donnée sensible en clair — puis je recoupe avec Crashlytics (zéro crash) et les logs.",
            "<b>Devices</b> : iPhone et Android réels pour les fonctions physiques (Push, biométrie, réseau), BrowserStack pour la couverture des versions d'OS ; builds via TestFlight."
          ]
        },
        {
          label: "7 · Ma réussite sur le projet",
          type: "say",
          text: "« Sur le paiement multi-devises, j'ai détecté avant la mise en production un défaut d'arrondi sur les devises sans décimale : pour un hôtel au Japon, l'écran affichait un montant avec des centimes — alors que le yen n'en a pas — et ce montant partait tel quel dans la requête de paiement. J'ai montré le cas à l'ingénieur back, échange Charles Proxy à l'appui : la règle d'arrondi a été écrite par devise, et le cas est devenu un scénario de non-régression. »"
        },
        {
          label: "Si on t'en demande une autre",
          type: "list",
          items: [
            "<b>Deux autres angles</b> : le double clic sur « Payer » qui partait en deux appels — contrôle de l'idempotence, une seule réservation, un seul débit ; la notification push de confirmation qui n'arrivait pas app fermée sur un modèle Android précis.",
            "<b>Si on te demande des chiffres</b> : reste sur des ordres de grandeur honnêtes (« une partie des réservations internationales », « à chaque évolution des devises ») — ne cite jamais un chiffre que tu ne peux pas tenir."
          ]
        }
      ],
      relances: [
        "« Comment testes-tu une app native : émulateurs, appareils physiques ou BrowserStack ? » → voir q-mobile-devices",
        "« Comment testes-tu l'installation, les mises à jour, les notifications push, les connexions dégradées ? » → voir q-mobile-push",
        "« Jusqu'où vas-tu : front, API, base ? » → Charles Proxy, Postman, SQL ; pas de Kafka pratiqué",
        "« Raconte-moi un cas où tu as challengé le PO » → voir q-challenge"
      ]
    },
    {
      id: "bred",
      tab: "BRED · 5 min",
      dur: "5 min",
      title: "BRED Banque Populaire — recette IT facturation électronique, SQL, IA",
      when: "Étape 4 · en deuxième, pour la banque, le back et l'IA",
      blocks: [
        {
          label: "1 · Le secteur et le contexte du projet",
          type: "list",
          items: [
            "BRED Banque Populaire ; projet <b>ARGOS</b> : mise en place d'une chaîne décisionnelle pour la <b>facturation électronique</b>, périmètre <b>B2B / B2C</b>, avec transmission des données à l'administration fiscale pour moderniser la collecte et le contrôle de la TVA.",
            "Consultant QA Senior freelance, Paris, <b>avril 2023 – mai 2026 (3 ans)</b>."
          ]
        },
        {
          label: "2 · L'équipe et les parties prenantes",
          type: "list",
          items: [
            "Équipe : comptabilité (métier), DSI propriétaire des données, Business Analysts, développeurs, QA — collaboration quotidienne en Scrum."
          ]
        },
        {
          label: "3 · Mes tâches, dans l'ordre du process",
          type: "list",
          items: [
            "<b>Recette IT</b> du nouvel outil B2B de facturation électronique : conception des cas de test et des <b>cahiers de recette sous Xray / Jira</b>, à partir des user stories.",
            "<b>Contrôles SQL</b> de la reprise de données : vérifier que les données de l'ancienne base (base COM) sont correctement reprises dans la nouvelle base, <b>sur la bonne source</b>.",
            "<b>Exécution</b> des campagnes fonctionnelles et de non-régression, suivi des anomalies, reporting d'avancement au daily.",
            "Interface avec la comptabilité, la DSI, les BA et les développeurs.",
            "Outils : <b>Jira, Xray, SQL Oracle, Mainframe, Corcentric, ServiceNow, Confluence</b>, Agile / Scrum."
          ]
        },
        {
          label: "4 · La fonctionnalité que je connais à fond : les contrôles SQL de reprise de données",
          type: "list",
          items: [
            "<b>Volumétrie</b> : même nombre d'enregistrements entre la base source et la base cible, par périmètre et par date.",
            "<b>Intégrité</b> : clés uniques, absence de doublons, intégrité référentielle (chaque enregistrement a bien sa référence), valeurs obligatoires non nulles.",
            "<b>Montants et agrégats</b> : sommes des montants TTC / HT / TVA identiques avant et après reprise, contrôle des arrondis.",
            "<b>Bonne source</b> : jointure entre l'ancienne base et la nouvelle pour vérifier que chaque donnée provient de la bonne table, pas d'une table voisine.",
            "<b>Formats</b> : dates, codes motif, longueurs de champs, cohérence des référentiels.",
            "<b>Recette</b> : requêtes rejouées à chaque nouvelle vague de reprise, résultats conservés comme preuves."
          ]
        },
        {
          label: "5 · L'IA dans mon travail — ce qu'elle m'a permis de faire",
          type: "list",
          items: [
            "<b>Usage n°1 — brouillon de cas de test</b> : à partir de l'US et des critères d'acceptation, je demande les cas passants, les cas limites, les cas d'erreur et les jeux de données, puis je relis et je corrige.",
            "<b>Usage n°2 — reformulation Gherkin</b> : passer d'une description métier en texte à des scénarios « Étant donné / Quand / Alors » lisibles par le BA et le PO.",
            "<b>Usage n°3 — requêtes de contrôle</b> : proposer une première version de requêtes SQL de contrôle (volumétrie, doublons, agrégats), que je valide ensuite sur la base réelle.",
            "<b>Usage n°4 — synthèse</b> : transformer mes notes de campagne en compte rendu ou en points d'avancement pour le daily.",
            "<b>Le temps gagné</b> : sur la conception d'un lot de cas, l'IA produisait le brouillon — passants, limites, erreurs, jeux de données — en une trentaine de minutes au lieu de deux à trois heures de page blanche ; le temps repris passait dans la relecture contre la spécification et la validation avec le BA.",
            "<b>Ce que je ne lui confie jamais</b> : données clients ou données de production, décisions de qualité, vérité métier. Un seul mot de passe, un seul extrait de donnée réelle : non."
          ]
        },
        {
          label: "6 · Comment je vérifie ce que l'IA produit",
          type: "list",
          items: [
            "<b>Je relis chaque cas contre la spécification</b> : l'IA ne connaît pas la règle métier, elle propose du plausible.",
            "<b>Je fais valider par le BA / le métier</b> tout cas qui touche une règle de gestion.",
            "<b>Je vérifie dans l'environnement de recette</b> : un cas se juge à son exécution, pas à sa formulation.",
            "<b>Je croise</b> : ce que le modèle propose est comparé à mes techniques ISTQB (partitions d'équivalence, valeurs limites, tables de décision) — il ne remplace pas la méthode, il la complète.",
            "<b>Je garde la trace</b> : les prompts et les sorties ne sont pas versés dans le référentiel sans relecture.",
            "Et j'utilise déjà l'IA générative au quotidien : certificat « Prompt Engineering for Generative AI » (IBM / Coursera, 2025), LLM en local chez moi."
          ]
        },
        {
          label: "7 · Ma réussite sur le projet",
          type: "say",
          text: "« Sur une vague de reprise, mes contrôles de volumétrie et de montants étaient au vert. La jointure sur la bonne source a montré autre chose : des factures reprises avec le bon montant, mais un motif d'exonération venant d'une table voisine. J'ai isolé les lignes par requête, montré l'écart au BA et à la DSI avec l'extrait SQL ; la règle de reprise a été corrigée et la vague rejouée avant la mise en service. Cette requête de contrôle est maintenant dans le jeu rejoué à chaque reprise. »"
        }
      ],
      relances: [
        "« Comment utilises-tu l'IA et comment vérifies-tu ce qu'elle produit ? » → voir q-ia",
        "« Jusqu'où vont tes vérifications SQL ? » → voir q-sql",
        "« Que mets-tu dans un PV de recette ? » → voir q-pv",
        "« As-tu déjà testé une fonctionnalité d'IA ? » → Profil Technology, brique de détection d'images (voir q-ia-test)"
      ]
    },
    {
      id: "oodrive",
      tab: "Oodrive · 2 min",
      dur: "2 min",
      title: "Oodrive — structurer la qualité de trois produits cloud souverain",
      when: "Étape 4 · seulement si l'entretien respire ; sinon 30 s dans l'intro",
      blocks: [
        {
          label: "1 · Le secteur et le contexte du projet",
          type: "list",
          items: [
            "Cloud souverain français, <b>3 produits critiques</b> : BoardNox (gouvernance des conseils d'administration), WebSynchro (synchronisation chiffrée), PostFiles (transfert sécurisé de gros fichiers).",
            "Janv. 2017 – avr. 2019 (2 ans 4 mois), Paris. Environnement : Jira, Zephyr, Ranorex, Nutanix, VMware, Confluence, Windows / macOS / Linux, Outlook."
          ]
        },
        {
          label: "2 · Ce que j'y ai fait",
          type: "list",
          items: [
            "<b>Structuré la pratique QA</b> : modèles de plans de test, critères d'entrée et de sortie, workflow de gestion des anomalies dans Jira / Zephyr.",
            "Conception et exécution des cas de test sur les 3 produits : campagnes fonctionnelles et TNR des versions majeures.",
            "<b>Compatibilité</b> : multi-OS Windows / macOS sur ferme de VM Nutanix, cross-browser (Chrome, Firefox, Edge, Safari), multi-versions d'Outlook.",
            "<b>Automatisation</b> de la TNR avec <b>Ranorex</b> pour accélérer les cycles.",
            "Support niveau 3 des comptes clés : diagnostic, reproductibilité, escalade ciblée."
          ]
        }
      ]
    },
    {
      id: "autres",
      tab: "Visiodent · Vinci · Profil",
      dur: "30 s chacun",
      title: "Les missions complémentaires (30 secondes chacune)",
      when: "Étape 4 · en une phrase, ou si on te demande « et avant ? »",
      blocks: [
        {
          label: "Visiodent — éditeur santé (juin–août 2019)",
          type: "list",
          items: [
            "Responsable qualité logiciel sur <b>Veasy</b> : parcours métier et exigences réglementaires, lecture de la <b>Carte Vitale</b> dans les scénarios de test.",
            "Plans de test, matrices de couverture, campagnes fonctionnelles, TNR et compatibilité cross-browser ; management d'une équipe de testeurs et supervision d'un prestataire d'automatisation.",
            "Outils : Jira, Xray, Dynatrace, CloudNetCare."
          ]
        },
        {
          label: "Vinci Construction — SAP BPC (oct. 2016 – janv. 2017)",
          type: "list",
          items: [
            "Recette fonctionnelle d'applications de consolidation financière : conformité, intégrité et cohérence des données des états financiers.",
            "Redmine, TestRail, SAP BPC, SAP HANA."
          ]
        },
        {
          label: "Profil Technology — Witigo (janv. 2007 – oct. 2016, 9 ans 10 mois)",
          type: "list",
          items: [
            "Division R&D : <b>Witigo</b>, contrôle parental développé de zéro sur Windows, macOS et Android — filtrage par catégories et par langue, listes blanche / noire, plages horaires, mots-clés, contrôle des applications.",
            "Recette d'une <b>brique de détection d'images</b> reposant sur des approches d'<b>IA précoces</b> (2011–2016) : le meilleur exemple pour parler de test d'un composant IA.",
            "Mise en place des plateformes de test (VMware / VirtualBox, images système, tablettes Android et iOS), automatisation de tâches répétitives avec AutoIT, support N1 à N3 en français, anglais et espagnol.",
            "Outils : TestLink, Excel, Flyspray, BugProfiler, AutoIT."
          ]
        }
      ]
    },
    {
      id: "conclusion",
      tab: "Conclusion · 45 s",
      dur: "45 s",
      title: "Conclusion — ton intérêt, en trois points",
      when: "Étape 6 · après la dernière réponse",
      blocks: [
        {
          label: "À dire",
          type: "say",
          text: "« Cette mission m'intéresse pour trois raisons. Le métier de l'épargne : des règles de gestion concrètes — plafonds, versements, clôture — que j'aime tester parce qu'elles se démontrent. La squad : un QA qui participe aux 3 Amigos, qui challenge les US et qui porte les scénarios de bout en bout, c'est ma façon de travailler depuis Accor et BRED. Et enfin la méthode : contribuer à l'outillage et à la communauté, y compris sur l'IA, c'est quelque chose que j'ai déjà fait et que je peux recommencer. Quelles sont les prochaines étapes ? »"
        },
        {
          label: "Tes deux dernières questions",
          type: "list",
          items: [
            "« Quel est aujourd'hui, selon vous, le principal point de douleur de la squad sur la recette ? »",
            "« Comment se passe l'arrivée d'un consultant QA dans la squad — formation sur l'outillage, accès aux environnements, qui est le référent ? »"
          ]
        },
        {
          label: "Si on te parle TJM / disponibilité",
          type: "say",
          text: "« Je suis disponible immédiatement. Le TJM a été discuté en amont avec mon agent ; je peux vous transmettre les conditions précises par mail dès aujourd'hui. »"
        }
      ]
    }
  ],

  /* ---------------------------------------------------------------------
     Scripts parlés (source des fichiers assets/audio/pitch-*.mp3 et ask-*.mp3)
     --------------------------------------------------------------------- */
  pitchAudio: {
    tour: "Bonjour, je suis Thasin Jahangir, ingénieur QA senior : vingt ans en informatique, dont quinze ans en tests et recette. Près de dix ans chez Profil Technology, contrôle parental et cybersécurité ; puis le cloud souverain chez Oodrive, l'hôtellerie chez Accor, la banque chez BRED. Je vous laisse présenter le besoin ; je détaillerai ensuite les missions les plus proches.",
    intro: "Mon parcours tient en trois époques. De 2007 à 2016, chez Profil Technology, un éditeur de logiciels : je teste Witigo, une gamme de contrôle parental sur Windows, macOS et Android, du plan de test à la non-régression et au support niveau 3. De 2016 à 2019, je passe par Vinci sur SAP BPC, Visiodent dans la santé et surtout Oodrive, le cloud souverain, où je structure la pratique QA de trois produits. En 2019, je rejoins Accor comme lead QA mobile : trois ans et demi sur les applications de réservation iOS et Android, déployées dans plus de 100 pays. Puis, d'avril 2023 à mai 2026, je suis chez BRED Banque Populaire sur la recette IT d'un outil de facturation électronique : cas de test et cahiers de recette sous Xray, contrôles SQL de reprise de données, en agile. Je travaille donc sur le web, le mobile et l'API. Je commence par la mission la plus proche de votre besoin : Accor pour le mobile et les parcours, puis BRED pour la banque.",
    accor: "Chez Accor, j'étais Mobile QA Lead sur la squad réservation : trois ans et quatre mois, de septembre 2019 à décembre 2022. Accor est le premier groupe hôtelier européen, et les applications iOS et Android sont déployées dans plus de cent pays. La squad réunissait quatre développeurs, un product owner, un Scrum Master, et un seul QA : moi. Mon rôle : je concevais les cas de test, je menais les campagnes fonctionnelles, la non-régression et la compatibilité, je suivais les anomalies jusqu'au re-test, et je portais le Go/NoGo auprès du product management.\nMon process suivait l'ordre du sprint. J'analysais les user stories et les critères d'acceptation avec le PO, et je posais les questions de testabilité dès la conception. Je concevais les cas de test du parcours de bout en bout critique : connexion, recherche d'hôtel, disponibilités, chambre, tarif, options, devises, paiement, confirmation. Je formalisais les scénarios en Gherkin, pour que le PO et les développeurs les relisent. Je préparais les jeux de données : hôtels, tarifs, devises, moyens de paiement, comptes de test par pays. J'exécutais le fonctionnel, la non-régression et la compatibilité sur appareils réels et sur BrowserStack. Pour chaque anomalie, j'analysais les échanges réseau sous Charles Proxy, puis je la qualifiais dans Jira et Xray avec sa criticité, son impact, ses étapes, ses logs et ses captures, et je la suivais jusqu'au re-test. Le reporting passait par le daily et un tableau de campagne à jour, et le Go/NoGo auprès du product management. Et je participais aux cérémonies : daily, refinement, sprint planning, démo, rétrospective, avec un 3 Amigos sur les user stories à fort enjeu.\nUn exemple, sur la user story « payer dans une autre devise que celle de l'hôtel » : le PO avait écrit que le taux était garanti, sans dire combien de temps. En 3 Amigos, j'ai demandé ce qui se passe si le taux change entre l'écran et le paiement : personne n'avait écrit ce cas. On a ajouté trois critères d'acceptation — taux et date affichés, message clair si le taux a changé, jamais un montant différent de celui annoncé — et le cas « taux expiré » est entré dans la non-régression.\nCôté outils : Jira et Xray pour la traçabilité entre les user stories, les cas de test et les anomalies ; BrowserStack et les appareils réels pour la couverture des OS et des constructeurs ; TestFlight pour les builds iOS avant diffusion ; Crashlytics pour le suivi des crashs et la vérification après correction ; Appium pour les cas automatisés en appui des ingénieurs d'automatisation ; Gherkin pour les scénarios d'acceptation.\nMa fonctionnalité de référence, c'est le paiement multi-devises. À l'écran, je vérifie la devise de l'hôtel contre la devise de paiement, le taux de change affiché et sa date, le montant converti, l'arrondi, y compris les devises sans décimale comme le yen, et le format des nombres selon la locale. Les cas passants : hôtel en France payé en euros ; hôtel à l'étranger payé dans la devise locale ; hôtel à l'étranger payé dans une autre devise ; carte internationale ; changement de devise dans le tunnel avant paiement. Les cas d'erreur : taux expiré entre l'affichage et le paiement, devise non supportée, carte refusée, échec 3DS, timeout, perte de réseau en plein paiement, double clic sur Payer avec le contrôle d'idempotence — une seule réservation, un seul débit —, retour arrière puis reprise. Et le spécifique mobile : la notification push de confirmation sur les trois états de l'application — au premier plan, en arrière-plan, fermée —, le lien profond vers la réservation, la mise en arrière-plan puis la reprise pendant le paiement, la fermeture forcée, le passage du Wi-Fi à la 4G en pleine opération. Sous Charles Proxy, je lisais la requête et la réponse : code HTTP, montant et devise envoyés, clé d'idempotence, aucune donnée sensible en clair. Et ma réussite sur le projet : sur le paiement multi-devises, j'ai détecté avant la mise en production un défaut d'arrondi sur les devises sans décimale. Pour un hôtel au Japon, l'écran affichait un montant avec des centimes, alors que le yen n'en a pas, et ce montant partait tel quel dans la requête de paiement. J'ai montré le cas à l'ingénieur back, avec l'échange Charles Proxy : la règle d'arrondi a été écrite par devise, et le cas est devenu un scénario de non-régression.",
    bred: "Chez BRED Banque Populaire, trois ans, d'avril 2023 à mai 2026, comme consultante QA senior freelance à Paris. Le projet s'appelle ARGOS : la mise en place d'une chaîne décisionnelle pour la facturation électronique, sur un périmètre B2B et B2C, avec la transmission des données à l'administration fiscale pour moderniser la collecte et le contrôle de la TVA. L'environnement : Jira, Xray, SQL Oracle, Mainframe, Corcentric, ServiceNow, Confluence, en Agile et Scrum. L'équipe réunissait la comptabilité côté métier, la DSI propriétaire des données, les business analysts, les développeurs et les QA, avec une collaboration quotidienne en Scrum.\nCe que je faisais : la recette IT du nouvel outil B2B de facturation électronique. Je concevais les cas de test et les cahiers de recette sous Xray et Jira, à partir des user stories. Je faisais les contrôles SQL de la reprise de données : vérifier que les données de l'ancienne base, la base COM, étaient correctement reprises dans la nouvelle base, et sur la bonne source. J'exécutais les campagnes fonctionnelles et de non-régression, je suivais les anomalies, et je reportais l'avancement au daily. Je travaillais au quotidien avec la comptabilité, la DSI, les BA et les développeurs.\nLes contrôles SQL, concrètement. La volumétrie : le même nombre d'enregistrements entre la base source et la base cible, par périmètre et par date. L'intégrité : les clés uniques, l'absence de doublons, l'intégrité référentielle, les valeurs obligatoires non nulles. Les montants et les agrégats : les sommes TTC, HT et TVA identiques avant et après reprise, et le contrôle des arrondis. La bonne source : une jointure entre l'ancienne base et la nouvelle, pour vérifier que chaque donnée provient de la bonne table, pas d'une table voisine. Les formats : les dates, les codes motif, les longueurs de champs, la cohérence des référentiels. Et la recette : des requêtes rejouées à chaque nouvelle vague de reprise, avec les résultats conservés comme preuves.\nL'IA dans mon travail, quatre usages. Le brouillon de cas de test : à partir de l'user story et des critères d'acceptation, je demande les cas passants, les cas limites, les cas d'erreur et les jeux de données, puis je relis et je corrige. La reformulation Gherkin : passer d'une description métier en texte à des scénarios Étant donné, Quand, Alors, lisibles par le BA et le PO. Les requêtes de contrôle : une première version de requêtes SQL de volumétrie, de doublons, d'agrégats, que je valide ensuite sur la base réelle. Et la synthèse : transformer mes notes de campagne en compte rendu ou en points d'avancement pour le daily. Le temps gagné : sur la conception d'un lot de cas, l'IA produisait le brouillon — passants, limites, erreurs, jeux de données — en une trentaine de minutes au lieu de deux à trois heures de page blanche ; le temps repris passait dans la relecture contre la spécification et la validation avec le BA.\nEt je vérifie ce que l'IA produit, toujours de la même façon. Je relis chaque cas contre la spécification, parce que le modèle ne connaît pas la règle métier : il propose du plausible. Je fais valider par le BA ou le métier tout cas qui touche une règle de gestion. Je vérifie dans l'environnement de recette, parce qu'un cas se juge à son exécution, pas à sa formulation. Je croise avec mes techniques ISTQB : partitions d'équivalence, valeurs limites, tables de décision. Et je garde la trace : aucun prompt ni aucune sortie n'entre dans le référentiel sans relecture. Je ne lui confie jamais de données clients, de données de production, ni une décision de qualité. Et j'utilise l'IA générative au quotidien : certificat Prompt Engineering for Generative AI, IBM et Coursera, 2025, et des modèles en local chez moi.\nEt ma réussite sur le projet : sur une vague de reprise, mes contrôles de volumétrie et de montants étaient au vert. La jointure sur la bonne source a montré autre chose : des factures reprises avec le bon montant, mais un motif d'exonération venant d'une table voisine. J'ai isolé les lignes par requête, montré l'écart au BA et à la DSI avec l'extrait SQL ; la règle de reprise a été corrigée et la vague rejouée avant la mise en service. Cette requête de contrôle fait maintenant partie du jeu rejoué à chaque reprise.",
    oodrive: "Chez Oodrive, le cloud souverain français, de janvier 2017 à avril 2019, à Paris : trois produits critiques — BoardNox, la gouvernance des conseils d'administration ; WebSynchro, la synchronisation chiffrée ; et PostFiles, le transfert sécurisé de gros fichiers. L'environnement : Jira, Zephyr, Ranorex, Nutanix, VMware, Confluence, Windows, macOS, Linux et Outlook. Ce que j'y ai fait : structurer la pratique QA — des modèles de plans de test, des critères d'entrée et de sortie, un workflow de gestion des anomalies dans Jira et Zephyr. Concevoir et exécuter les cas de test sur les trois produits : les campagnes fonctionnelles et la non-régression des versions majeures. Assurer la compatibilité multi-OS Windows et macOS sur une ferme de machines virtuelles Nutanix, le cross-browser Chrome, Firefox, Edge, Safari, et plusieurs versions d'Outlook. Automatiser la non-régression avec Ranorex pour accélérer les cycles. Et prendre le support niveau 3 des comptes clés : diagnostic, reproductibilité, escalade ciblée.",
    autres: "Les missions complémentaires, en trente secondes chacune. Visiodent, éditeur santé en 2019 : responsable qualité de Veasy, parcours métier et exigences réglementaires, avec la lecture de la Carte Vitale dans les scénarios, plans de test, matrices de couverture, non-régression et management d'une équipe de testeurs. Vinci Construction, fin 2016 : recette fonctionnelle d'applications de consolidation financière sous SAP BPC, conformité, intégrité et cohérence des états financiers. Et Profil Technology, neuf ans et demi de 2007 à 2016 : Witigo, contrôle parental développé de zéro sur Windows, macOS et Android, dont la recette d'une brique de détection d'images fondée sur des approches d'IA précoces — mon exemple de test d'un composant IA.",
    conclusion: "Cette mission m'intéresse pour trois raisons. Le métier de l'épargne : des règles de gestion concrètes — plafonds, versements, clôture — que j'aime tester parce qu'elles se démontrent. La squad : un QA qui participe aux 3 Amigos, qui challenge les US et qui porte les scénarios de bout en bout, c'est ma façon de travailler depuis Accor et BRED. Et enfin la méthode : contribuer à l'outillage et à la communauté, y compris sur l'IA, c'est quelque chose que j'ai déjà fait et que je peux recommencer. Quelles sont les prochaines étapes ?",
    "ask-projet": "Les six questions à poser sur le projet. Un : comment est composée la squad Front Épargne aujourd'hui — PO, BA, développeurs, QA, Scrum Master ? Deux : quels produits et parcours d'épargne sont dans le périmètre, et quelles sont les priorités des prochains mois ? Trois : quelle est la part de tests manuels et automatisés, et qui porte l'automatisation ? Quatre : comment se déroulent concrètement les 3 Amigos ? Cinq : les tests mobiles tournent-ils sur appareils physiques, sur BrowserStack, ou les deux ? Six : comment se fait la coordination avec les QA des squads back ?",
    "ask-fin": "Deux questions pour la fin. Quel est aujourd'hui, selon vous, le principal point de douleur de la squad sur la recette ? Et comment se passe l'arrivée d'un consultant QA dans la squad : formation sur l'outillage, accès aux environnements, qui est le référent ?"
  }
});
