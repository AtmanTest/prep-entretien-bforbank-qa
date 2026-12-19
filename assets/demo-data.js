/* =========================================================================
   Démo de bout en bout — données (fictives, pédagogiques)
   Accor : paiement multi-devises · BforBank : épargne Livret A
   ========================================================================= */
window.DEMO = {

  disclaimer: "Démonstration pédagogique : écrans, données, bugs et journaux sont fictifs et reconstitués pour illustrer la démarche QA. Aucune capture réelle d'application, aucune donnée client.",

  /* ------------------------------------------------------------ ACCOR */
  accor: {
    key: "accor",
    brand: "Accor",
    title: "Paiement multi-devises — parcours de réservation",
    platforms: "iOS & Android",
    palette: "#1a2b49",
    context: "Squad « parcours de réservation » : un hôtel à Tokyo s'affiche en yens (JPY), le client paie avec une carte en euros (EUR). L'app convertit au taux du jour et promet un taux garanti 24 h. On teste le parcours de bout en bout, sur iOS et Android, avec un back mocké pour les cas d'erreur rares.",
    us: [
      {
        id: "US-2145",
        title: "Choisir la devise de paiement et convertir le montant",
        gherkin: `Feature: Paiement multi-devises

  Scenario: Le client règle en euros une réservation affichée en yens
    Étant donné un hôtel à Tokyo dont la chambre coûte 32 400 JPY
    Et un client connecté avec une carte en euros (EUR)
    Quand il choisit de payer en EUR sur l'écran « Devises »
    Alors le montant converti est affiché en EUR avec le taux appliqué et sa date de validité
    Et il peut poursuivre vers le paiement

  Scenario: Le taux de change a expiré pendant la saisie
    Étant donné l'écran « Devises » ouvert depuis plus de 24 h
    Quand le client appuie sur « Continuer »
    Alors l'app bloque le paiement, affiche « Le taux a expiré » avec un bouton « Actualiser »
    Et aucun paiement n'est envoyé

  Scenario: Double appui sur « Payer »
    Étant donné le récapitulatif de paiement valide
    Quand le client appuie deux fois très vite sur « Payer »
    Alors une seule réservation est créée et un seul débit est effectué`,
        ac: [
          "Le montant converti = montant JPY × taux, arrondi au centime, format local (« 198,40 € »).",
          "Le taux et sa date de validité sont visibles avant paiement.",
          "L'expiration du taux bloque le paiement (aucun appel POST n'est émis).",
          "Un double appui produit une seule réservation (idempotence côté client + serveur)."
        ]
      }
    ],
    cases: [
      { id: "TC-A01", title: "Paiement en EUR sur un hôtel en France", type: "Fonctionnel", prio: "P1", result: "OK", note: "Référence — taux 1,00" },
      { id: "TC-A02", title: "Paiement EUR sur hôtel à Tokyo (32 400 JPY) — conversion et arrondi", type: "Fonctionnel", prio: "P1", result: "OK", note: "198,40 € · taux 0,006123 · date de validité affichée" },
      { id: "TC-A03", title: "Taux expiré (> 24 h) → blocage + bouton Actualiser", type: "Erreur", prio: "P1", result: "OK", note: "Aucun appel POST observé sous Charles Proxy" },
      { id: "TC-A04", title: "Double appui sur « Payer » → une seule réservation", type: "Limite", prio: "P1", result: "KO", bug: "BUG-218", note: "2 réservations · 2 débits" },
      { id: "TC-A05", title: "Coupure réseau (Wi-Fi → 4G) pendant le paiement", type: "Résilience", prio: "P2", result: "OK", note: "Reprise proposée, aucun doublon" },
      { id: "TC-A06", title: "Push de confirmation, app fermée → deep link vers la réservation", type: "Mobile natif", prio: "P1", result: "OK", note: "iOS 17 et Android 14" },
      { id: "TC-A07", title: "Mise à jour 3.41 → 3.42 : session et panier conservés", type: "Non-régression", prio: "P2", result: "OK", note: "Installation par-dessus, TestFlight et APK" },
      { id: "TC-A08", title: "Taux affiché non rafraîchi après 24 h d'inactivité", type: "Limite", prio: "P2", result: "KO", bug: "BUG-219", note: "Contournement : quitter / rouvrir l'écran" }
    ],
    bugs: [
      {
        id: "BUG-218", title: "Double appui sur « Payer » → deux réservations et deux débits", severity: "Critique", prio: "P1", status: "Fermé — corrigé 3.42.1, re-testé",
        where: "iOS 17.5 (iPhone 13) et Android 14 (Pixel 7)", env: "Recette — hôtel Tokyo, carte de test EUR",
        steps: [
          "Se connecter, choisir l'hôtel à Tokyo (32 400 JPY), chambre Deluxe, 2 nuits.",
          "Choisir « Payer en EUR » (198,40 €), continuer jusqu'au récapitulatif.",
          "Appuyer deux fois rapidement sur « Payer » (< 300 ms d'intervalle)."
        ],
        expected: "Une seule réservation (réf. unique) et un seul débit de 198,40 €.",
        obtained: "Deux réservations créées, deux débits de 198,40 €. Under Charles Proxy : deux POST /reservations/{id}/payment identiques, sans en-tête Idempotency-Key.",
        impact: "Double débit client et double réservation à l'hôtel : risque de réclamation et de remboursement.",
        analysis: "Le bouton n'est pas désactivé au premier clic ; la requête ne porte pas de clé d'idempotence, donc le back ne peut pas dédupliquer.",
        fix: "Désactivation immédiate du bouton + génération d'une clé UUID par tentative, contrôlée côté API (409 sur doublon). Re-test TC-A04 OK.",
        evidence: ["assets/demo/accor-bug-double.png", "assets/demo/accor-ios-devises.png"],
        trace: [
          { time: "14:22:07.412", req: "POST /reservations/88412/payment", status: 201, note: "Idempotency-Key absente — body {amount: 19840, currency: EUR}" },
          { time: "14:22:07.690", req: "POST /reservations/88412/payment", status: 201, note: "Même body, nouvelle tentative → seconde réservation" }
        ],
        tests: ["TC-A04"]
      },
      {
        id: "BUG-219", title: "Le taux de change n'est pas rafraîchi après 24 h d'inactivité", severity: "Majeure", prio: "P2", status: "Fermé — corrigé 3.42.2",
        where: "iOS 17.5, Android 14", env: "Recette — jeu de données « taux périmé »",
        steps: [
          "Ouvrir l'écran « Devises » d'un hôtel à Tokyo (taux affiché à 09:00).",
          "Laisser l'app en arrière-plan plus de 24 h (horloge du téléphone avancée, ou mock GET /rates avec expiresAt dépassé).",
          "Revenir sur l'écran et appuyer sur « Continuer »."
        ],
        expected: "Le taux est considéré comme expiré : message et bouton « Actualiser ».",
        obtained: "L'ancien taux reste affiché et le paiement est tenté ; l'API le refuse finalement en 400 TAUX_EXPIRE.",
        impact: "Écran d'erreur technique au lieu d'une reprise propre ; expérience dégradée.",
        analysis: "Le contrôle d'expiration se fait au moment de l'ouverture de l'écran uniquement.",
        fix: "Vérification de expiresAt à chaque retour au premier plan. Re-test OK.",
        evidence: ["assets/demo/accor-ios-devises.png"],
        trace: [
          { time: "09:12:44.008", req: "POST /reservations/88412/payment", status: 400, note: "{code: TAUX_EXPIRE, message: ...}" }
        ],
        tests: ["TC-A08"]
      }
    ],
    screens: [
      { key: "accor-devises", file: "assets/demo/accor-ios-devises.png", title: "Écran « Devises » — iOS 17", caption: "Montant converti, taux, date de validité, promesse 24 h." },
      { key: "accor-expire", file: "assets/demo/accor-android-erreur.png", title: "Taux expiré — Android 14", caption: "Bandeau d'erreur et bouton « Actualiser » : aucun paiement envoyé." },
      { key: "accor-bug-double", file: "assets/demo/accor-bug-double.png", title: "BUG-218 — capture annotée", caption: "Deux réservations 88412 et 88413 après un double appui." }
    ],
    sql: null
  },

  /* --------------------------------------------------------- BFORBANK */
  bfor: {
    key: "bfor",
    brand: "BforBank",
    title: "Épargne — souscription d'un Livret A et versement au plafond",
    platforms: "iOS & Android",
    palette: "#0c1d2b",
    context: "Squad Front Épargne : un client possède un Livret A avec 21 950 € de versements cumulés (solde 22 100 € avec intérêts). L'app mobile proposée ici est testée sur iOS et Android ; le back est simulé par des mocks pour les cas limites (plafond, minimum, unicité).",
    us: [
      {
        id: "US-1082",
        title: "Ouvrir un Livret A depuis l'application",
        gherkin: `Feature: Souscription Livret A

  Scenario: Un client sans Livret A souscrit en ligne
    Étant donné un client connecté qui ne possède aucun Livret A
    Quand il confirme la souscription avec un versement initial de 10 €
    Et qu'il valide l'authentification forte
    Alors le Livret A est créé et apparaît dans son patrimoine avec le solde de 10 €

  Scenario: Le client possède déjà un Livret A dans une autre banque
    Étant donné un contrôle fiscal signalant un Livret A existant
    Quand le client tente d'ouvrir un Livret A
    Alors la souscription est refusée avec un message explicite`,
        ac: [
          "Un seul Livret A par personne (contrôle à l'ouverture).",
          "Versement initial ≥ 10 €.",
          "Le livret apparaît dans « Mon épargne » avec le statut « Ouvert ».",
          "Double clic sur « Confirmer » → une seule ouverture."
        ]
      },
      {
        id: "US-1090",
        title: "Verser de l'argent sur mon livret",
        gherkin: `Feature: Versement sur livret

  Scenario: Versement portant les versements cumulés au-delà du plafond
    Étant donné un Livret A dont les versements cumulés sont de 21 950 €
    Et un plafond de 22 950 € (hors intérêts capitalisés)
    Quand le client demande un versement de 1 100 €
    Alors le versement est refusé : « Plafond de versements atteint (22 950 €) »
    Et le solde du livret reste inchangé

  Scenario: Versement inférieur au minimum
    Quand le client saisit 9,99 €
    Alors le bouton « Valider » reste désactivé et le message « Minimum 10 € » s'affiche`,
        ac: [
          "Plafond = 22 950 € de versements cumulés, hors intérêts capitalisés.",
          "Minimum 10 € par opération ; le solde du livret reste ≥ 10 €.",
          "Une même clé d'idempotence ne produit qu'un seul débit.",
          "Versement depuis un compte de dépôt du même titulaire uniquement."
        ]
      }
    ],
    cases: [
      { id: "TC-B01", title: "Souscription Livret A, client sans livret", type: "Fonctionnel", prio: "P1", result: "OK", note: "Livret créé, solde 10 €, visible dans Mon épargne" },
      { id: "TC-B02", title: "Souscription alors qu'un Livret A existe déjà", type: "Erreur", prio: "P1", result: "OK", note: "Refus + message « Vous possédez déjà un Livret A »" },
      { id: "TC-B03", title: "Versement de 500 € sous le plafond", type: "Fonctionnel", prio: "P1", result: "OK", note: "Solde 22 600 €, ligne d'opération au statut EXECUTE" },
      { id: "TC-B04", title: "Versement de 1 100 € → dépassement du plafond", type: "Limite", prio: "P1", result: "KO", bug: "BUG-511", note: "Accepté sur iOS · refusé correctement sur Android" },
      { id: "TC-B05", title: "Versement de 9,99 € → minimum 10 €", type: "Limite", prio: "P2", result: "OK", note: "Bouton désactivé, message affiché" },
      { id: "TC-B06", title: "Double soumission avec la même Idempotency-Key", type: "API", prio: "P1", result: "OK", note: "Un seul débit, seconde requête 409" },
      { id: "TC-B07", title: "Versement depuis un compte d'un tiers", type: "Sécurité", prio: "P1", result: "OK", note: "Refus 403 COMPTE_NON_TITULAIRE" },
      { id: "TC-B08", title: "Après clôture, le livret est encore proposé dans « Verser »", type: "Non-régression", prio: "P2", result: "KO", bug: "BUG-512", note: "iOS et Android" }
    ],
    bugs: [
      {
        id: "BUG-511", title: "Versement de 1 100 € accepté alors qu'il dépasse le plafond de 22 950 €", severity: "Critique", prio: "P1", status: "Fermé — corrigé 5.8.2, re-testé",
        where: "iOS 17.5 (iPhone 15) — non reproductible sur Android 14 (Samsung S23)", env: "Recette — livret 123, versements cumulés 21 950 €",
        steps: [
          "Se connecter, ouvrir « Mon épargne » → Livret A (versements cumulés 21 950 €).",
          "Appuyer sur « Verser », saisir 1 100 € depuis le compte courant.",
          "Valider l'authentification forte et confirmer."
        ],
        expected: "Refus : « Plafond de versements atteint (22 950 €) » ; solde inchangé ; aucun mouvement en base.",
        obtained: "L'app affiche « Versement effectué », le solde passe à 23 200 €. L'API répond 200 ; la base enregistre le versement (23 050 € de versements cumulés).",
        impact: "Règles de l'épargne réglementée non respectées, plafond dépassé, risque de rejet par le contrôle fiscal et de remboursement manuel.",
        analysis: "Le contrôle du plafond n'est fait que côté Android (contrôle local de l'app). L'API accepte le versement sans revérifier SUM(versements) + montant ≤ 22 950.",
        fix: "Contrôle ajouté côté API (réponse 400 PLAFOND_DEPASSE) + requête de contrôle SQL en recette. Re-test TC-B04 OK sur iOS et Android.",
        evidence: ["assets/demo/bfor-ios-bug-511.png", "assets/demo/bfor-android-plafond.png", "assets/demo/postman-versement-400.png"],
        trace: [
          { time: "10:41:18.220", req: "POST /epargne/livrets/123/versements  {montant: 110000, sourceCompteId: 987, idempotencyKey: 5f0c…}", status: 200, note: "Avant correctif : 200 OK · {solde: 2320000}" },
          { time: "10:41:18.402", req: "GET /epargne/livrets/123", status: 200, note: "{versementsCumules: 2305000, plafond: 2295000} → incohérent" }
        ],
        tests: ["TC-B04"]
      },
      {
        id: "BUG-512", title: "Après clôture, le Livret A est encore proposé dans « Verser »", severity: "Majeure", prio: "P2", status: "Ouvert — en cours",
        where: "iOS 17.5 et Android 14", env: "Recette — livret clôturé",
        steps: [
          "Clôturer le Livret A depuis « Mon épargne » (statut CLOTURE, solde viré sur le compte courant).",
          "Revenir à l'accueil, appuyer sur « Verser ».",
          "Observer la liste des livrets proposés."
        ],
        expected: "Le livret clôturé n'apparaît plus dans la liste.",
        obtained: "Le livret CLOTURE est encore proposé ; le sélectionner mène à un écran d'erreur technique.",
        impact: "Parcours incohérent, écran d'erreur au lieu d'une liste propre.",
        analysis: "Le filtre sur le statut n'est pas appliqué dans la liste (GET /epargne/livrets renvoie aussi les livrets CLOTURE).",
        fix: "—", 
        evidence: ["assets/demo/bfor-android-plafond.png"],
        trace: [
          { time: "11:02:51.004", req: "GET /epargne/livrets", status: 200, note: "[{id:123, statut:'CLOTURE'}, …]" }
        ],
        tests: ["TC-B08"]
      }
    ],
    screens: [
      { key: "bfor-souscription", file: "assets/demo/bfor-ios-souscription.png", title: "Ouvrir un Livret A — iOS 17", caption: "Récapitulatif, plafond rappelé, versement initial de 10 €." },
      { key: "bfor-plafond", file: "assets/demo/bfor-android-plafond.png", title: "Plafond dépassé — Android 14 (comportement attendu)", caption: "Refus, message explicite, solde inchangé." },
      { key: "bfor-bug", file: "assets/demo/bfor-ios-bug-511.png", title: "BUG-511 — capture iOS annotée", caption: "Solde à 23 200 € après un versement qui devait être refusé." }
    ],
    sql: [
      "SELECT SUM(o.montant) AS versements_cumules",
      "FROM operations_epargne o",
      "WHERE o.livret_id = 123",
      "  AND o.sens = 'CREDIT'",
      "  AND o.type = 'VERSEMENT'",
      "  AND o.statut = 'EXECUTE';",
      "-- Attendu : <= 22 950 € · Obtenu sur BUG-511 : 23 050 €"
    ]
  },

  /* ----------------------------------------------------------- MOCKS */
  mock: {
    intro: "Un mock renvoie une réponse d'API fabriquée pour tester un écran sans dépendre du back : cas rares (500, timeout), données limites (plafond), ou parallélisme quand le back n'est pas prêt. Ici, chaque scénario ci-dessous pilote l'écran de téléphone à droite.",
    scenarios: [
      {
        id: "accor-devises", track: "accor", label: "Nominal — taux valide", screen: "devises",
        title: "Écran « Devises » — conversion EUR", expected: "Affiche 198,40 € et le taux, bouton actif.",
        verdict: "Conforme", http: 200, endpoint: "GET /hotels/987/rates?currency=EUR",
        body: { hotelId: 987, chambre: "Deluxe", nuits: 2, deviseHotel: "JPY", montantHotel: 32400, devisePaiement: "EUR", taux: 0.006123, montantConverti: 19840, expiresAt: "2026-12-20T09:00:00Z" }
      },
      {
        id: "accor-expire", track: "accor", label: "Taux expiré (expiresAt dépassé)", screen: "expire",
        title: "Écran « Devises » — taux expiré", expected: "Bandeau « Le taux a expiré » + bouton Actualiser ; aucun POST paiement.",
        verdict: "Conforme", http: 400, endpoint: "POST /reservations/88412/payment",
        body: { code: "TAUX_EXPIRE", message: "Le taux de change a expiré, actualisez le montant.", expiresAt: "2026-12-18T09:00:00Z" }
      },
      {
        id: "accor-double", track: "accor", label: "Double soumission (idempotence)", screen: "double",
        title: "BUG-218 — deux réservations", expected: "Une seule réservation attendue (clé d'idempotence).",
        verdict: "Non conforme — BUG-218", http: 201, endpoint: "POST /reservations/88412/payment (×2)",
        body: { reservations: [{ ref: "AC-88412", montant: 19840 }, { ref: "AC-88413", montant: 19840 }], note: "Sans en-tête Idempotency-Key, le back duplique" }
      },
      {
        id: "accor-500", track: "accor", label: "API en erreur 500", screen: "erreur500",
        title: "Écran « Payer » — erreur serveur", expected: "Message générique, bouton Réessayer, aucun débit, log Crashlytics.",
        verdict: "Conforme", http: 500, endpoint: "POST /reservations/88412/payment",
        body: { code: "INTERNAL_ERROR", message: "Une erreur est survenue. Réessayez." }
      },
      {
        id: "bfor-souscription", track: "bfor", label: "Nominal — souscription Livret A", screen: "souscription",
        title: "Écran « Ouvrir un Livret A »", expected: "Récapitulatif avec plafond et versement initial de 10 €.",
        verdict: "Conforme", http: 200, endpoint: "POST /epargne/livrets",
        body: { livretId: 123, produit: "LIVRET_A", statut: "OUVERT", solde: 1000, plafondVersements: 2295000, versementsCumules: 1000 }
      },
      {
        id: "bfor-double-livret", track: "bfor", label: "Client ayant déjà un Livret A", screen: "unique",
        title: "Souscription refusée — Livret A existant", expected: "Refus clair : un seul Livret A par personne.",
        verdict: "Conforme", http: 409, endpoint: "POST /epargne/livrets",
        body: { code: "LIVRET_A_EXISTANT", message: "Vous possédez déjà un Livret A dans un autre établissement." }
      },
      {
        id: "bfor-plafond", track: "bfor", label: "Versement au-delà du plafond (Android, attendu)", screen: "plafond",
        title: "Écran « Verser » — plafond dépassé", expected: "Refus, message « Plafond de versements atteint (22 950 €) », solde inchangé.",
        verdict: "Conforme", http: 400, endpoint: "POST /epargne/livrets/123/versements",
        body: { code: "PLAFOND_DEPASSE", plafondVersements: 2295000, versementsActuels: 2195000, montantDemande: 110000, message: "Plafond de versements atteint (22 950 €)." }
      },
      {
        id: "bfor-bug-511", track: "bfor", label: "Versement au-delà du plafond (iOS — BUG-511)", screen: "bug511",
        title: "BUG-511 — versement accepté sur iOS", expected: "Refus attendu — l'API répond 200 et le solde augmente.",
        verdict: "Non conforme — BUG-511", http: 200, endpoint: "POST /epargne/livrets/123/versements",
        body: { code: "OK", solde: 2320000, versementsCumules: 2305000, plafondVersements: 2295000, note: "Incohérence : versementsCumules > plafond" }
      },
      {
        id: "bfor-timeout", track: "bfor", label: "Timeout réseau (10 s)", screen: "timeout",
        title: "Écran « Verser » — délai dépassé", expected: "Message « Le service ne répond pas », bouton Réessayer, pas de double débit au retry.",
        verdict: "Conforme", http: 0, endpoint: "POST /epargne/livrets/123/versements",
        body: { error: "timeout", afterMs: 10000, clientBehavior: "Réessayer avec la même Idempotency-Key" }
      }
    ]
  },

  /* --------------------------------------------------------- POSTMAN */
  postman: {
    intro: "La même démarche côté API : une collection structurée, un environnement, des requêtes qui couvrent les cas passants et les cas d'erreur, et des tests pm.test qui s'exécutent à chaque envoi — en local, dans le Collection Runner ou en CI avec Newman.",
    env: [
      { k: "baseUrl", v: "http://localhost:8080/api" },
      { k: "token", v: "• • • (Bearer, obtenu par la requête Auth)" },
      { k: "livretId", v: "123" },
      { k: "compteSourceId", v: "987" },
      { k: "idempotencyKey", v: "{{$guid}}" }
    ],
    folders: [
      { name: "01 · Auth", reqs: ["POST /auth/token"] },
      { name: "02 · Comptes & épargne", reqs: ["GET /clients/me/comptes", "GET /epargne/livrets"] },
      { name: "03 · Versements", reqs: ["POST …/versements — 200", "POST …/versements — 400 plafond", "POST …/versements — 409 idempotence", "POST …/versements — 401 token expiré"] },
      { name: "04 · Opérations", reqs: ["GET /epargne/livrets/{{livretId}}/operations"] }
    ],
    snippets: [
      {
        title: "Pré-requête — Auth (dossier 01)",
        lang: "js",
        code: `// Pre-request · récupère un jeton si absent ou expiré
const isExpired = pm.environment.get("tokenExpiresAt") < Date.now();
if (!pm.environment.get("token") || isExpired) {
  pm.sendRequest({
    url: pm.environment.get("baseUrl") + "/auth/token",
    method: "POST",
    header: { "Content-Type": "application/json" },
    body: { mode: "raw", raw: JSON.stringify({ clientId: "qa-demo", scope: "epargne" }) }
  }, (err, res) => {
    pm.environment.set("token", res.json().accessToken);
    pm.environment.set("tokenExpiresAt", Date.now() + res.json().expiresIn * 1000);
  });
}`
      },
      {
        title: "Tests — versement sous plafond (200)",
        lang: "js",
        code: `pm.test("Status 200 — versement accepté", () => pm.response.to.have.status(200));
pm.test("Nouveau solde cohérent", () => {
  const b = pm.response.json();
  pm.expect(b.solde).to.eql(2260000);              // 22 600,00 €
  pm.expect(b.versementsCumules).to.be.below(b.plafondVersements + 1);
});
pm.test("Une opération EXECUTE créée", () => {
  const b = pm.response.json();
  pm.expect(b.operation.id).to.be.a("string");
  pm.expect(b.operation.statut).to.eql("EXECUTE");
});
pm.test("Temps de réponse < 800 ms", () => pm.expect(pm.response.responseTime).to.be.below(800));`
      },
      {
        title: "Tests — dépassement du plafond (400)",
        lang: "js",
        code: `pm.test("Status 400 — plafond dépassé", () => pm.response.to.have.status(400));
pm.test("Code métier PLAFOND_DEPASSE", () => {
  const b = pm.response.json();
  pm.expect(b.code).to.eql("PLAFOND_DEPASSE");
  pm.expect(b.plafondVersements).to.eql(2295000);
  pm.expect(b.versementsActuels + b.montantDemande).to.be.above(b.plafondVersements);
});
pm.test("Le message cite le plafond", () => pm.expect(pm.response.json().message).to.include("22 950"));`
      },
      {
        title: "Tests — idempotence (409)",
        lang: "js",
        code: `pm.test("Status 409 — conflit d'idempotence", () => pm.response.to.have.status(409));
pm.test("La première opération est restituée", () => {
  const b = pm.response.json();
  pm.expect(b.code).to.eql("IDEMPOTENCE_CONFLICT");
  pm.expect(b.operation.statut).to.eql("EXECUTE");
});`
      }
    ],
    requests: [
      {
        id: "req-auth", name: "POST /auth/token", folder: "01 · Auth", method: "POST", url: "{{baseUrl}}/auth/token",
        headers: [["Content-Type", "application/json"]],
        body: '{\n  "clientId": "qa-demo",\n  "scope": "epargne"\n}',
        resp: { status: 200, text: "OK", time: 142, size: "312 B",
          headers: [["Content-Type", "application/json"]],
          body: '{\n  "accessToken": "eyJhbGciOiJIUzI1NiIs…",\n  "tokenType": "Bearer",\n  "expiresIn": 900\n}',
          tests: [{ name: "Status 200", pass: true }, { name: "Le jeton est présent", pass: true }, { name: "Expire dans 900 s", pass: true }] }
      },
      {
        id: "req-comptes", name: "GET /clients/me/comptes", folder: "02 · Comptes & épargne", method: "GET", url: "{{baseUrl}}/clients/me/comptes",
        headers: [["Authorization", "Bearer {{token}}"]], body: "",
        resp: { status: 200, text: "OK", time: 86, size: "428 B",
          headers: [["Content-Type", "application/json"]],
          body: '{\n  "comptes": [\n    { "id": 987, "type": "COMPTE_COURANT", "solde": 421550, "devise": "EUR" },\n    { "id": 123, "type": "LIVRET_A", "solde": 2210000, "versementsCumules": 2195000 }\n  ]\n}',
          tests: [{ name: "Status 200", pass: true }, { name: "Contient un livret Livret A", pass: true }, { name: "Le solde est en centimes (entier)", pass: true }] }
      },
      {
        id: "req-versement-ok", name: "POST …/versements — 500 €", folder: "03 · Versements", method: "POST", url: "{{baseUrl}}/epargne/livrets/{{livretId}}/versements",
        headers: [["Authorization", "Bearer {{token}}"], ["Content-Type", "application/json"], ["Idempotency-Key", "{{idempotencyKey}}"]],
        body: '{\n  "montant": 50000,\n  "sourceCompteId": 987,\n  "devise": "EUR"\n}',
        resp: { status: 200, text: "OK", time: 213, size: "268 B",
          headers: [["Content-Type", "application/json"], ["Idempotency-Key", "5f0c9a2e-…"]],
          body: '{\n  "operation": { "id": "OP-90031", "type": "VERSEMENT", "montant": 50000, "statut": "EXECUTE" },\n  "solde": 2260000,\n  "versementsCumules": 2245000,\n  "plafondVersements": 2295000\n}',
          tests: [{ name: "Status 200 — versement accepté", pass: true }, { name: "Nouveau solde cohérent", pass: true }, { name: "Une opération EXECUTE créée", pass: true }, { name: "Temps de réponse < 800 ms", pass: true }] }
      },
      {
        id: "req-versement-400", name: "POST …/versements — 1 100 € (plafond)", folder: "03 · Versements", method: "POST", url: "{{baseUrl}}/epargne/livrets/{{livretId}}/versements",
        headers: [["Authorization", "Bearer {{token}}"], ["Content-Type", "application/json"], ["Idempotency-Key", "{{idempotencyKey}}"]],
        body: '{\n  "montant": 110000,\n  "sourceCompteId": 987,\n  "devise": "EUR"\n}',
        resp: { status: 400, text: "Bad Request", time: 97, size: "192 B",
          headers: [["Content-Type", "application/json"]],
          body: '{\n  "code": "PLAFOND_DEPASSE",\n  "message": "Plafond de versements atteint (22 950 €).",\n  "plafondVersements": 2295000,\n  "versementsActuels": 2195000,\n  "montantDemande": 110000\n}',
          tests: [{ name: "Status 400 — plafond dépassé", pass: true }, { name: "Code métier PLAFOND_DEPASSE", pass: true }, { name: "Le message cite le plafond", pass: true }] }
      },
      {
        id: "req-versement-409", name: "POST …/versements — rejeu (idempotence)", folder: "03 · Versements", method: "POST", url: "{{baseUrl}}/epargne/livrets/{{livretId}}/versements",
        headers: [["Authorization", "Bearer {{token}}"], ["Content-Type", "application/json"], ["Idempotency-Key", "5f0c9a2e-… (déjà utilisée)"]],
        body: '{\n  "montant": 50000,\n  "sourceCompteId": 987,\n  "devise": "EUR"\n}',
        resp: { status: 409, text: "Conflict", time: 74, size: "160 B",
          headers: [["Content-Type", "application/json"]],
          body: '{\n  "code": "IDEMPOTENCE_CONFLICT",\n  "message": "Cette clé d\'idempotence a déjà été utilisée.",\n  "operation": { "id": "OP-90031", "statut": "EXECUTE" }\n}',
          tests: [{ name: "Status 409 — conflit d'idempotence", pass: true }, { name: "La première opération est restituée", pass: true }] }
      },
      {
        id: "req-versement-401", name: "POST …/versements — token expiré", folder: "03 · Versements", method: "POST", url: "{{baseUrl}}/epargne/livrets/{{livretId}}/versements",
        headers: [["Authorization", "Bearer eyJhbGciOiJIUzI1NiIs… (expiré)"], ["Content-Type", "application/json"]],
        body: '{\n  "montant": 50000,\n  "sourceCompteId": 987,\n  "devise": "EUR"\n}',
        resp: { status: 401, text: "Unauthorized", time: 41, size: "118 B",
          headers: [["WWW-Authenticate", 'Bearer error="invalid_token"']],
          body: '{\n  "code": "TOKEN_EXPIRE",\n  "message": "Session expirée, veuillez vous reconnecter."\n}',
          tests: [{ name: "Status 401", pass: true }, { name: "Code TOKEN_EXPIRE", pass: true }, { name: "En-tête WWW-Authenticate présent", pass: true }] }
      },
      {
        id: "req-operations", name: "GET …/operations?limit=5", folder: "04 · Opérations", method: "GET", url: "{{baseUrl}}/epargne/livrets/{{livretId}}/operations?limit=5",
        headers: [["Authorization", "Bearer {{token}}"]], body: "",
        resp: { status: 200, text: "OK", time: 68, size: "512 B",
          headers: [["Content-Type", "application/json"]],
          body: '{\n  "operations": [\n    { "id": "OP-90031", "type": "VERSEMENT", "montant": 50000, "statut": "EXECUTE", "dateValeur": "2026-12-18" },\n    { "id": "OP-90027", "type": "VERSEMENT", "montant": 110000, "statut": "REJETE", "motif": "PLAFOND_DEPASSE" }\n  ]\n}',
          tests: [{ name: "Status 200", pass: true }, { name: "Tri décroissant par date", pass: true }, { name: "Aucune opération sans statut", pass: true }] }
      }
    ],
    runner: "npx newman run bforbank-epargne.postman_collection.json -e recette.postman_environment.json --reporters cli,htmlextra"
  },

  /* ----------------------------------------------------------- RECAP */
  recap: {
    chain: [
      { n: "01", t: "US & 3 Amigos", d: "Lire la story, challenger les règles (plafond, minimum, unicité, idempotence) et écrire les critères d'acceptation en Gherkin avant le développement." },
      { n: "02", t: "Cas de test", d: "Décliner par risque et par technique ISTQB : passant, limites, erreurs, résilience, mobile natif, non-régression. Chaque cas est rattaché à l'US." },
      { n: "03", t: "Jeux de données & mocks", d: "Comptes de test, livrets au plafond, cartes EUR/JPY ; mocks pour les cas rares (400, 409, 500, timeout, taux expiré)." },
      { n: "04", t: "Exécution", d: "iOS et Android, appareils réels + BrowserStack, TestFlight/APK ; vérification croisée écran → API (Charles/Postman) → base (SQL)." },
      { n: "05", t: "Anomalies", d: "Titre actionnable, étapes, attendu/obtenu, preuves (capture annotée, trace, requête), criticité par impact, suivi jusqu'au re-test." },
      { n: "06", t: "API & Postman", d: "Collection par dossier, environnement, tests pm.test sur chaque requête, runner et Newman en CI." },
      { n: "07", t: "PV & Go/NoGo", d: "Bilan : couverture, anomalies résiduelles, réserves, décision. C'est la preuve que la stratégie a été suivie jusqu'au bout." }
    ],
    bugs: [
      { id: "BUG-218", track: "Accor", t: "Double appui sur « Payer » → 2 réservations, 2 débits", sev: "Critique", status: "Fermé", lesson: "Tester l'idempotence de chaque action qui crée ou débite." },
      { id: "BUG-219", track: "Accor", t: "Taux de change non rafraîchi après 24 h", sev: "Majeure", status: "Fermé", lesson: "Une règle d'expiration se teste aussi au retour au premier plan." },
      { id: "BUG-511", track: "BforBank", t: "Versement au-delà du plafond accepté sur iOS", sev: "Critique", status: "Fermé", lesson: "Une règle métier se contrôle côté API, pas seulement dans l'app." },
      { id: "BUG-512", track: "BforBank", t: "Livret clôturé encore proposé dans « Verser »", sev: "Majeure", status: "Ouvert", lesson: "Après une action irréversible, vérifier toutes les listes qui l'utilisent." }
    ],
    interview: [
      "« Je peux vous montrer une démo de bout en bout sur deux parcours mobiles : comment je passe d'une US à un cas de test, un mock, une exécution, une anomalie documentée et un test Postman. »",
      "« Sur chaque bug, je montre la preuve : capture annotée, trace réseau et, quand c'est côté données, la requête SQL qui le confirme. »",
      "« Les mocks me servent à tester ce que le back ne produit pas facilement : 500, timeout, plafond, token expiré — et le mock reste un jeu de données, pas une vérité. »"
    ],
    mapping: [
      { req: "Rédiger et dérouler les scénarios end to end de la squad", where: "Les deux pistes (Accor, BforBank), US → Gherkin → cas → verdict" },
      { req: "Préparer les jeux de données et participer à l'élaboration des mocks", where: "Section Mocks : 9 scénarios pilotant l'écran, réponses JSON" },
      { req: "Expérience dans les tests d'API (Swagger, Postman, REST)", where: "Section Postman : collection, environnement, 7 requêtes, pm.test, Newman" },
      { req: "Connaissance des requêtes SQL", where: "BforBank : requête de contrôle du plafond (BUG-511)" },
      { req: "Compétence en matière de produits bancaires", where: "Plafond 22 950 €, minimum 10 €, unicité du Livret A" },
      { req: "Challenger le PM sur les US et les tests d'acceptance", where: "Critères d'acceptation dérivés des règles de gestion" }
    ],
    glossaire: [
      { k: "US / AC", v: "User story et critères d'acceptation : ce que la fonctionnalité doit faire, écrit avant le développement." },
      { k: "Gherkin", v: "Étant donné / Quand / Alors : un scénario lisible par le métier et exécutable plus tard." },
      { k: "TC", v: "Cas de test : préconditions, étapes, résultat attendu, rattaché à une US." },
      { k: "Mock", v: "Réponse d'API simulée pour tester un écran sans dépendre du back ou pour forcer un cas rare." },
      { k: "Idempotence", v: "Une même action rejouée ne produit qu'un seul effet (une seule réservation, un seul débit)." },
      { k: "Idempotency-Key", v: "Clé unique envoyée par le client pour que le serveur reconnaisse un rejeu." },
      { k: "pm.test", v: "Assertion Postman exécutée à chaque envoi, visible dans l'onglet Test Results." },
      { k: "Newman", v: "Exécuteur en ligne de commande d'une collection Postman, utilisable en CI/CD." },
      { k: "Charles Proxy", v: "Proxy d'analyse : lit les requêtes et réponses réseau de l'app mobile." },
      { k: "PV de recette", v: "Procès-verbal : périmètre, résultats, anomalies résiduelles, réserves, décision." }
    ]
  }
};
