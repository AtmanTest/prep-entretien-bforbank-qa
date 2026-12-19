/* =========================================================================
   Données — la fiche de poste, l'épargne, le mémo, la checklist
   Taux et plafonds vérifiés le 19/12/2026 (economie.gouv.fr, service-public.fr,
   bforbank.com). Les taux réglementés changent au 1er février et au 1er août.
   ========================================================================= */
Object.assign(window.PREP, {
  fiche: {
    header: [
      { k: "Poste", v: "QA Agile — tribe Épargne et Investissements, squad Front Épargne" },
      { k: "Structure", v: "BforBank, banque en ligne du groupe Crédit Agricole (créée en 2009)" },
      { k: "Équipe d'accueil", v: "Test Engineering — positionné dans la squad Front Épargne" },
      { k: "Cadre", v: "Régie · Paris La Défense · 2 jours de télétravail maximum" },
      { k: "Ancienneté demandée", v: "6 ans minimum en tests mobile, web et API, en agile" }
    ],
    quotes: [
      "« Recette des US/Epic et end-to-end de la squad »",
      "« Contribuer à l'amélioration continue de nos outils et méthodologies de tests »",
      "« Challenger le PM sur les US et les tests d'acceptance »",
      "« Expérience dans les tests avec l'IA » — « Connaissance en prompt IA »",
      "« Compétence en matière de produits bancaires est un vrai plus »",
      "« Certification ISTQB est un vrai plus »"
    ],
    read: [
      "La fiche cite <b>deux fois l'IA</b> (tests avec l'IA, prompt IA) : c'est une attente forte, pas un détail.",
      "Elle cite <b>le challenge du PM</b> et <b>les 3 Amigos</b> : le QA attendu n'est pas un exécutant de campagnes, c'est un membre de la squad qui discute le besoin.",
      "Elle cite <b>le Test Engineering</b> et <b>la communauté</b> : ils attendent quelqu'un qui documente et partage.",
      "Elle liste <b>Jira ET Squash</b> : Jira est acquis, Squash devra être appris — prépare la phrase honnête.",
      "Elle demande <b>web, mobile et API</b> : ton parcours Accor (mobile/API) + BRED (banque/SQL) couvre les trois.",
      "Régie à <b>2 jours de télétravail</b> et Paris La Défense : sois clair sur ta disponibilité et ta mobilité."
    ]
  },

  /* ---------------------------------------------------------------------
     Aide-mémoire métier : épargne & BforBank
     --------------------------------------------------------------------- */
  epargne: {
    products: [
      {
        kicker: "Épargne réglementée", name: "Livret A", rate: "1,7 %", rateNote: "net, depuis août 2026",
        plafond: "22 950 €", fiscalite: "Exonéré IR et prélèvements sociaux",
        note: "Un seul par personne (contrôle fiscal à l'ouverture). Versements et retraits libres. Chez BforBank : virement uniquement, minimum 10 € par opération, solde minimum 10 €.",
        bfor: true
      },
      {
        kicker: "Épargne réglementée", name: "LDDS", rate: "1,7 %", rateNote: "net, comme le Livret A",
        plafond: "12 000 €", fiscalite: "Exonéré IR et prélèvements sociaux",
        note: "Livret de développement durable et solidaire : mêmes règles que le Livret A, finance les PME et la transition écologique. Un seul par personne.",
        bfor: true
      },
      {
        kicker: "Épargne réglementée", name: "LEP", rate: "2,5 %", rateNote: "net, maintenu en août 2026",
        plafond: "10 000 €", fiscalite: "Exonéré IR et prélèvements sociaux",
        note: "Sous condition de revenus : RFR ≤ 23 028 € pour une part en métropole (barème 2026). Un par personne.",
        bfor: false
      },
      {
        kicker: "Épargne réglementée", name: "Livret Jeune", rate: "≥ Livret A", rateNote: "taux libre fixé par la banque",
        plafond: "1 600 €", fiscalite: "Exonéré",
        note: "Pour les 12–25 ans. Un seul par personne.",
        bfor: false
      },
      {
        kicker: "BforBank · offre du moment", name: "Livret Bfor+", rate: "3,5 %", rateNote: "brut, 12 mois (jusqu'au 3 déc. 2026)",
        plafond: "Pas de plafond réglementaire", fiscalite: "Soumis aux prélèvements sociaux (PFU 30 %)",
        note: "Compte sur livret (CSL) : dépôt minimum de 10 € à l'ouverture, épargne disponible, offre à taux boosté sur 12 mois puis taux standard.",
        bfor: true
      },
      {
        kicker: "Épargne logement", name: "CEL", rate: "1,0 %", rateNote: "net",
        plafond: "15 300 €", fiscalite: "Fiscalisé",
        note: "Compte d'épargne logement : sert à obtenir un prêt immobilier à taux avantageux.",
        bfor: false
      },
      {
        kicker: "Épargne logement", name: "PEL", rate: "fixé à la souscription", rateNote: "selon la génération",
        plafond: "61 200 €", fiscalite: "Fiscalité selon l'ancienneté",
        note: "Plan d'épargne logement : versements réguliers, taux garanti à l'ouverture, prêt immobilier à taux avantageux à l'échéance.",
        bfor: false
      },
      {
        kicker: "Investissement", name: "PEA", rate: "—", rateNote: "rendement non garanti",
        plafond: "150 000 €", fiscalite: "Avantageuse après 5 ans (hors prélèvements sociaux)",
        note: "Plan d'épargne en actions : actions et ETF européens. Chez BforBank : PEA et PEA-PME.",
        bfor: true
      },
      {
        kicker: "Investissement", name: "PEA-PME", rate: "—", rateNote: "rendement non garanti",
        plafond: "225 000 €", fiscalite: "Avantageuse après 5 ans",
        note: "Plafond cumulé PEA + PEA-PME. PME et ETI françaises et européennes.",
        bfor: true
      },
      {
        kicker: "Investissement", name: "Compte-titres (CTO)", rate: "—", rateNote: "rendement non garanti",
        plafond: "Aucun", fiscalite: "PFU 30 % (12,8 % IR + 17,2 % PS)",
        note: "Plus de 6 500 actions accessibles chez BforBank, sans contrainte de zone.",
        bfor: true
      },
      {
        kicker: "Assurance", name: "Assurance-vie BforLife", rate: "3,26 %", rateNote: "net en 2025",
        plafond: "Pas de plafond de versement", fiscalite: "Avantageuse après 8 ans (abattement 4 600 € / 9 200 €)",
        note: "Contrat d'assurance-vie multisupport : fonds en euros et unités de compte.",
        bfor: true
      }
    ],

    regles: [
      { t: "Plafond de versements, hors intérêts", d: "Livret A 22 950 €, LDDS 12 000 €, LEP 10 000 €. Les intérêts capitalisés peuvent faire dépasser le plafond : on teste donc le plafond de <b>versements</b>, pas le solde.", chk: "Valeur limite : pile au plafond, plafond + 1 €, plafond − 0,01 €" },
      { t: "Minimum d'opération et solde plancher", d: "Chez BforBank : chaque versement ou retrait ≥ 10 €, et le solde du livret doit rester ≥ 10 €. Ni chèque ni espèces : virement uniquement.", chk: "10 € tout juste, 9,99 €, et retrait laissant le solde à 10 € ou 9,99 €" },
      { t: "Unicité du livret", d: "Un seul Livret A et un seul LDDS par personne ; à l'ouverture, la banque interroge l'administration fiscale. Un LEP par personne, sous condition de RFR.", chk: "Deuxième demande sur le même profil → refus et message explicite" },
      { t: "Compte joint", d: "Un livret joint a deux titulaires : le plafond s'apprécie par personne. Cas à challenger : un titulaire déjà au plafond sur son livret individuel.", chk: "Vérifier la règle écrite avant de conclure" },
      { t: "Quinzaine d'intérêts", d: "Un versement effectué du 1er au 15 produit des intérêts le 16 ; du 16 à la fin du mois, le 1er du mois suivant. Un retrait cesse d'être rémunéré dès la fin de la quinzaine précédente.", chk: "Versements au 15, 16, 1er, 31 ; retrait en cours de quinzaine" },
      { t: "Dates, arrondis, devises", d: "Intérêts calculés par quinzaine, ajoutés au 31 décembre ou à la clôture. Montants en euros, 2 décimales, arrondi à contrôler. Devises sans décimale si multi-devises.", chk: "Arrondi au centime, cohérence du solde affiché vs calculé" },
      { t: "Virements et comptes", d: "Versements et retraits par virement depuis ou vers un compte de dépôt ouvert au même titulaire. Vérifier IBAN (clé de contrôle), BIC, bénéficiaires, délais, virements programmés.", chk: "Compte d'un tiers, IBAN invalide, montant nul ou négatif, virement annulé" },
      { t: "Clôture du livret", d: "Solde versé vers le compte de dépôt, intérêts arrêtés à la date de clôture, délai de traitement, possibilité de réouverture. Vérifier l'état de l'écran après clôture.", chk: "Clôture avec solde non nul, clôture sur livret vide, double clic sur « Confirmer »" },
      { t: "Fiscalité et IFU", d: "Livret A / LDDS / LEP exonérés. Livret Bfor+ (CSL) : prélèvements sociaux, PFU 30 %. L'IFU arrive en février : signaler en cas d'erreur.", chk: "Vérifier le net créditeur affiché après intérêts" },
      { t: "Sécurité et parcours", d: "Authentification forte (DSP2), session expirée, signature électronique à la souscription, pièces justificatives, données personnelles. Jamais de données client réelles dans les jeux de test.", chk: "Reprise de session, timeout en pleine souscription, scroll arrière" },
      { t: "Cohérence front / API / base", d: "Contrôler le même fait aux trois niveaux : le solde affiché, la réponse de l'API (champs, types, longueurs, dates ISO) et la ligne en base (SQL). C'est ta signature de QA.", chk: "Le libellé, le montant et le statut identiques aux trois endroits" },
      { t: "Spécifique mobile", d: "Notification push de confirmation, reprise après mise en arrière-plan, app fermée, réseau coupé en pleine opération, pas de double débit (idempotence).", chk: "Double clic, mode avion, app tuée puis relancée" }
    ],

    bforbank: [
      "Banque en ligne du <b>groupe Crédit Agricole</b>, créée en <b>2009</b> ; site vitrine bforbank.com, application mobile, service client.",
      "Gamme épargne complète : <b>Livret A</b>, <b>LDDS</b>, <b>Livret Bfor+</b> (compte sur livret), assurance-vie <b>BforLife</b>, <b>PEA</b>, <b>PEA-PME</b>, <b>compte-titres</b>.",
      "Offre épargne en cours (décembre 2026) : Livret Bfor+ à <b>3,5 % brut pendant 12 mois</b> (jusqu'au 3 décembre 2026), BforLife 3,26 % net en 2025 ; Livret A affiché à 1,7 %.",
      "Comptes et services : cartes BforBasic et BforZen, compte de dépôt, prêts personnel et rachat de crédit, mobilité bancaire.",
      "Le contexte de la fiche : BforBank adapte son positionnement et sa proposition de valeur et lance « un programme ambitieux » pour conquérir de nouvelles parts de marché en France et en Europe. La fiche rappelle que « la mixité est un levier de performance ».",
      "Le périmètre de la mission : squad <b>Front Épargne</b>, dans la <b>tribe Épargne et Investissements</b>, sous l'égide de l'équipe <b>Test Engineering</b>."
    ],

    glossaire: [
      { k: "US / Epic", v: "User Story : description d'un besoin du point de vue utilisateur ; Epic : un ensemble de US." },
      { k: "3 Amigos", v: "Atelier de relecture d'une US entre métier, dev et QA, avant de la développer." },
      { k: "BDD / Gherkin", v: "Behavior Driven Development ; Gherkin : syntaxe « Étant donné / Quand / Alors » lisible par le métier." },
      { k: "DoD", v: "Definition of Done : critères pour qu'une US soit considérée comme terminée." },
      { k: "TNR", v: "Tests de non-régression : vérifier qu'une évolution n'a rien cassé d'existant." },
      { k: "E2E", v: "End to end : scénario de bout en bout, du début du parcours à son résultat final." },
      { k: "PV de recette", v: "Procès-verbal qui fige le résultat de la recette : périmètre, résultats, anomalies résiduelles, décision, signatures." },
      { k: "Go / NoGo", v: "Décision formelle de mise en production, appuyée sur des critères définis à l'avance." },
      { k: "Squash TM", v: "Outil de gestion des tests : projet → exigences → cas de test → campagnes → exécutions → anomalies." },
      { k: "Xray", v: "Extension Jira de gestion des tests, équivalent de Squash dans l'écosystème Jira." },
      { k: "Swagger / OpenAPI", v: "Contrat d'interface d'une API : endpoints, méthodes, schémas, codes de retour." },
      { k: "Mock", v: "Fausse réponse d'API renvoyée à l'app pour tester un écran sans dépendre du back." },
      { k: "Idempotence", v: "Propriété d'une opération qui, rejouée plusieurs fois, ne produit qu'un seul effet (un seul débit)." },
      { k: "DSP2", v: "Directive européenne sur les services de paiement : impose l'authentification forte du client." },
      { k: "RFR", v: "Revenu fiscal de référence : sert de plafond d'éligibilité pour le LEP." },
      { k: "PFU", v: "Prélèvement forfaitaire unique (30 %) : 12,8 % d'impôt sur le revenu + 17,2 % de prélèvements sociaux." },
      { k: "IFU", v: "Imprimé fiscal unique : récapitulatif annuel des revenus de placement, envoyé en février." },
      { k: "FGDR", v: "Fonds de garantie des dépôts et de résolution : garantit les dépôts jusqu'à 100 000 € par client et par banque." }
    ]
  },

  /* ---------------------------------------------------------------------
     Checklist, pièges, mémo
     --------------------------------------------------------------------- */
  checklist: {
    j1: [
      "Relire cette fiche en entier : règles d'or, déroulé, deux pitchs (Accor, BRED).",
      "Choisir et écrire <b>une réussite par mission</b> (Accor et BRED), en trois phrases chacune.",
      "Vérifier ses <b>chiffres clés</b> : 15 ans de tests (2011–2026), 20 ans en IT, BRED 3 ans (avr. 2023 – mai 2026), Accor 3 ans 4 mois (sept. 2019 – déc. 2022), Oodrive 2 ans 4 mois, Profil Technology 9 ans 10 mois.",
      "Relire la fiche de poste et le profil BforBank (section 06) : produits, squad, outils.",
      "Préparer <b>5 questions à poser</b> (section 05), pas plus.",
      "Vérifier le taux du Livret A et du LEP sur le site de BforBank ou economie.gouv.fr.",
      "Tester caméra, micro, fond, éclairage si l'entretien est en visio ; repérer le trajet et l'accès (Paris La Défense) si c'est sur site.",
      "Préparer : carnet + stylo, CV imprimé, tenue, bouteille d'eau, téléphone en silencieux.",
      "Dormir. Un entretien réussi se prépare la veille, pas à 6 h du matin."
    ],
    jourJ: [
      "Arriver 10 minutes avant (ou se connecter 5 minutes avant en visio).",
      "Sourire, regarder la caméra, serrer la main, dire son nom clairement.",
      "Prendre des notes visibles pendant la présentation du projet.",
      "Réponse en deux temps : la phrase directe, puis l'exemple. Une idée par réponse.",
      "Si on te coupe ou si tu t'égares : « Pour revenir à votre question… ».",
      "Terminer chaque échange par une question ou une preuve d'écoute.",
      "Noter les noms, les outils, les produits cités — et les utiliser dans ta conclusion.",
      "Remercier, demander les prochaines étapes et quand tu peux relancer."
    ],
    pieges: [
      { t: "Bluffer sur Squash.", d: "La réponse honnête — « non pratiqué, même logique que Xray, apprentissage rapide » — vaut mieux qu'une réponse prise en défaut sur le vocabulaire." },
      { t: "Bluffer sur Kafka ou SoapUI.", d: "Dis ce qui s'en rapproche, ce que tu ferais pour les tester, et comment tu apprendrais." },
      { t: "Dire « je certifie ISTQB ».", d: "C'est une formation (Learning Tree, 2015), pas une certification : dis-le exactement." },
      { t: "Les réponses générales.", d: "« Je suis rigoureux » ne vaut rien. « Voici un exemple où j'ai… » vaut tout." },
      { t: "Parler plus de 2 minutes sur une question simple.", d: "Le client décroche. Réponds, donne l'exemple, arrête-toi et propose : « Je peux détailler si vous voulez. »" },
      { t: "Ne parler que du front.", d: "Chaque fois que c'est possible, glisse le SQL, l'API ou la base — la cohérence front/back est ton avantage." },
      { t: "Critiquer un ancien client ou une ancienne équipe.", d: "Jamais. Si un sujet est sensible, parle de ce que tu as appris." },
      { t: "Oublier les règles du métier.", d: "Plafond, minimum, unicité, quinzaine, clôture : au moins trois de ces notions dans l'entretien." },
      { t: "Négocier le TJM en séance.", d: "« Le tarif est déjà discuté avec mon agent, je vous envoie les conditions. »" },
      { t: "Ne pas poser de questions.", d: "Deux questions minimum en conclusion, dont « quelles sont les prochaines étapes ? »." }
    ],
    memo: [
      { k: "Accroche", v: "15 ans de tests · 3 ans BRED (banque) · 3 ans 4 mois Accor (mobile, 100+ pays) · web, mobile, API" },
      { k: "Accor", v: "Mobile QA Lead · parcours réservation E2E · paiement multi-devises · push, install/MAJ, réseau · Charles Proxy · TestFlight · BrowserStack · Jira/Xray · Gherkin · Appium" },
      { k: "BRED", v: "Recette IT facturation électronique (ARGOS, TVA, B2B/B2C) · cahiers de recette Xray · SQL Oracle reprise de données · IA : brouillons de cas, Gherkin, requêtes de contrôle — tout relu et testé" },
      { k: "Épargne", v: "Livret A 22 950 € · LDDS 12 000 € · LEP 10 000 € (RFR 23 028 €) · Livret A/LDDS 1,7 % · LEP 2,5 % · Bfor+ 3,5 % 12 mois · minimum 10 € · un seul Livret A · intérêts par quinzaine" },
      { k: "Honnêteté", v: "Squash : non (logique Xray/Zephyr) · Kafka : non (principes connus) · SoapUI : à rafraîchir · ISTQB : formé, pas certifié" },
      { k: "À ne pas oublier", v: "Trois Amigos, PV de recette, Go/NoGo, TNR, challenge du PM, chapter QA, proposition d'apport IA" }
    ]
  }
});
