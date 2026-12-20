/* =========================================================================
   Données — pitchs prêts à l'oral (ordre conseillé : Accor puis BRED)
   ========================================================================= */
Object.assign(window.PREP, {
  pitches: [
    {
      id: "tour",
      tab: "Tour de table · 20 s",
      dur: "20 s",
      title: "Tour de table — te situer en trois phrases, puis rendre la parole",
      when: "Étape 1 · dès les présentations, avant que le client ne présente le besoin",
      blocks: [
        {
          label: "À dire",
          type: "say",
          text: "« Bonjour, je suis Thasin Jahangir, ingénieur QA. Quinze ans de tests logiciels : trois ans chez BRED Banque Populaire sur la recette fonctionnelle bancaire, et trois ans et demi chez Accor comme lead QA mobile sur des applications iOS et Android déployées dans plus de cent pays. Je travaille sur le web, le mobile et l'API. Je vous laisse présenter le besoin ; je détaillerai ensuite les missions les plus proches. »"
        },
        {
          label: "Version 12 secondes (le modèle de la fiche commerciale)",
          type: "say",
          text: "« Je suis QA fonctionnel depuis quinze ans ; j'ai travaillé dans la banque, l'hôtellerie et le cloud. Je vous laisse présenter le besoin, et je détaillerai ensuite les missions les plus proches. »"
        },
        {
          label: "Points de passage (si tu perds le fil)",
          type: "list",
          items: [
            "<b>Trois familles de secteurs</b> : banque (BRED), hôtellerie (Accor), cloud souverain (Oodrive).",
            "<b>Deux chiffres</b> à laisser traîner : 3 ans en banque, 3 ans et demi en mobile.",
            "<b>La phrase de sortie</b> : « Je vous laisse présenter le besoin » — tu rends la parole au client, c'est ce qu'il attend."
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
          label: "1 · Contexte et équipe",
          type: "list",
          items: [
            "Premier groupe hôtelier européen ; applications iOS et Android déployées dans <b>plus de 100 pays</b>.",
            "Squad « parcours de réservation » : <b>PO</b>, développeurs iOS / Android et backend, <b>QA</b>, <b>Scrum Master</b> <span class='todo'>complète avec les effectifs réels : combien de devs, combien de QA, qui faisait les BA ?</span>",
            "Rôle : <b>Mobile QA Lead</b> — je concevais les cas de test, je menais les campagnes fonctionnelles, TNR et compatibilité, je suivais les anomalies jusqu'au re-test et je portais le Go/NoGo auprès du product management.",
            "Sept. 2019 – déc. 2022 : <b>3 ans 4 mois</b>."
          ]
        },
        {
          label: "2 · Le process, dans l'ordre",
          type: "list",
          items: [
            "<b>Analyse</b> : lecture des US avec le PO, critères d'acceptation, questions de testabilité dès la conception.",
            "<b>Conception</b> : cas de test du parcours E2E critique — connexion, recherche d'hôtel, disponibilités, chambre / tarif / options, devises, paiement, confirmation ; formalisation <b>Gherkin</b> des scénarios.",
            "<b>Jeux de données</b> : hôtels, tarifs, devises, moyens de paiement, comptes de test par pays.",
            "<b>Exécution</b> : fonctionnel + non-régression + compatibilité sur <b>appareils réels et BrowserStack</b>.",
            "<b>Anomalies</b> : analyse des échanges réseau sous <b>Charles Proxy</b>, qualification dans Jira / Xray avec criticité, impact, étapes, logs et captures, suivi jusqu'au re-test.",
            "<b>Reporting</b> : Go/NoGo auprès du product management.",
            "<b>Cérémonies</b> : daily, refinement, sprint planning, démo, rétrospective ; 3 Amigos sur les US à fort enjeu."
          ]
        },
        {
          label: "3 · Outils, reliés à la fiche de poste",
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
          label: "4 · Fonctionnalité que je connais à fond : le paiement multi-devises",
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
          label: "5 · Une réussite sur le projet",
          type: "say",
          text: "« <span class='todo'>Raconte UNE réussite à toi en 3 phrases : le problème, ce que tu as fait, le résultat.</span> »"
        },
        {
          label: "Angle conseillé pour la réussite",
          type: "list",
          items: [
            "Un défaut détecté avant la mise en production sur un parcours de paiement ou une devise, et son impact évité <span class='todo'>— chiffre : combien de réservations / clients concernés selon toi, combien de bugs ou de scénarios.</span>",
            "Un scénario E2E ou un jeu de données qui a servi de référence à l'équipe <span class='todo'>— combien de scénarios Gherkin, combien de campagnes menées.</span>",
            "Un Go/NoGo défendu avec des preuves <span class='todo'>— un exemple où tu as dit non à temps et ce qui s'est passé.</span>"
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
          label: "1 · Contexte et équipe",
          type: "list",
          items: [
            "BRED Banque Populaire ; projet <b>ARGOS</b> : mise en place d'une chaîne décisionnelle pour la <b>facturation électronique</b>, périmètre <b>B2B / B2C</b>, avec transmission des données à l'administration fiscale pour moderniser la collecte et le contrôle de la TVA.",
            "Environnement : <b>Jira, Xray, SQL Oracle, Mainframe, Corcentric, ServiceNow, Confluence</b>, Agile / Scrum.",
            "Équipe : comptabilité (métier), DSI propriétaire des données, Business Analysts, développeurs, QA — collaboration quotidienne en Scrum.",
            "Consultant QA Senior freelance, Paris, <b>avril 2023 – mai 2026 (3 ans)</b>."
          ]
        },
        {
          label: "2 · Ce que je faisais",
          type: "list",
          items: [
            "<b>Recette IT</b> du nouvel outil B2B de facturation électronique : conception des cas de test et des <b>cahiers de recette sous Xray / Jira</b>, à partir des user stories.",
            "<b>Contrôles SQL</b> de la reprise de données : vérifier que les données de l'ancienne base (base COM) sont correctement reprises dans la nouvelle base, <b>sur la bonne source</b>.",
            "<b>Exécution</b> des campagnes fonctionnelles et de non-régression, suivi des anomalies, reporting d'avancement au daily.",
            "Interface avec la comptabilité, la DSI, les BA et les développeurs."
          ]
        },
        {
          label: "3 · Contrôles SQL — ce que je vérifie concrètement",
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
          label: "4 · L'IA dans mon travail — ce qu'elle m'a permis de faire",
          type: "list",
          items: [
            "<b>Usage n°1 — brouillon de cas de test</b> : à partir de l'US et des critères d'acceptation, je demande les cas passants, les cas limites, les cas d'erreur et les jeux de données, puis je relis et je corrige.",
            "<b>Usage n°2 — reformulation Gherkin</b> : passer d'une description métier en texte à des scénarios « Étant donné / Quand / Alors » lisibles par le BA et le PO.",
            "<b>Usage n°3 — requêtes de contrôle</b> : proposer une première version de requêtes SQL de contrôle (volumétrie, doublons, agrégats), que je valide ensuite sur la base réelle.",
            "<b>Usage n°4 — synthèse</b> : transformer mes notes de campagne en compte rendu ou en points d'avancement pour le daily.",
            "<b>Le temps gagné</b> : <span class='todo'>chiffre honnête à toi — par exemple « la conception d'un lot de cas passait de X heures à Y », ou « un quart de temps en moins sur la phase de conception ».</span>",
            "<b>Ce que je ne lui confie jamais</b> : données clients ou données de production, décisions de qualité, vérité métier. Un seul mot de passe, un seul extrait de donnée réelle : non."
          ]
        },
        {
          label: "5 · Comment je vérifie ce que l'IA produit",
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
          label: "6 · Une réussite sur le projet",
          type: "say",
          text: "« <span class='todo'>Trois phrases : le problème (une reprise de données douteuse, un lot de factures, une règle de TVA), ce que tu as fait (requête SQL, scénario, alerte), le résultat (données corrigées avant mise en service, anomalie évitée).</span> »"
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
          label: "Contexte",
          type: "list",
          items: [
            "Cloud souverain français, <b>3 produits critiques</b> : BoardNox (gouvernance des conseils d'administration), WebSynchro (synchronisation chiffrée), PostFiles (transfert sécurisé de gros fichiers).",
            "Janv. 2017 – avr. 2019 (2 ans 4 mois), Paris. Environnement : Jira, Zephyr, Ranorex, Nutanix, VMware, Confluence, Windows / macOS / Linux, Outlook."
          ]
        },
        {
          label: "Ce que j'y ai fait",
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
    tour: "Bonjour, je suis Thasin Jahangir, ingénieur QA. Quinze ans de tests logiciels : trois ans chez BRED Banque Populaire sur la recette fonctionnelle bancaire, et trois ans et demi chez Accor comme lead QA mobile sur des applications iOS et Android déployées dans plus de cent pays. Je travaille sur le web, le mobile et l'API. Je vous laisse présenter le besoin ; je détaillerai ensuite les missions les plus proches.",
    intro: "Mon parcours tient en trois époques. De 2007 à 2016, chez Profil Technology, un éditeur de logiciels : je teste Witigo, une gamme de contrôle parental sur Windows, macOS et Android, du plan de test à la non-régression et au support niveau 3. De 2016 à 2019, je passe par Vinci sur SAP BPC, Visiodent dans la santé et surtout Oodrive, le cloud souverain, où je structure la pratique QA de trois produits. En 2019, je rejoins Accor comme lead QA mobile : trois ans et demi sur les applications de réservation iOS et Android, déployées dans plus de 100 pays. Puis, d'avril 2023 à mai 2026, je suis chez BRED Banque Populaire sur la recette IT d'un outil de facturation électronique : cas de test et cahiers de recette sous Xray, contrôles SQL de reprise de données, en agile. Je travaille donc sur le web, le mobile et l'API. Je commence par la mission la plus proche de votre besoin : Accor pour le mobile et les parcours, puis BRED pour la banque.",
    accor: "Chez Accor, j'étais Mobile QA Lead sur la squad réservation : trois ans et quatre mois, de septembre 2019 à décembre 2022. Accor est le premier groupe hôtelier européen, et les applications iOS et Android sont déployées dans plus de cent pays. La squad réunissait le product owner, les développeurs iOS, Android et back-end, le QA et le Scrum Master. Je concevais les cas de test, je menais les campagnes fonctionnelles, la non-régression et la compatibilité, et je portais le Go/NoGo auprès du product management.\nMon process suivait l'ordre du sprint. J'analysais les user stories et les critères d'acceptation avec le PO. Je rédigeais le plan de test et les cas du parcours réservation : connexion, recherche d'hôtel, disponibilités, chambre, tarif, options, devise, paiement, confirmation, en Gherkin. Je préparais les jeux de données par pays et par devise. J'exécutais sur appareils réels et sur BrowserStack. Je qualifiais les anomalies dans Jira et Xray — criticité, étapes, logs, captures, trace réseau — et je les suivais jusqu'au re-test. Le reporting passait par le daily et un tableau de campagne à jour. Et dans les 3 Amigos, je posais la question gênante avant que le code n'existe.\nMa fonctionnalité de référence, c'est le paiement multi-devises. Devise de l'hôtel contre devise de paiement, taux de change affiché et sa date, montant converti, arrondi, devise sans décimale comme le yen. Côté cas d'erreur : taux expiré entre l'affichage et le paiement, carte refusée, échec 3DS, perte de réseau, double clic sur Payer avec le contrôle d'idempotence. Sous Charles Proxy, je lisais la requête et la réponse — code HTTP, montant, devise, clé d'idempotence — pour dire si le défaut venait de l'application ou de l'API. Et pour le mobile natif : notifications push sur les trois états de l'application, installation et mises à jour, reprise après fermeture, TestFlight pour les builds, Crashlytics pour les crashs.",
    bred: "Chez BRED Banque Populaire, trois ans, d'avril 2023 à mai 2026 : la recette IT d'ARGOS, la chaîne décisionnelle de facturation électronique, B2B et B2C, avec la transmission des données à l'administration fiscale pour moderniser la collecte et le contrôle de la TVA. L'équipe réunissait la comptabilité côté métier, la DSI propriétaire des données, les business analysts, les développeurs et les QA, en Scrum.\nJe rédigeais les cas de test et les cahiers de recette sous Xray à partir des user stories, je pilotais les campagnes fonctionnelles et de non-régression, je suivais les anomalies et je reportais l'avancement au daily. Mon apport, ce sont les contrôles SQL Oracle sur la reprise de données : la volumétrie entre source et cible, les doublons, l'intégrité référentielle, les sommes TTC et TVA, et surtout la vérification que chaque donnée provenait de la bonne source. Ces requêtes étaient rejouées à chaque vague de reprise et leurs résultats conservés comme preuves.\nSur l'IA, trois usages : le brouillon de cas de test à partir des critères d'acceptation, la reformulation Gherkin, et les requêtes de contrôle. Je relis chaque sortie contre la spécification, je fais valider par le BA tout ce qui touche une règle de gestion, et je ne lui confie jamais de données clients ni de données de production.",
    oodrive: "Chez Oodrive, le cloud souverain français, de janvier 2017 à avril 2019, j'ai structuré la pratique QA de trois produits critiques : BoardNox, WebSynchro et PostFiles. Modèles de plans de test, critères d'entrée et de sortie, workflow de gestion des anomalies dans Jira et Zephyr, campagnes fonctionnelles et non-régression des versions majeures. La compatibilité multi-OS Windows et macOS sur ferme de machines virtuelles, le cross-browser et plusieurs versions d'Outlook. L'automatisation de la non-régression avec Ranorex, et le support niveau 3 des comptes clés.",
    autres: "Les missions complémentaires, en trente secondes chacune. Visiodent, éditeur santé en 2019 : responsable qualité de Veasy, parcours métier et exigences réglementaires, avec la lecture de la Carte Vitale dans les scénarios, plans de test, matrices de couverture, non-régression et management d'une équipe de testeurs. Vinci Construction, fin 2016 : recette fonctionnelle d'applications de consolidation financière sous SAP BPC, conformité, intégrité et cohérence des états financiers. Et Profil Technology, neuf ans et demi de 2007 à 2016 : Witigo, contrôle parental développé de zéro sur Windows, macOS et Android, dont la recette d'une brique de détection d'images fondée sur des approches d'IA précoces — mon exemple de test d'un composant IA.",
    conclusion: "Cette mission m'intéresse pour trois raisons. Le métier de l'épargne : des règles de gestion concrètes — plafonds, versements, clôture — que j'aime tester parce qu'elles se démontrent. La squad : un QA qui participe aux 3 Amigos, qui challenge les US et qui porte les scénarios de bout en bout, c'est ma façon de travailler depuis Accor et BRED. Et enfin la méthode : contribuer à l'outillage et à la communauté, y compris sur l'IA, c'est quelque chose que j'ai déjà fait et que je peux recommencer. Quelles sont les prochaines étapes ?",
    "ask-projet": "Les six questions à poser sur le projet. Un : comment est composée la squad Front Épargne aujourd'hui — PO, BA, développeurs, QA, Scrum Master ? Deux : quels produits et parcours d'épargne sont dans le périmètre, et quelles sont les priorités des prochains mois ? Trois : quelle est la part de tests manuels et automatisés, et qui porte l'automatisation ? Quatre : comment se déroulent concrètement les 3 Amigos ? Cinq : les tests mobiles tournent-ils sur appareils physiques, sur BrowserStack, ou les deux ? Six : comment se fait la coordination avec les QA des squads back ?",
    "ask-fin": "Deux questions pour la fin. Quel est aujourd'hui, selon vous, le principal point de douleur de la squad sur la recette ? Et comment se passe l'arrivée d'un consultant QA dans la squad : formation sur l'outillage, accès aux environnements, qui est le référent ?"
  }
});
