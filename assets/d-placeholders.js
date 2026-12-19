/* =========================================================================
   Données — les mentions « ✎ à personnaliser » : ce que toi seul peux
   remplir. Chacune a un champ sur le site (section « Complète ton dossier »),
   sauvegardé en local ; l'export JSON se recopie ensuite ici si tu veux
   graver tes réponses dans le code.
   ========================================================================= */
window.PREP = window.PREP || {};

Object.assign(window.PREP, {
  todos: [
    {
      id: "reussite-accor",
      label: "Accor — ta réussite chiffrée",
      hint: "Trois phrases max : quel résultat concret tu as obtenu (défauts bloquants attrapés avant la release, temps de campagne réduit, incident évité). Un nombre, même modeste, vaut mieux qu'un adjectif.",
      where: "Pitch Accor · réponse « équipe & missions »"
    },
    {
      id: "reussite-bred",
      label: "BRED — ta réussite chiffrée",
      hint: "La reprise de données COM → nouvelle base : combien d'écarts trouvés avant la bascule ? des anomalies bloquantes évitées en production ? Un souvenir précis et véridique.",
      where: "Pitch BRED · réponse SQL & données"
    },
    {
      id: "gain-ia",
      label: "IA — le temps gagné, en heures ou en %",
      hint: "Sur quoi l'IA t'a fait gagner du temps (génération de cas, synthèses d'US, requêtes SQL), à quelle fréquence, et surtout : comment tu vérifies ce qu'elle produit. Un ordre de grandeur honnête suffit.",
      where: "Pitch BRED (partie IA) · réponse « IA dans les tests »"
    },
    {
      id: "taille-squad",
      label: "La taille réelle de tes squads",
      hint: "Chez Accor et à la BRED : combien de PO, BA, développeurs, QA, Scrum Masters ? C'est la première question de la fiche — l'avoir en tête évite un blanc.",
      where: "Réponses « comment était composée ton équipe » · déroulé étape 4"
    },
    {
      id: "challenge-po",
      label: "Ton cas vécu de challenge PO / BA",
      hint: "Une US floue ou incomplète que tu as challengée AVANT fabrication : le manque trouvé (cas limite, règle absente, critère invérifiable), ce que tu as proposé, ce que ça a évité. Le récit « problème → action → résultat ».",
      where: "Réponse « challengé le PO » · mapping fiche de poste"
    },
    {
      id: "banque",
      label: "Ta banque au quotidien + ce que tu as vu chez BforBank",
      hint: "Ta banque réelle (jamais un mensonge), et les deux observations de parcours faites en parcourant bforbank.com AVANT l'entretien — regard QA : affichage des règles, gestion des erreurs, cohérence des montants.",
      where: "Réponse « utilises-tu une banque en ligne ? »"
    },
    {
      id: "tjm",
      label: "Ton TJM cible et ton plancher",
      hint: "Deux nombres fixés AVANT l'entretien : le TJM cible (SASU, facturation directe) et le plancher en dessous duquel tu ne vas pas. Regarde le marché QA senior banque IDF et la durée d'engagement visée. Ce chiffre doit sortir sans hésiter.",
      where: "Réponse TJM · conclusion de l'entretien"
    },
    {
      id: "echec",
      label: "Ton souvenir d'échec véridique",
      hint: "Un seul souvenir, avec une vraie conséquence et un vrai changement de pratique depuis. La trame proposée dans la banque de réponses est une proposition — remplace-la par TON histoire si elle est différente.",
      where: "Réponse « raconte-moi un échec »"
    }
  ]
});
