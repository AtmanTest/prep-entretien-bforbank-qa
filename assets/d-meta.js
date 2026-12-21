/* =========================================================================
   Données — vue d'ensemble, déroulé, mapping fiche de poste → preuves
   ========================================================================= */
window.PREP = window.PREP || {};

Object.assign(window.PREP, {
  meta: {
    company: "BforBank",
    title: "Entretien QA Agile — Front Épargne",
    subtitle: "Fiche de préparation — version augmentée",
    candidate: "Thasin Jahangir",
    format: "45–60 min · 2 à 3 interlocuteurs · Paris La Défense ou visio",
    updated: "19 décembre 2026"
  },

  tldr: [
    {
      t: "Une idée, un exemple.",
      d: "Chaque affirmation s'appuie sur un fait vécu : Accor, BRED, Oodrive, Profil Technology. Jamais de généralité sans preuve."
    },
    {
      t: "Tu ne bluffes pas.",
      d: "Squash, Kafka, SoapUI : dis ce que tu n'as pas pratiqué, puis ce qui s'en rapproche et comment tu apprends. Un aveu précis rassure plus qu'une réponse floue."
    },
    {
      t: "Va au-delà du front.",
      d: "SQL Oracle, analyse des échanges API (Charles Proxy, Postman), cohérence front/back, contrats d'interface : c'est ce qui te distingue d'un testeur d'écran."
    },
    {
      t: "Le métier d'abord.",
      d: "Plafonds, versements, clôture, quinzaine d'intérêts : montre que tu comprends l'épargne, pas seulement le bouton « Valider »."
    },
    {
      t: "Le QA est un membre de la squad.",
      d: "3 Amigos, challenge des US, PV de recette, démo, rétrospective : tu es dans l'équipe, pas en bout de chaîne."
    },
    {
      t: "L'IA accélère, elle ne décide pas.",
      d: "Tu montres ce qu'elle t'a fait gagner, comment tu contrôles chaque sortie et ce que tu ne lui confies jamais (données clients, vérité métier)."
    }
  ],

  /* ---------------------------------------------------------------------
     Déroulé de l'entretien — 6 étapes
     --------------------------------------------------------------------- */
  steps: [
    {
      n: "01",
      title: "Tour de table",
      dur: "20 s",
      when: "Dès les présentations",
      audio: "assets/audio/pitch-tour.mp3",
      goal: "Te situer en trois phrases — métier, années d'expérience, secteurs — puis rendre la parole au client.",
      eval: "Clarté, capacité à synthétiser, ce que tu choisis de mettre en avant.",
      say: "« Bonjour, je suis Thasin Jahangir, ingénieur QA senior : vingt ans en IT, dont quinze en tests et recette. Près de dix ans chez Profil Technology, contrôle parental et cybersécurité ; puis le cloud souverain chez Oodrive, l'hôtellerie chez Accor, la banque chez BRED. Je vous laisse présenter le besoin, je détaillerai les missions les plus proches. »",
      tips: [
        "20 secondes maximum : le client a envie de parler de son projet.",
        "Les chiffres du CV : <b>20 ans en IT</b> (2006 → 2026), dont <b>15 ans en tests</b> (2011 → 2026) ; Profil Technology, <b>9 ans 10 mois</b> au total (2007–2016), tests à partir de 2011 (Witigo).",
        "Les <b>quatre secteurs</b> à citer : édition logicielle — contrôle parental et cybersécurité (Profil Technology) ; cloud souverain (Oodrive) ; hôtellerie (Accor) ; banque (BRED).",
        "Puis tu te tais : le client présente le projet et tu prends des notes (étape 2)."
      ]
    },
    {
      n: "02",
      title: "Le client présente le projet",
      dur: "5–10 min",
      when: "Juste après",
      audio: "assets/audio/step-02.mp3",
      spoken: "Pendant que le client présente le projet, mon crayon note six choses : la composition de la squad et le nombre de QA, les produits et parcours d'épargne concernés, les outils cités — Jira, Squash, Swagger, Postman, la solution d'automatisation —, le rythme des sprints et des mises en production, et ses mots exacts, que je réutiliserai plus tard. Je l'écoute sans l'interrompre, et quand c'est pertinent je place une seule phrase de liaison : tiens, c'est exactement le dispositif qu'on avait chez Accor, je vous en reparlerai si vous voulez. Pas plus : une phrase, et je rends la parole.",
      goal: "Écouter, noter, et placer une phrase de lien quand c'est naturel — pas plus.",
      eval: "Écoute active, pertinence des relances, compréhension du contexte (tribe, squad, produits).",
      notes: [
        "Composition de la squad et nombre de QA",
        "Produits et parcours d'épargne concernés (Livret A ? LDDS ? Bfor+ ? assurance-vie ? PEA ?)",
        "Outils cités : Jira, Squash, Swagger, Postman, solution d'automatisation",
        "Rythme : durée des sprints, cérémonies, démo, PV de recette, fréquence des MEP",
        "Mots exacts du client (à réutiliser plus tard) : « c'est un mot que je note »"
      ],
      tips: [
        "Une seule phrase de liaison par point commun, puis on rend la parole : « Tiens, c'est exactement le dispositif qu'on avait chez Accor, je vous en reparlerai si vous voulez. »",
        "Note les noms d'outils : ils te disent <b>lesquels citer ensuite</b> et lesquels tu dois honnêtement écarter.",
        "N'interromps pas. Prends des notes visibles : ça se voit et ça rassure."
      ]
    },
    {
      n: "03",
      title: "Tes questions sur le projet",
      dur: "3–4 min",
      when: "Après la présentation du besoin",
      audio: "assets/audio/ask-projet.mp3",
      goal: "Montrer que tu penses déjà squad, risque et méthode. Poser 4 à 6 questions ciblées.",
      eval: "Curiosité professionnelle, profondeur, capacité à poser les bonnes questions plutôt qu'à réciter.",
      askTop: [
        "« Comment est composée la squad Front Épargne aujourd'hui — PO, BA, devs, QA, Scrum Master ? Y a-t-il un QA dédié par squad ? »",
        "« Quels produits et parcours d'épargne sont dans le périmètre : Livret A, LDDS, Livret Bfor+, assurance-vie, PEA ? Et quelles sont les priorités des prochains mois ? »",
        "« Quelle est la part de tests manuels et automatisés, et qui porte l'automatisation : la squad ou une équipe dédiée ? »",
        "« Comment se déroulent concrètement les 3 Amigos : fréquence, participants, format Gherkin ou classique ? »",
        "« Les tests mobiles tournent sur appareils physiques, sur BrowserStack ou les deux ? Comment choisissez-vous les OS et appareils couverts ? »",
        "« Comment se fait la coordination avec les QA des squads back — rituels communs, canal dédié, contrats d'API partagés ? »"
      ],
      tips: [
        "Garde 2 questions pour la fin (étape 6) : tu ne vends pas tout maintenant.",
        "Si le client a déjà répondu à une question, ne la repose pas : enchaîne avec une question plus profonde (« et ce contrôle fiscal du Livret A unique, il est porté par votre back ou par le service ? »)."
      ]
    },
    {
      n: "04",
      title: "Ta présentation",
      dur: "1 min + 5 min + 5 min",
      when: "Cœur de l'entretien",
      audio: "assets/audio/step-04.mp3",
      spoken: "Ma présentation se passe en deux temps : une minute pour le parcours, puis environ cinq minutes par mission. Pour la minute d'introduction : mon parcours en trois époques — éditeur de 2007 à 2016, cloud et santé de 2016 à 2019, Accor puis BRED de 2019 à 2026 — et les trois types de tests : web, mobile, API. J'annonce ensuite que je commence par la mission la plus proche de votre besoin.\nPour chaque mission, je déroule toujours le même ordre. Le secteur du client et le contexte du projet. La composition de l'équipe : PO, BA, développeurs, QA, Scrum Master, et les parties prenantes. Mes tâches dans l'ordre du process : analyse des user stories et des critères d'acceptation, plan de test, jeux de données, exécution, anomalies avec criticité, description, logs et captures, suivi jusqu'à la clôture, reporting avec indicateurs. Les cérémonies agiles — daily, refinement, sprint planning, démo, rétrospective — et mon rôle dans les 3 Amigos, raconté comme une histoire : le problème, ce que j'ai fait, le résultat. Les outils, reliés aux attendus de la fiche de poste. Une fonctionnalité que je connais à fond : cas passants, cas d'erreur, ce que je vérifiais et comment. Et une réussite sur le projet.\nJe commence par Accor, pour le mobile et les parcours : le paiement multi-devises, les notifications push, l'installation et les mises à jour, la reprise après fermeture, les appareils réels, BrowserStack, TestFlight et Charles Proxy. Puis BRED, pour la banque : la facturation électronique, les contrôles SQL de reprise de données, et l'IA. Oodrive seulement s'il reste du temps. Et après chaque mission, je pose la question : est-ce que vous avez des questions avant que je passe à la suivante ?",
      goal: "Parcours en 1 minute, puis deux focus choisis : Accor (mobile, API) puis BRED (banque, SQL, IA). Oodrive seulement s'il reste du temps.",
      eval: "Structure, capacité à faire des liens avec le poste, précision technique, honnêteté.",
      blocks: [
        "<b>a) Introduction — 1 minute</b> : les trois époques du parcours (éditeur 2007–2016, cloud & santé 2016–2019, Accor puis BRED 2019–2026), les trois types de tests (web, mobile, API), puis annonce que tu commences par la mission la plus proche de leur besoin.",
        "<b>b) Pour chaque mission, dans cet ordre</b> : <b>1.</b> le secteur du client et le contexte du projet · <b>2.</b> la composition de l'équipe (PO, BA, développeurs, QA, Scrum Master) et les parties prenantes · <b>3.</b> tes tâches dans l'ordre du process : analyse des US et des critères d'acceptation, plan de test, jeux de données, exécution, anomalies (criticité, description, logs, captures), suivi jusqu'à la clôture, reporting avec indicateurs · <b>4.</b> les cérémonies agiles (daily, refinement, sprint planning, démo, rétrospective) et ton rôle dans les 3 Amigos, raconté comme une histoire : le problème, ce que tu as fait, le résultat · <b>5.</b> les outils, reliés aux attendus de la fiche de poste · <b>6.</b> une fonctionnalité que tu connais à fond : cas passants, cas d'erreur, ce que tu vérifiais et comment · <b>7.</b> une réussite sur le projet.",
        "<b>Accor — 5 minutes</b> : hôtellerie, squad réservation ; le paiement multi-devises en détail (devises, taux, arrondi, taux expiré, idempotence) ; le mobile natif : notifications push, installation et mises à jour, reprise après fermeture, devices réels, BrowserStack, TestFlight, et l'analyse des échanges avec Charles Proxy.",
        "<b>BRED — 5 minutes</b> : banque, projet ARGOS et facturation électronique ; la recette sous Xray ; les contrôles SQL sur la reprise de données ; la partie IA : ce qu'elle t'a permis de faire, comment tu l'utilises, le temps gagné, comment tu vérifies ce qu'elle produit.",
        "<b>Oodrive — 2 minutes si le temps le permet</b> : la structuration de la pratique QA de trois produits, le multi-OS, l'automatisation Ranorex.",
        "<b>La phrase de sortie</b>, après chaque mission : « Est-ce que vous avez des questions avant que je passe à la suivante ? »"
      ],
      tips: [
        "Ordre imposé par la pertinence : <b>Accor d'abord</b> (mobile + API + parcours E2E), <b>BRED ensuite</b> (banque + SQL + IA).",
        "Chronomètre mental : si tu n'as pas fini Accor au bout de 5 minutes, saute la partie « réussite » et garde-la pour les questions.",
        "Raconte en « je » : « je concevais les cas de test », pas « on testait ».",
        "Les réussites (bloc 7) et l'histoire des 3 Amigos sont des <b>exemples types</b> écrits pour te lancer : dis-les avec tes mots, et ne cite jamais un chiffre que tu ne peux pas tenir."
      ]
    },
    {
      n: "05",
      title: "Questions / réponses",
      dur: "15–20 min",
      when: "Échange libre",
      audio: "assets/audio/step-05.mp3",
      spoken: "Pendant les questions-réponses, quatre règles. Un : je réponds en deux temps — la phrase directe, en dix à quinze secondes, puis l'exemple vécu, en trente à quarante-cinq secondes. Deux : une idée par réponse ; si je dépasse deux minutes, je perds mon interlocuteur. Trois : si une question est incomprise, je la fais reformuler — vous voulez dire sur le volet jeu de données ou sur le scénario lui-même ? Quatre : si l'outil n'a pas été pratiqué, je le dis simplement et je rapproche — je n'ai pas utilisé Squash ; je connais Xray et Zephyr, qui reposent sur la même logique : exigence, cas de test, campagne, exécution, anomalie. Et quand on me demande : et si c'était chez nous ?, je réponds avec les règles du métier : plafond, versement minimum, clôture, quinzaine d'intérêts.",
      goal: "Répondre court, puis un exemple. C'est ici que se joue la différence avec les autres candidats.",
      eval: "Fiabilité, profondeur, capacité à dire ce que tu ne sais pas, à poser le risque, à challenger.",
      tips: [
        "Réponse en 2 temps : <b>la phrase directe</b> (10–15 s) puis <b>l'exemple vécu</b> (30–45 s).",
        "Une idée par réponse. Si tu dépasses 2 minutes, tu perds ton interlocuteur.",
        "Question incomprise : « Vous voulez dire sur le volet jeu de données ou sur le scénario lui-même ? »",
        "Outil non pratiqué : « Je ne l'ai pas utilisé. Ce que je connais, c'est Xray et Zephyr, qui reposent sur la même logique : exigence → cas de test → campagne → exécution → anomalie. »",
        "Quand on te demande « et si c'était chez nous ? », réponds avec les règles du métier : plafond, versement minimum, clôture, quinzaine d'intérêts."
      ]
    },
    {
      n: "06",
      title: "Conclusion et questions finales",
      dur: "1–2 min",
      when: "Fin de l'entretien",
      audio: "assets/audio/pitch-conclusion.mp3",
      goal: "Redire ton intérêt avec leurs mots, poser tes deux dernières questions, parler des prochaines étapes.",
      eval: "Motivation réelle, projection dans la mission, qualité du dernier échange.",
      say: "« Cette mission m'intéresse pour trois raisons : le métier de l'épargne, avec des règles de gestion concrètes — plafonds, versements, clôture — ; une squad produit complète dans laquelle je peux porter la recette et les scénarios de bout en bout ; et une attente forte sur la méthode et l'outillage, y compris sur l'IA, ce que je fais depuis trois ans. Quelles sont les prochaines étapes et quand souhaitez-vous un démarrage ? »",
      tips: [
        "Glisse une dernière preuve d'écoute : reprends le nom d'un outil ou d'un produit cité par le client.",
        "Deux questions te restent : « Quel est aujourd'hui votre principal point de douleur sur la recette ? » et « Comment se passe l'arrivée d'un consultant dans la squad ? »",
        "Ne parle pas de TJM en dernier : si le sujet vient, rappelle que le tarif est déjà négocié en amont avec ton agent et que tu es disponible immédiatement.",
        "Remercie, et propose de laisser tes références ou un exemple de cahier de recette anonymisé si besoin."
      ]
    }
  ],

  /* ---------------------------------------------------------------------
     Mapping fiche de poste → ce qu'ils vérifient → preuve dans ton CV
     level: ok = tu as la preuve / warn = à préparer ou à formuler / gap = manque assumé
     --------------------------------------------------------------------- */
  mapping: [
    { grp: "Mission", req: "Recette des US/Epic et E2E de la squad", what: "Sais-tu concevoir et exécuter des scénarios de bout en bout, pas seulement des écrans ?", proof: "Accor : parcours réservation complet de la connexion à la confirmation, cas de test E2E. BRED : cahiers de recette sous Xray à partir des US.", level: "ok", qa: "q-mobile-e2e" },
    { grp: "Mission", req: "Participer aux 3 Amigos et formaliser les tests d'acceptation (classique ou Gherkin)", what: "Raconte un atelier réel et montre un scénario Gherkin que tu as écrit.", proof: "Accor : formalisation Gherkin des scénarios du parcours réservation.", level: "ok", qa: "q-3amigos" },
    { grp: "Mission", req: "Challenger le PM sur les US et les tests d'acceptance", what: "Une story concrète où tu as trouvé un manque ou une ambiguïté avant la fabrication.", proof: "À raconter : angle plafond / cas limite / règle de gestion oubliée. Voir la réponse modèle.", level: "warn", qa: "q-challenge" },
    { grp: "Mission", req: "Vérifier la couverture des tests en liant les cahiers de test aux exigences (US)", what: "Peux-tu nommer la traçabilité dans un outil et montrer une matrice de couverture ?", proof: "Jira / Xray : cas de test liés aux US ; matrice de couverture et critères d'entrée/sortie chez Oodrive.", level: "ok", qa: "q-strategie" },
    { grp: "Mission", req: "Préparer les jeux de données et participer à l'élaboration des mocks pour les tests API", what: "Comment prépares-tu tes données ? As-tu déjà mocké un appel pour tester un écran ?", proof: "Jeux de données préparés à partir des règles métier (Accor, BRED). Mocks : à formuler honnêtement (Postman / Map Local Charles).", level: "warn", qa: "q-mocks" },
    { grp: "Mission", req: "Organiser les campagnes de tests et les exécuter en manuel ou en automatique", what: "Comment organises-tu une campagne : périmètre, ordre, critères d'entrée/sortie, suivi ?", proof: "Campagnes fonctionnelles, TNR et compatibilité chez Accor ; campagnes sous Xray chez BRED.", level: "ok", qa: "q-campagne" },
    { grp: "Mission", req: "Dérouler les tests de non-régression", what: "Comment maintiens-tu un référentiel TNR quand le produit bouge ?", proof: "Référentiel TNR sur les versions majeures chez Oodrive (3 produits) et Accor (apps iOS/Android).", level: "ok", qa: "q-campagne" },
    { grp: "Mission", req: "Analyser les résultats et remonter les anomalies", what: "Qu'est-ce qu'une bonne anomalie : que mets-tu dedans, qui re-testes-tu ?", proof: "Qualification avec analyse d'impact dans Jira/Xray (Accor) ; suivi jusqu'au re-test (BRED).", level: "ok", qa: "q-anomalie" },
    { grp: "Mission", req: "Communiquer sur l'état d'avancement de ses tests", what: "Quels indicateurs tu donnes à la squad chaque jour ?", proof: "Reporting d'avancement au daily (BRED) ; reporting Go/NoGo auprès du product management (Accor).", level: "ok", qa: "q-mep" },
    { grp: "Mission", req: "Rédiger et dérouler les scénarios end to end de la squad", what: "Différence entre ton scénario E2E et un cas de test d'écran ?", proof: "Parcours réservation Accor, de la connexion à la confirmation (dont paiement multi-devises).", level: "ok", qa: "q-strategie" },
    { grp: "Mission", req: "Rédiger le procès-verbal de recette", what: "Que contient un PV de recette, qui le signe, à quoi sert-il ?", proof: "Structure à préparer : périmètre, résultats par lot, anomalies résiduelles, réserves, décision, signatures. À raccrocher à tes bilans de recette.", level: "warn", qa: "q-pv" },
    { grp: "Mission", req: "Participer à la priorisation des scénarios à automatiser", what: "Sur quels critères choisis-tu ce qui passe en automatique ?", proof: "Ranorex pour la TNR Oodrive ; Appium en appui des ingénieurs d'automatisation chez Accor ; Playwright en side-project.", level: "ok", qa: "q-campagne" },
    { grp: "Mission", req: "Participer aux cérémonies agiles : daily, planning, démo, rétrospective", what: "Quel est ton rôle dans chacune ?", proof: "Agile / Scrum chez BRED et Accor depuis 2019 : daily, refinement, sprint planning, démo, rétrospective.", level: "ok", qa: "q-equipe" },
    { grp: "Transverse", req: "Contribuer à l'amélioration des pratiques et de l'outillage de test", what: "Qu'as-tu déjà changé dans la façon de tester d'une équipe ?", proof: "Oodrive : structuration complète de la pratique QA (modèles de plans de test, critères d'entrée/sortie, workflow d'anomalies Jira/Zephyr). Accor : Go/NoGo et repartition des campagnes.", level: "ok", qa: "q-industrie" },
    { grp: "Transverse", req: "Entretenir et mettre à jour le patrimoine documentaire de tests", what: "Comment gardes-tu la documentation vivante ?", proof: "Confluence, cahiers de recette Xray, modèles réutilisables (Oodrive, BRED).", level: "ok", qa: "q-strategie" },
    { grp: "Transverse", req: "Animer la communauté QA et l'amélioration continue", what: "As-tu déjà partagé une méthode avec d'autres QA ?", proof: "À raconter : partage de ton usage de l'IA et de ta méthode de conception de cas de test. Propose-le explicitement pour le chapter QA.", level: "warn", qa: "q-ia" },
    { grp: "Profil", req: "6 ans minimum de tests mobile, web et API en agile", what: "As-tu la séniorité attendue ?", proof: "15 ans de tests logiciels (2011–2026), 20 ans en IT ; web + mobile iOS/Android + API.", level: "ok", qa: "q-equipe" },
    { grp: "Profil", req: "Maîtrise des process et méthodologies de tests en agile (BDD, Gherkin)", what: "Pratiques-tu vraiment le Gherkin ou seulement le mot ?", proof: "Scénarios Gherkin rédigés sur le parcours réservation (Accor). Techniques ISTQB (partitions d'équivalence, valeurs limites, tables de décision, transitions d'état).", level: "ok", qa: "q-3amigos" },
    { grp: "Profil", req: "Maîtrise des outils de tests comme Jira, Squash", what: "Jira : oui. Squash : le connais-tu ou sauras-tu l'apprendre ?", proof: "Jira / Xray, Zephyr, TestRail, TestLink. Squash TM : non pratiqué — même logique, prise en main en quelques jours.", level: "warn", qa: "q-squash" },
    { grp: "Profil", req: "Expérience dans les tests avec l'IA", what: "Sais-tu utiliser l'IA pour tester ET contrôler ce qu'elle produit ?", proof: "Génération de cas de test assistée, prompt engineering (certificat IBM / Coursera 2025), LLM locaux ; et test d'une brique d'IA précoce chez Profil Technology.", level: "ok", qa: "q-ia" },
    { grp: "Profil", req: "Expérience dans les tests d'API", what: "Sais-tu lire un contrat d'interface et rejouer une requête ?", proof: "Postman (REST, JSON, HTTP, SOAP), analyse des échanges réseau sous Charles Proxy, Swagger/OpenAPI à nommer, SQL Oracle et Mainframe pour le back.", level: "ok", qa: "q-api" },
    { grp: "Profil", req: "Connaissance des produits bancaires — un vrai plus", what: "Connais-tu les règles de l'épargne réglementée ?", proof: "BRED : facturation électronique et conformité réglementaire, TVA, B2B/B2C. Épargne : fiche à connaître (voir la section 06 du site).", level: "warn", qa: "q-epargne" },
    { grp: "Profil", req: "Certification ISTQB — un vrai plus", what: "Es-tu certifié ?", proof: "Formation ISTQB Foundation Level (Learning Tree, 2015) : alors dis « formé ISTQB Foundation », jamais « certifié ISTQB ».", level: "warn", qa: "q-istqb" },
    { grp: "Technique", req: "Connaissance des requêtes SQL", what: "Sais-tu écrire une requête de contrôle sur des données migrées ?", proof: "BRED : contrôles SQL sur la reprise des données de l'ancienne base COM vers la nouvelle base, sur la bonne source.", level: "ok", qa: "q-sql" },
    { grp: "Technique", req: "Outils de tests API : Swagger, Postman, SoapUI, REST", what: "Lesquels as-tu pratiqués ?", proof: "Postman : oui (certificat Coursera « Tests d'API avec Postman »). Swagger : lecture du contrat, génération de collection. SoapUI : à rafraîchir.", level: "warn", qa: "q-api" },
    { grp: "Technique", req: "Connaissance en prompt IA", what: "Sais-tu construire un prompt utile et en vérifier la sortie ?", proof: "Prompt engineering quotidien ; certificat « Prompt Engineering for Generative AI » (IBM / Coursera, 2025).", level: "ok", qa: "q-ia" },
    { grp: "Comportemental", req: "Organisation, autonomie, rigueur, proactivité", what: "Un exemple de prise d'initiative, un exemple d'organisation sous contrainte.", proof: "Mise en place des plateformes de test et de l'automatisation des tâches chez Profil Technology ; structuration QA chez Oodrive ; Lead QA chez Accor.", level: "ok", qa: "q-initiatives" },
    { grp: "Comportemental", req: "Capacités rédactionnelles et d'analyse", what: "Montre un écrit de test (cas, PV, rapport).", proof: "Cas de test, cahiers de recette, PV/bilans, reporting KPI (BRED, Accor, Oodrive).", level: "ok", qa: "q-pv" },
    { grp: "Comportemental", req: "Excellent relationnel, force d'adaptation, curiosité, équipe", what: "Comment travailles-tu avec un PO ou un dev qui ne veut pas corriger ton bug ?", proof: "Collaboration comptabilité / DSI / BA / devs (BRED) ; PO et équipe mobile multi-pays (Accor) ; support N3 en FR, EN et ES.", level: "ok", qa: "q-desaccord" }
  ]
});
