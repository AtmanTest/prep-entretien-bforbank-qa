/* =========================================================================
   Démo de bout en bout — rendu : écrans téléphone (iOS/Android), Charles Proxy
   simulé, simulateur de mocks, mini-Postman interactif, récapitulatif.
   ========================================================================= */
(function () {
  "use strict";
  var D = window.DEMO;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function jsonPretty(obj) {
    return esc(JSON.stringify(obj, null, 2))
      .replace(/("(?:[^"\\]|\\.)*")(\s*:)?/g, function (m, str, colon) {
        return colon ? '<span class="b">' + str + "</span>:" : '<span class="s">' + str + "</span>";
      })
      .replace(/\b(-?\d+(?:\.\d+)?)\b/g, '<span class="n">$1</span>');
  }

  /* =====================================================================
     ÉCRANS DE TÉLÉPHONE
     ===================================================================== */
  function sbar(kind, time) {
    var sig = kind === "ios" ? "●●●● 5G" : "5G ▂▄▆█";
    return '<div class="sbar"><span>' + (time || "09:41") + '</span><span class="sig">' + sig + ' <span style="margin-left:5px">87 %</span></span></div>';
  }
  function appbar(title, step) {
    return '<div class="appbar"><span class="back">‹</span><span>' + title + '</span>' + (step ? '<span class="step">' + step + '</span>' : "") + '</div>';
  }
  function card(k, v, m) {
    return '<div class="card-lite"><div class="k">' + k + '</div><div class="v">' + v + '</div>' + (m ? '<div class="m">' + m + '</div>' : "") + '</div>';
  }
  function line(lab, val) {
    return '<div class="row-line"><span class="lab">' + lab + '</span><span class="val">' + val + '</span></div>';
  }
  function mt(rows) {
    return '<div class="mini-table">' + rows.map(function (r) { return '<div><span>' + r[0] + '</span><span>' + r[1] + '</span></div>'; }).join("") + '</div>';
  }
  function alertBox(type, ic, html) {
    return '<div class="alert ' + type + '"><span class="ic">' + ic + '</span><div>' + html + '</div></div>';
  }

  var SCREENS = {
    /* ---------------- Accor ---------------- */
    "devises": { brand: "accor", kind: "ios", html: function () {
      return sbar("ios") + appbar("Réservation", "3/4") +
        '<div class="scr-body">' +
          '<div class="scr-sub">Hôtel Sakura · Tokyo · 2 nuits</div>' +
          '<div class="scr-title">Payer en</div>' +
          '<div class="chips"><span class="chip2">¥ JPY · 32 400 ¥ (hôtel)</span><span class="chip2 sel">€ EUR · 198,40 €</span></div>' +
          card("Montant converti", "198,40 €", "Taux 1 EUR = 163,32 JPY") +
          mt([["Taux appliqué", "19/12 · 09:41"], ["Taux garanti 24 h", "20/12 · 09:41"], ["Frais de conversion", "Inclus"]]) +
        '</div>' +
        '<div class="cta" style="background:#1a2b49">Continuer</div>';
    }},
    "expire": { brand: "accor", kind: "android", html: function () {
      return sbar("android") + appbar("Paiement", "4/4") +
        '<div class="scr-body">' +
          '<div class="scr-title">Confirmer le paiement</div>' +
          alertBox("err", "!", "<b>Le taux de change a expiré.</b><br>Actualisez le montant pour continuer.") +
          card("Montant", "198,40 €", "32 400 JPY → EUR") +
          line("Paiement envoyé", "Non") +
        '</div>' +
        '<div class="cta dim">Payer</div><div class="cta ghost" style="margin-top:-4px">Actualiser le montant</div>';
    }},
    "double": { brand: "accor", kind: "ios", html: function () {
      return sbar("ios") + appbar("Mes réservations") +
        '<div class="scr-body">' +
          '<div class="scr-title">2 réservations confirmées</div>' +
          '<div class="card-lite"><div class="k">Hôtel Sakura · Tokyo</div><div class="v" style="font-size:13px">AC-88412 · 198,40 €</div><div class="m">Aujourd\'hui · 14:22</div></div>' +
          '<div class="card-lite"><div class="k">Hôtel Sakura · Tokyo</div><div class="v" style="font-size:13px">AC-88413 · 198,40 €</div><div class="m">Aujourd\'hui · 14:22</div></div>' +
          alertBox("warn", "!", "Votre carte a été débitée <b>2 × 198,40 €</b>.") +
          '<div class="anno" data-label="BUG-218 · 2 réservations" style="top:121px;left:12px;right:12px;height:206px"></div>' +
        '</div>' +
        '<div class="cta" style="background:#1a2b49">Voir le détail</div>';
    }},
    "erreur500": { brand: "accor", kind: "ios", html: function () {
      return sbar("ios") + appbar("Paiement", "4/4") +
        '<div class="scr-body">' +
          '<div class="scr-title">Paiement</div>' +
          alertBox("err", "!", "<b>Une erreur est survenue.</b><br>Réessayez dans quelques instants.") +
          card("Montant", "198,40 €", "Aucune somme n'a été débitée") +
          line("Référence", "—") +
        '</div>' +
        '<div class="cta ghost" style="background:#1a2b49;color:#fff">Réessayer</div>';
    }},

    /* ---------------- BforBank ---------------- */
    "souscription": { brand: "bfor", kind: "ios", html: function () {
      return sbar("ios") + appbar("Mon épargne") +
        '<div class="scr-body">' +
          '<div class="scr-title">Ouvrir un Livret A</div>' +
          card("Taux annuel", "1,7 % net", "depuis le 1er août 2026") +
          mt([["Plafond de versements", "22 950 €"], ["Versement initial", "10 €"], ["Éligibilité", "1 Livret A / personne"], ["Intérêts", "par quinzaine"]]) +
          alertBox("ok", "✓", "Votre Livret A sera visible immédiatement dans Mon épargne.") +
        '</div>' +
        '<div class="cta teal">Ouvrir mon Livret A</div>';
    }},
    "unique": { brand: "bfor", kind: "android", html: function () {
      return sbar("android") + appbar("Ouvrir un Livret A") +
        '<div class="scr-body">' +
          '<div class="scr-title">Souscription impossible</div>' +
          alertBox("err", "!", "<b>Vous possédez déjà un Livret A</b><br>dans un autre établissement (contrôle fiscal).") +
          line("Un seul Livret A par personne", "Art. L.221-4") +
        '</div>' +
        '<div class="cta ghost">Retour à Mon épargne</div>';
    }},
    "plafond": { brand: "bfor", kind: "android", html: function () {
      return sbar("android") + appbar("Verser") +
        '<div class="scr-body">' +
          '<div class="scr-title">Verser sur mon Livret A</div>' +
          '<div class="field"><span class="amt">1 100,00 €</span><span class="cur">EUR</span></div>' +
          '<div class="progress2"><i style="width:95.6%"></i></div>' +
          mt([["Versements cumulés", "21 950 €"], ["Plafond", "22 950 €"], ["Reste disponible", "1 000 €"]]) +
          alertBox("err", "!", "<b>Plafond de versements atteint (22 950 €).</b><br>Il reste 1 000 € disponibles.") +
        '</div>' +
        '<div class="cta dim">Valider</div>';
    }},
    "bug511": { brand: "bfor", kind: "ios", html: function () {
      return sbar("ios") + appbar("Mon épargne") +
        '<div class="scr-body">' +
          '<div class="scr-title">Versement effectué</div>' +
          alertBox("ok", "✓", "1 100,00 € virés sur votre Livret A") +
          card("Nouveau solde", "23 200,00 €", "Livret A · 123") +
          mt([["Versements cumulés", "23 050 €"], ["Plafond", "22 950 €"]]) +
          alertBox("warn", "!", "Plafond dépassé de <b>100 €</b>") +
          '<div class="anno" data-label="BUG-511 · plafond dépassé" style="top:186px;left:12px;right:12px;height:76px"></div>' +
        '</div>' +
        '<div class="cta teal">Retour</div>';
    }},
    "timeout": { brand: "bfor", kind: "ios", html: function () {
      return sbar("ios") + appbar("Verser") +
        '<div class="scr-body">' +
          '<div class="scr-title">Verser sur mon Livret A</div>' +
          alertBox("warn", "!", "<b>Le service ne répond pas.</b><br>Vérifiez votre connexion puis réessayez.") +
          card("Montant", "1 100,00 €", "Délai dépassé après 10 s") +
          line("Somme débitée", "Aucune") +
        '</div>' +
        '<div class="cta ghost">Réessayer</div>';
    }}
  };

  function phoneHtml(screenKey, forcedKind) {
    var sc = SCREENS[screenKey];
    if (!sc) return "";
    var kind = forcedKind || sc.kind;
    return '<div class="phone ' + kind + '"><div class="phone-shell"><div class="screen ' + (sc.brand || "") + '">' + sc.html(kind) + '</div></div></div>';
  }

  /* =====================================================================
     CHARLES PROXY SIMULÉ (pour les captures)
     ===================================================================== */
  function chlsRow(m, path, st, sel, dim) {
    return '<div class="chls-row' + (sel ? " sel" : "") + (dim ? " dim" : "") + '"><span class="m">' + m + '</span><span class="p">' + esc(path) + '</span>' + (st ? '<span class="st st-' + st + '">' + st + '</span>' : "") + '</div>';
  }

  function charlesHtml(view) {
    if (view === "overview") {
      return '<div class="chls"><div class="chls-title"><span class="chls-dot"></span><b>Charles 5.0 — Recording</b><span>Accor · iOS 17 · iPhone 15</span></div>' +
        '<div class="chls-body"><div class="chls-side">' +
          '<div class="chls-side-head"><b>Structure</b><span>Sequence</span><span>Filter</span></div>' +
          '<div class="chls-filter">Filter…  api.accor-demo.local</div>' +
          '<div class="chls-group">api.accor-demo.local</div>' +
          chlsRow("GET", "/hotels/987/rates", 200, false, true) +
          chlsRow("GET", "/hotels/987/availability", 200, false, true) +
          chlsRow("GET", "/reservations/88412", 200, false, true) +
          chlsRow("POST", "/reservations/88412/payment", 201, false, false) +
          chlsRow("POST", "/reservations/88412/payment", 201, true, false) +
          chlsRow("GET", "/reservations", 200, false, true) +
        '</div><div class="chls-main">' +
          '<div class="chls-tabs"><span>Overview</span><span class="on">Request</span><span>Response</span><span>Summary</span></div>' +
          '<div class="chls-content"><span class="good">POST</span> /reservations/88412/payment <span class="dim">HTTP/1.1</span>\n' +
          '<span class="k">Host</span>: api.accor-demo.local\n' +
          '<span class="k">Authorization</span>: Bearer ••••••••••••\n' +
          '<span class="k">Content-Type</span>: application/json\n' +
          '<span class="k">User-Agent</span>: Accor/3.42 (iPhone15,3; iOS 17.5)\n' +
          '<span class="k">Accept-Language</span>: fr-FR\n' +
          '<span class="bad">Idempotency-Key : ABSENTE  ← la 2° requête est identique à la 1°</span>\n\n' +
          '<span class="dim">Body</span>\n' +
          '{ "reservationId": 88412, "amount": 19840, "currency": "EUR", "paymentToken": "tok_•••" }\n\n' +
          '<span class="k">Réponse 1</span> → <span class="good">HTTP 201 Created</span>  { "ref": "AC-88412", "status": "CONFIRMED" }\n' +
          '<span class="k">Réponse 2</span> → <span class="good">HTTP 201 Created</span>  { "ref": "AC-88413", "status": "CONFIRMED" }\n' +
          '<span class="hl">→ Deux réservations créées à 278 ms d\'intervalle : le back n\'a rien à dédupliquer.</span>' +
          '</div></div></div></div>';
    }
    if (view === "maplocal") {
      return '<div class="chls"><div class="chls-title"><span class="chls-dot"></span><b>Charles — Tools › Map Local</b><span>BforBank · Android 14</span></div>' +
        '<div class="chls-dialog">' +
          '<h6>Map Local Settings</h6>' +
          '<div class="chls-field"><span>Map to</span><span class="inp">Local text (mock)</span></div>' +
          '<div class="chls-field"><span>URL</span><span class="inp">http://api.bfor-demo.local/epargne/livrets/123/versements</span></div>' +
          '<div class="chls-field"><span>Status</span><span class="inp">400 — Bad Request</span></div>' +
          '<div class="chls-field"><span>Response body</span><span class="inp tall">{\n  "code": "PLAFOND_DEPASSE",\n  "message": "Plafond de versements atteint (22 950 €).",\n  "plafondVersements": 2295000,\n  "versementsActuels": 2195000,\n  "montantDemande": 110000\n}</span></div>' +
          '<div class="chls-field"><span>Header</span><span class="inp">Content-Type: application/json</span></div>' +
          '<div class="chls-actions"><span class="chls-btn">Cancel</span><span class="chls-btn">Import…</span><span class="chls-btn primary">OK</span></div>' +
          '<div class="chls-content" style="padding:.4rem 0 0;color:#555">→ L\'écran « Plafond dépassé » se teste <b>avant</b> que le back ne soit corrigé. Même méthode pour 409, 500, timeout.</div>' +
        '</div></div>';
    }
    if (view === "response") {
      return '<div class="chls"><div class="chls-title"><span class="chls-dot"></span><b>Charles 5.0 — Recording</b><span>BforBank · iOS 17 vs Android 14</span></div>' +
        '<div class="chls-body"><div class="chls-side">' +
          '<div class="chls-side-head"><b>Sequence</b><span>Structure</span></div>' +
          '<div class="chls-group">api.bfor-demo.local</div>' +
          chlsRow("GET", "/epargne/livrets", 200, false, true) +
          chlsRow("POST", "/epargne/livrets/123/versements", 400, false, false) +
          chlsRow("POST", "/epargne/livrets/123/versements", 200, true, false) +
          chlsRow("GET", "/epargne/livrets/123", 200, false, true) +
        '</div><div class="chls-main">' +
          '<div class="chls-tabs"><span>Overview</span><span>Request</span><span class="on">Response</span><span>Summary</span></div>' +
          '<div class="chls-content"><span class="dim">HTTP/1.1</span> <span class="good">200 OK</span>   <span class="dim">Content-Type: application/json · 192 o · 213 ms</span>\n\n' +
          '{\n  "operation": { "id": "OP-90031", "type": "VERSEMENT", "montant": 110000, "statut": "EXECUTE" },\n' +
          '  "solde": <span class="hl">2320000</span>,        <span class="dim">// 23 200,00 €</span>\n' +
          '  "versementsCumules": <span class="hl">2305000</span>,  <span class="dim">// 23 050 € &gt; plafond</span>\n' +
          '  "plafondVersements": 2295000\n}\n\n' +
          '<span class="bad">← iOS reçoit 200 et accepte le versement. La même requête depuis Android reçoit 400 PLAFOND_DEPASSE.</span>\n' +
          '<span class="hl">Le contrôle n\'est fait que dans l\'app Android : l\'API ne revérifie pas SUM(versements).</span>' +
          '</div></div></div></div>';
    }
    return "";
  }

  /* =====================================================================
     POSTMAN SIMULÉ
     ===================================================================== */
  function pmRequestById(id) {
    return D.postman.requests.filter(function (r) { return r.id === id; })[0] || D.postman.requests[0];
  }

  function postmanHtml(reqId, sent) {
    var P = D.postman, req = pmRequestById(reqId);
    var side = "";
    var lastFolder = "";
    P.requests.forEach(function (r) {
      if (r.folder !== lastFolder) { side += '<div class="pm-folder">' + esc(r.folder) + '</div>'; lastFolder = r.folder; }
      side += '<div class="pm-req' + (r.id === req.id ? " on" : "") + '" data-req="' + r.id + '"><span class="pm-m ' + r.method + '">' + r.method + '</span><span>' + esc(r.name.replace(/^[A-Z]+ /, "").slice(0, 34)) + '</span></div>';
    });
    var resp = req.resp;
    var statusCls = "s" + resp.status;
    var hdrs = req.headers.concat(resp.headers || []).map(function (h) { return '<span><b>' + esc(h[0]) + ':</b> ' + esc(h[1]) + '</span>'; }).join("");
    var testsHtml = resp.tests.map(function (t) { return '<div class="pm-test' + (t.pass ? "" : " fail") + '">' + esc(t.name) + '</div>'; }).join("");
    return '<div class="pm">' +
      '<div class="pm-head"><span class="pm-dot"></span><span>Postman — BforBank · Épargne · Collection</span><span style="margin-left:auto">' + esc(P.env.filter(function (e) { return e.k === "baseUrl"; })[0].v) + '</span></div>' +
      '<div class="pm-tabs"><span class="on">Environnement : recette</span><span>Variables (5)</span><span>Runner</span></div>' +
      '<div class="pm-grid"><div class="pm-side">' + side + '</div>' +
        '<div class="pm-main">' +
          '<div class="pm-bar"><span class="pm-m ' + req.method + '" style="width:3rem">' + req.method + '</span><span class="pm-url">' + esc(req.url) + '</span><button class="pm-send" data-send="' + req.id + '" type="button">Send</button></div>' +
          '<div class="pm-tabs2"><span>Params</span><span>Headers (' + req.headers.length + ')</span><b>Body</b><span>Pre-request</span><span>Tests</span></div>' +
          '<div class="pm-panes">' +
            '<div class="pm-pane"><h5>Body · raw · JSON</h5><pre class="pm-json">' + (req.body ? esc(req.body) : '<span class="pm-401note">— pas de corps pour un GET —</span>') + '</pre>' +
              '<h5 style="margin-top:.3rem">En-têtes</h5><div class="pm-hdr">' + req.headers.map(function (h) { return '<span><b>' + esc(h[0]) + ':</b> ' + esc(h[1]) + '</span>'; }).join("") + '</div></div>' +
            '<div class="pm-pane">' +
              (sent ? '<h5>Response</h5><div class="pm-hdr"><span class="pm-status ' + statusCls + '">' + resp.status + ' ' + esc(resp.text) + '</span><span><b>' + resp.time + ' ms</b></span><span><b>' + resp.size + '</b></span></div>' +
                '<pre class="pm-json">' + esc(resp.body) + '</pre>' +
                '<h5 style="margin-top:.3rem">Test Results — ' + resp.tests.filter(function (t) { return t.pass; }).length + '/' + resp.tests.length + '</h5><div class="pm-tests">' + testsHtml + '</div>'
                : '<h5>Response</h5><div class="pm-401note">Clique sur « Send » pour rejouer la requête (réponse simulée, rien ne quitte le navigateur).</div>') +
            '</div>' +
          '</div>' +
        '</div></div></div>';
  }

  window.DEMO_UI = {
    phoneHtml: phoneHtml,
    charlesHtml: charlesHtml,
    postmanHtml: postmanHtml,
    screens: SCREENS
  };

  /* =====================================================================
     RENDU DE LA PAGE demo.html
     ===================================================================== */
  if (!$("#demo-nav")) { return; }   /* mode capture : pas de page à rendre */

  var SECTIONS = [
    { href: "parcoeur.html", n: "★", label: "Par cœur — à réciter" },
    { href: "audio.html", n: "♪", label: "Audio complet" },
    { id: "apercu-demo", n: "01", label: "Vue d'ensemble" },
    { id: "accor", n: "02", label: "Accor — E2E" },
    { id: "bfor", n: "03", label: "BforBank — E2E" },
    { id: "charles", n: "04", label: "Charles Proxy" },
    { id: "mocks", n: "05", label: "Mocks & données" },
    { id: "postman", n: "06", label: "Postman" },
    { id: "rappel", n: "07", label: "Rappel de tout" }
  ];

  function renderNav() {
    $("#demo-nav").innerHTML = SECTIONS.map(function (s) {
      if (s.href) return '<a class="nav-star" href="' + s.href + '"><span class="n">' + s.n + '</span>' + s.label + '</a>';
      return '<a href="#' + s.id + '" data-id="' + s.id + '"><span class="n">' + s.n + '</span>' + s.label + '</a>';
    }).join("");
    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) $$("#demo-nav a").forEach(function (a) { a.classList.toggle("on", a.dataset.id === e.target.id); });
        });
      }, { rootMargin: "-25% 0px -65% 0px" });
      SECTIONS.forEach(function (s) { var el = document.getElementById(s.id); if (el) obs.observe(el); });
    }
    $$("#demo-nav a").forEach(function (a) { a.addEventListener("click", function () { $(".side").classList.remove("open"); $(".scrim").classList.remove("on"); }); });
  }

  function pill(r) {
    return '<span class="pill-res ' + (r === "OK" ? "ok" : "ko") + '">' + (r === "OK" ? "✓ OK" : "✗ KO") + '</span>';
  }
  function norm(s) { return s.replace(/^✗ /, ""); }

  function casesTable(track) {
    return '<div class="tbl-wrap"><table><thead><tr><th>ID</th><th>Cas de test</th><th>Type</th><th>Prio</th><th>Résultat</th><th>Note / anomalie</th></tr></thead><tbody>' +
      track.cases.map(function (c) {
        return '<tr><td><b>' + c.id + '</b></td><td class="req">' + c.title + '</td><td>' + c.type + '</td><td>' + c.prio + '</td><td>' + pill(c.result) + '</td>' +
          '<td>' + (c.bug ? '<a class="bug-link" href="#' + c.bug + '">' + c.bug + '</a> · ' : "") + c.note + '</td></tr>';
      }).join("") + '</tbody></table></div>';
  }

  function gherkin(txt) {
    var kw = /(Feature:|Scenario:|Étant donné |Quand |Alors |Et )/g;
    return esc(txt).replace(kw, '<span class="kw">$1</span>');
  }

  function usBlock(us) {
    return '<div class="card" style="margin-top:.8rem"><div style="display:flex;flex-wrap:wrap;gap:.6rem;align-items:baseline"><span class="us-id">' + us.id + '</span><b>' + us.title + '</b></div>' +
      '<pre class="gherkin">' + gherkin(us.gherkin) + '</pre>' +
      '<ul class="ac-list">' + us.ac.map(function (a) { return '<li>' + a + '</li>'; }).join("") + '</ul></div>';
  }

  function bugCard(b) {
    var fixed = /Fermé/.test(b.status);
    return '<article class="bug' + (fixed ? " fixed" : "") + '" id="' + b.id + '">' +
      '<div class="bug-top"><span class="bug-id">' + b.id + '</span><h4>' + b.title + '</h4>' +
        '<span class="status ' + (fixed ? "ok" : "warn") + '">' + b.status + '</span></div>' +
      '<div class="bug-meta"><span class="pill">Sévérité <b>' + b.severity + '</b></span><span class="pill">Priorité <b>' + b.prio + '</b></span><span class="pill">Vu sur <b>' + b.where + '</b></span></div>' +
      '<div class="bug-grid">' +
        '<div class="bug-block"><b class="k">Étapes de reproduction</b><ol>' + b.steps.map(function (s) { return '<li>' + s + '</li>'; }).join("") + '</ol></div>' +
        '<div class="bug-block"><b class="k">Attendu</b><p class="exp">' + b.expected + '</p>' +
          '<b class="k" style="margin-top:.5rem">Obtenu</b><p class="obs">' + b.obtained + '</p></div>' +
      '</div>' +
      '<div class="bug-grid">' +
        '<div class="bug-block"><b class="k">Impact</b><p>' + b.impact + '</p><b class="k" style="margin-top:.5rem">Analyse</b><p>' + b.analysis + '</p></div>' +
        '<div class="bug-block"><b class="k">Correction & re-test</b><p>' + b.fix + '</p><b class="k" style="margin-top:.5rem">Environnement</b><p>' + b.env + '</p></div>' +
      '</div>' +
      (b.trace ? '<div class="bug-block" style="margin-top:.8rem"><b class="k">Trace réseau (Charles Proxy)</b><div class="tbl-wrap" style="margin-top:.3rem"><table style="min-width:600px"><thead><tr><th>Heure</th><th>Requête</th><th>HTTP</th><th>Observation</th></tr></thead><tbody>' +
        b.trace.map(function (t) { return '<tr><td>' + t.time + '</td><td>' + esc(t.req) + '</td><td>' + t.status + '</td><td>' + esc(t.note) + '</td></tr>'; }).join("") + '</tbody></table></div></div>' : "") +
      (b.evidence ? '<div class="bug-evidences">' + b.evidence.map(function (src) {
        return '<figure><a href="' + src + '" target="_blank" rel="noopener"><img src="' + src + '" alt="Preuve ' + b.id + '" loading="lazy"></a><figcaption>' + src.split("/").pop() + '</figcaption></figure>';
      }).join("") + '</div>' : "") +
      '</article>';
  }

  function shots(list) {
    return '<div class="shots">' + list.map(function (s) {
      return '<figure class="shot"><a href="' + s.file + '" target="_blank" rel="noopener"><img src="' + s.file + '" alt="' + esc(s.title) + '" loading="lazy"></a><figcaption><b>' + esc(s.title) + '</b>' + esc(s.caption) + '</figcaption></figure>';
    }).join("") + '</div>';
  }

  function renderOverview() {
    $("#demo-stats").innerHTML = [
      ["2", "parcours E2E · iOS & Android"],
      ["16", "cas de test rattachés aux US"],
      ["4", "anomalies documentées"],
      ["3", "captures Charles · 8 mocks"],
      ["7", "requêtes Postman testées"]
    ].map(function (x) { return '<div class="dstat"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join("");
    $("#demo-chain").innerHTML = D.recap.chain.map(function (c) {
      return '<div class="chain-step"><span class="n">' + c.n + '</span><b>' + c.t + '</b><span>' + c.d + '</span></div>';
    }).join("");
    $("#demo-bugs-summary").innerHTML = '<div class="tbl-wrap"><table><thead><tr><th>Bug</th><th>Piste</th><th>Titre</th><th>Sévérité</th><th>Statut</th><th>Leçon</th></tr></thead><tbody>' +
      D.recap.bugs.map(function (b) {
        return '<tr><td><a class="bug-link" href="#' + b.id + '">' + b.id + '</a></td><td>' + b.track + '</td><td class="req">' + b.t + '</td><td>' + b.sev + '</td><td>' + b.status + '</td><td>' + b.lesson + '</td></tr>';
      }).join("") + '</tbody></table></div>';
  }

  function renderTrack(track, prefix) {
    var el = $("#" + prefix);
    el.innerHTML =
      '<div class="track-head"><span class="track-badge is-' + track.key + '">' + track.brand + '</span><span class="pill">' + track.platforms + '</span><span class="pill">Démo · 2 parcours</span></div>' +
      '<p class="lede" style="color:var(--muted);max-width:72ch;margin:.2rem 0 1rem">' + track.context + '</p>' +
      '<h3 class="sub">User stories &amp; critères d\'acceptation</h3>' + track.us.map(usBlock).join("") +
      '<h3 class="sub">Cas de test &amp; résultats</h3>' + casesTable(track) +
      '<h3 class="sub">Captures d\'écran (écrans reconstitués)</h3>' + shots(track.screens) +
      '<h3 class="sub">Anomalies</h3>' + track.bugs.map(bugCard).join("") +
      (track.sql ? '<h3 class="sub">Contrôle SQL associé</h3><div class="code-wrap"><div class="code-title"><span>Oracle — contrôle du plafond (BUG-511)</span><button class="copy-btn" type="button" data-copy="sql-' + track.key + '">Copier</button></div><pre class="code" id="sql-' + track.key + '">' + esc(track.sql.join("\n")) + '</pre></div>' : "");
  }

  /* ---------------- Charles ---------------- */
  function renderCharles() {
    $("#charles-why").innerHTML = [
      { t: "Voir ce que l'app envoie vraiment", d: "Charles s'interpose entre le téléphone et l'API (proxy HTTP/HTTPS) : on lit méthode, URL, en-têtes, corps de la requête et de la réponse, code HTTP et temps de réponse." },
      { t: "Trancher front ou back", d: "Une réponse 200 avec des données incohérentes = bug back ou contrôle manquant. Une requête mal formée = bug app. La trace réseau est la preuve, pas l'intuition." },
      { t: "Fabriquer les cas rares (mocks)", d: "Map Local renvoie une réponse écrite à la main (400 plafond, 409 idempotence, 500, timeout via Throttle) sans attendre que le back soit prêt ou corrigé." },
      { t: "Prouver dans l'anomalie", d: "La trace (tableau Heure / Requête / HTTP) et l'export .chls sont joints au bug : le développeur reproduit en trente secondes." }
    ].map(function (x) { return '<div class="card"><h4 class="mini">' + x.t + '</h4><p style="margin:0;color:var(--muted);font-size:.9rem">' + x.d + '</p></div>'; }).join("");

    $("#charles-setup").innerHTML =
      '<div class="grid-2">' +
      '<div class="card"><h4 class="mini">iOS — 5 étapes</h4><ol style="color:var(--muted);font-size:.88rem">' +
        '<li>Téléphone et Mac sur le <b>même Wi-Fi</b> ; noter l\'IP du Mac (Réglages réseau).</li>' +
        '<li>Réglages › Wi-Fi › (i) › <b>Configurer le proxy → Manuel</b> : serveur = IP du Mac, port <b>8888</b>.</li>' +
        '<li>Safari → <b>chls.pro/ssl</b> → autoriser le profil téléchargé.</li>' +
        '<li>Réglages › Général › Informations › <b>Réglage des certificats</b> → activer le certificat Charles (sinon les sites HTTPS restent illisibles).</li>' +
        '<li>Dans Charles : <b>Proxy › SSL Proxying Settings</b> → activer, ajouter <code>*:443</code> (ou le domaine de test).</li>' +
      '</ol></div>' +
      '<div class="card"><h4 class="mini">Android — 5 étapes</h4><ol style="color:var(--muted);font-size:.88rem">' +
        '<li>Même Wi-Fi ; Wi-Fi › Modifier le réseau › <b>Proxy → Manuel</b> : IP du Mac, port 8888.</li>' +
        '<li>Ouvrir le navigateur → <b>chls.pro/ssl</b> → installer le certificat.</li>' +
        '<li>Paramètres › Sécurité › Chiffrement › <b>Installer un certificat → CA</b> (nom : Charles).</li>' +
        '<li>Android 7+ : les apps ne font pas confiance aux certificats <b>utilisateur</b> — utiliser un <b>build de recette/debug</b> avec <code>network_security_config</code>, ou un émulateur dédié.</li>' +
        '<li>Charles : SSL Proxying activé sur le domaine ; vérifier que le trafic apparaît en clair.</li>' +
      '</ol></div></div>' +
      '<div class="note-demo"><b>Le piège bancaire à connaître</b> : une app qui fait du <b>certificate pinning</b> refuse le certificat de Charles, et c\'est une bonne pratique de sécurité. Ce n\'est pas un échec : on passe par un build de recette prévu pour ça, les logs de l\'app, ou les mocks de l\'équipe. Le dire en entretien montre qu\'on comprend pourquoi.</div>';

    $("#charles-read").innerHTML =
      '<div class="grid-2">' +
      '<div class="card"><h4 class="mini">Lire une trace — la méthode en 6 questions</h4><ol style="color:var(--muted);font-size:.88rem">' +
        '<li>La bonne <b>URL et la bonne méthode</b> sont-elles appelées, au bon moment ?</li>' +
        '<li>Les <b>en-têtes</b> sont-ils complets (Authorization, Content-Type, Idempotency-Key, version de l\'app) ?</li>' +
        '<li>Le <b>corps</b> de la requête est-il exact (montant en centimes, devise, identifiants) ?</li>' +
        '<li>Le <b>code HTTP</b> est-il celui attendu (200/201, 400, 401, 409, 500) ?</li>' +
        '<li>La <b>réponse</b> contient-elle des données cohérentes (solde, statut, plafond) ?</li>' +
        '<li>Le <b>temps de réponse</b> reste-t-il acceptable, et le comportement en timeout a-t-il été vu ?</li>' +
      '</ol></div>' +
      '<div class="card"><h4 class="mini">Les 6 gestes utiles de Charles</h4><ul style="color:var(--muted);font-size:.88rem">' +
        '<li><b>SSL Proxying Settings</b> — lire le HTTPS de l\'app.</li>' +
        '<li><b>Map Local</b> — renvoyer une réponse fabriquée (le mock).</li>' +
        '<li><b>Breakpoints</b> — geler une requête, la modifier à la volée (ajouter une clé, changer un montant).</li>' +
        '<li><b>Rewrite</b> — transformer un en-tête ou un corps automatiquement.</li>' +
        '<li><b>Throttle</b> — simuler 3G, latence, coupure : tester timeouts et reprises.</li>' +
        '<li><b>Save session (.chls) / Export HAR</b> — joindre la trace à l\'anomalie.</li>' +
      '</ul></div></div>';

    $("#charles-shots").innerHTML =
      '<figure class="shot-wide"><a href="assets/demo/charles-overview.png" target="_blank" rel="noopener"><img src="assets/demo/charles-overview.png" alt="Charles — deux POST payment identiques" loading="lazy"></a>' +
      '<figcaption><b>1 · Lire — BUG-218 (Accor)</b>Deux POST /reservations/88412/payment identiques à 278 ms d\'intervalle, 201 tous les deux, sans en-tête Idempotency-Key : la preuve que le back ne peut pas dédupliquer.</figcaption></figure>' +
      '<figure class="shot-wide" style="margin-top:1.1rem"><a href="assets/demo/charles-response.png" target="_blank" rel="noopener"><img src="assets/demo/charles-response.png" alt="Charles — réponse 200 avec plafond dépassé" loading="lazy"></a>' +
      '<figcaption><b>2 · Comparer — BUG-511 (BforBank)</b>La même requête donne 400 PLAFOND_DEPASSE depuis Android et 200 OK depuis iOS (solde 23 200 €, versements cumulés 23 050 €) : le contrôle n\'existe que dans l\'app Android.</figcaption></figure>' +
      '<figure class="shot-wide" style="margin-top:1.1rem"><a href="assets/demo/charles-maplocal.png" target="_blank" rel="noopener"><img src="assets/demo/charles-maplocal.png" alt="Charles — Map Local pour simuler un 400" loading="lazy"></a>' +
      '<figcaption><b>3 · Mocker — Map Local (BforBank)</b>On force un 400 PLAFOND_DEPASSE pour tester l\'écran « Plafond atteint » avant la correction du back. Même technique pour 409, 500, timeout (Throttle).</figcaption></figure>';

    $("#charles-table").innerHTML =
      '<div class="tbl-wrap"><table><thead><tr><th>Besoin</th><th>Fonction Charles</th><th>Exemple sur la démo</th></tr></thead><tbody>' +
      [
        ["Voir le HTTPS de l'app", "SSL Proxying + certificat", "Lire POST /reservations/…/payment depuis l'iPhone"],
        ["Simuler une erreur back", "Map Local (texte local)", "400 PLAFOND_DEPASSE sans attendre le back"],
        ["Modifier une requête en vol", "Breakpoint / Rewrite", "Ajouter Idempotency-Key pour vérifier la déduplication"],
        ["Tester la lenteur / coupure", "Throttle", "3G + 5 s de latence → écran timeout et reprise"],
        ["Rejouer un appel", "Repeat / Compose", "Renvoyer 10 versements pour stresser le plafond"],
        ["Prouver une anomalie", "Save session .chls / Export HAR", "Joindre la trace du BUG-218 au ticket"],
        ["Rediriger vers un autre serveur", "Map Remote", "Basculer l'app de la recette vers une maquette"]
      ].map(function (r) { return '<tr><td class="req"><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join("") +
      '</tbody></table></div>';

    $("#charles-limits").innerHTML =
      '<div class="grid-2">' +
      '<div class="card"><h4 class="mini">Limites & bonnes pratiques</h4><ul style="color:var(--muted);font-size:.88rem">' +
        '<li><b>Certificate pinning</b> : l\'app refuse le proxy — prévoir un build de recette, ou passer par les logs.</li>' +
        '<li><b>Données personnelles</b> : un jeton Bearer, un extrait de compte ou un cookie ne se collent pas dans un ticket. On expurge la trace avant de la partager.</li>' +
        '<li><b>Environnement de test uniquement</b> : jamais de trafic de production intercepté sans autorisation.</li>' +
        '<li><b>HTTP/2, WebSocket</b> : vérifier que le protocole est bien lisible (SSL Proxying sur le bon domaine).</li>' +
      '</ul></div>' +
      '<div class="card"><h4 class="mini">Charles ou Postman ? Les deux, pas la même chose</h4><div class="tbl-wrap" style="border:0"><table style="min-width:0"><tbody>' +
        '<tr><td class="req"><b>Charles</b></td><td>Observer ce que <b>l\'app</b> envoie réellement (iOS/Android), modifier ou simuler une réponse sans toucher au code.</td></tr>' +
        '<tr><td class="req"><b>Postman</b></td><td><b>Rejouer et automatiser</b> les appels API : collection, variables d\'environnement, tests pm.test, runner, CI avec Newman.</td></tr>' +
        '<tr><td class="req"><b>Enchaînement</b></td><td>Charles repère l\'appel suspect → Postman l\'isole, l\'envoie avec des cas limites et affirme le comportement attendu.</td></tr>' +
      '</tbody></table></div></div></div>';
  }

  /* ---------------- Mocks ---------------- */
  function renderMocks() {
    $("#mocks-intro").textContent = D.mock.intro;
    var tracks = [
      { k: "accor", label: "Accor — paiement" },
      { k: "bfor", label: "BforBank — épargne" }
    ];
    $("#sim-tracks").innerHTML = tracks.map(function (t) { return '<button class="sim-chip" type="button" data-track="' + t.k + '">' + t.label + '</button>'; }).join("");
    $("#sim-scenarios").innerHTML = '<span class="tstat">Scénario&nbsp;:</span>';
    var state = { track: "accor", scenario: null, reqSent: null };

    function setTrack(k) {
      state.track = k;
      $$("#sim-tracks .sim-chip").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.track === k ? "true" : "false"); });
      var list = D.mock.scenarios.filter(function (s) { return s.track === k; });
      $("#sim-scenarios").innerHTML = '<span class="tstat">Scénario&nbsp;:</span>' + list.map(function (s, i) {
        return '<button class="sim-chip" type="button" data-sc="' + s.id + '" aria-pressed="' + (i === 0 ? "true" : "false") + '">' + s.label + '</button>';
      }).join("");
      $$("#sim-scenarios .sim-chip").forEach(function (b) {
        b.addEventListener("click", function () { setScenario(b.dataset.sc); });
      });
      setScenario(list[0].id);
    }
    function setScenario(id) {
      state.scenario = D.mock.scenarios.filter(function (s) { return s.id === id; })[0];
      $$("#sim-scenarios .sim-chip").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.sc === id ? "true" : "false"); });
      var sc = state.scenario;
      $("#sim-phone").innerHTML = phoneHtml(sc.screen);
      $("#sim-phone").querySelector(".phone").classList.add(sc.track === "bfor" ? "is-bfor" : "is-accor");
      $("#sim-info").innerHTML =
        '<div class="kv-box"><h4>Ce que l\'écran doit faire</h4><p>' + sc.expected + '</p></div>' +
        '<div class="kv-box"><h4>Verdict</h4><p class="verdict ' + (/Non conforme/.test(sc.verdict) ? "ko" : "ok") + '">' + sc.verdict + '</p></div>' +
        '<div class="kv-box"><h4>Réponse du mock · ' + esc(sc.endpoint) + ' · HTTP ' + (sc.http || "timeout") + '</h4><pre class="json">' + jsonPretty(sc.body) + '</pre></div>';
    }
    $$("#sim-tracks .sim-chip").forEach(function (b) { b.addEventListener("click", function () { setTrack(b.dataset.track); }); });
    setTrack("accor");

    /* fixtures JSON */
    $("#mocks-fixtures").innerHTML = [
      { id: "fx-livrets", label: "Jeu de données — livrets & plafonds", obj: { livrets: [{ id: 123, produit: "LIVRET_A", statut: "OUVERT", solde: 2210000, versementsCumules: 2195000, plafondVersements: 2295000, taux: 0.017 }, { id: 124, produit: "LDDS", statut: "OUVERT", solde: 840000, versementsCumules: 840000, plafondVersements: 1200000, taux: 0.017 }, { id: 125, produit: "LIVRET_A", statut: "CLOTURE", solde: 0, versementsCumules: 0 }] } },
      { id: "fx-scen", label: "Scénarios du mock — matrice état → réponse", obj: { scenarios: [{ nom: "nominal", reponse: "200 OK", app: "valide, solde mis à jour" }, { nom: "plafond", reponse: "400 PLAFOND_DEPASSE", app: "message rouge, solde inchangé" }, { nom: "idempotence", reponse: "409 IDEMPOTENCE_CONFLICT", app: "une seule opération, pas de double débit" }, { nom: "serveur", reponse: "500 INTERNAL_ERROR", app: "message générique + Réessayer, aucun débit" }, { nom: "lent", reponse: "timeout 10 s", app: "message réseau, retry avec la même clé" }, { nom: "expire", reponse: "401 TOKEN_EXPIRE", app: "retour à l'écran de connexion" }] } },
      { id: "fx-accor", label: "Accor — taux & réservations", obj: { hotelId: 987, deviseHotel: "JPY", devisePaiement: "EUR", montantHotel: 32400, taux: 0.006123, montantConverti: 19840, expiresAt: "2026-12-20T09:00:00Z", reservationId: 88412, idempotencyKey: "5f0c9a2e-…" } }
    ].map(function (f) {
      return '<details class="fixture"><summary>' + f.label + '</summary><div class="fx-body"><pre class="json">' + jsonPretty(f.obj) + '</pre></div></details>';
    }).join("");
  }

  /* ---------------- Postman ---------------- */
  function renderPostman() {
    $("#postman-intro").textContent = D.postman.intro;
    $("#postman-env").innerHTML = '<div class="tbl-wrap"><table><thead><tr><th>Variable</th><th>Valeur</th></tr></thead><tbody>' +
      D.postman.env.map(function (e) { return '<tr><td class="req"><b>{{' + e.k + '}}</b></td><td>' + esc(e.v) + '</td></tr>'; }).join("") + '</tbody></table></div>';
    $("#postman-folders").innerHTML = D.postman.folders.map(function (f) {
      return '<div class="chain-step"><span class="n">' + f.name.split(" · ")[0] + '</span><b>' + f.name.split(" · ")[1] + '</b><span>' + f.reqs.map(esc).join("<br>") + '</span></div>';
    }).join("");
    $("#postman-snippets").innerHTML = D.postman.snippets.map(function (s, i) {
      return '<div class="code-title"><span>' + s.title + '</span><button class="copy-btn" type="button" data-copy="snip-' + i + '">Copier</button></div><pre class="code" id="snip-' + i + '">' + esc(s.code) + '</pre>';
    }).join("");

    var pmState = { req: "req-versement-400", sent: true };
    function drawPm() { $("#pm-mount").innerHTML = postmanHtml(pmState.req, pmState.sent); bindPm(); }
    function bindPm() {
      $$("#pm-mount .pm-req").forEach(function (r) {
        r.addEventListener("click", function () { pmState.req = r.dataset.req; pmState.sent = false; drawPm(); });
      });
      $$("#pm-mount .pm-send").forEach(function (b) {
        b.addEventListener("click", function () { pmState.sent = true; drawPm(); });
      });
    }
    drawPm();
    $("#postman-runner").textContent = D.postman.runner;
  }

  /* ---------------- Récap ---------------- */
  function renderRecap() {
    $("#recap-interview").innerHTML = D.recap.interview.map(function (t) { return '<div class="speak">' + t + '</div>'; }).join("");
    $("#recap-mapping").innerHTML = '<div class="tbl-wrap"><table><thead><tr><th>Exigence de la fiche BforBank</th><th>Où la démo y répond</th></tr></thead><tbody>' +
      D.recap.mapping.map(function (m) { return '<tr><td class="req"><b>' + m.req + '</b></td><td>' + m.where + '</td></tr>'; }).join("") + '</tbody></table></div>';
    $("#recap-glossaire").innerHTML = D.recap.glossaire.map(function (g) { return '<div><dt>' + g.k + '</dt><dd>' + g.v + '</dd></div>'; }).join("");
  }

  /* ---------------- interactions générales ---------------- */
  function setupUi() {
    $(".topbar .toggle").addEventListener("click", function () { $(".side").classList.add("open"); $(".scrim").classList.add("on"); });
    $(".scrim").addEventListener("click", function () { $(".side").classList.remove("open"); $(".scrim").classList.remove("on"); });
    $$(".js-print").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });

    var tt = $("#theme-toggle");
    if (tt) {
      var saved = "dark";
      try { saved = JSON.parse(localStorage.getItem("bforprep.v2.theme") || '"dark"'); } catch (e) {}
      function apply(t) { document.documentElement.setAttribute("data-theme", t === "light" ? "light" : "dark"); tt.textContent = t === "light" ? "☀" : "☾"; }
      apply(saved);
      tt.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
        apply(next);
        try { localStorage.setItem("bforprep.v2.theme", JSON.stringify(next)); } catch (e) {}
      });
    }
    document.addEventListener("click", function (e) {
      var btn = e.target.closest && e.target.closest("[data-copy]");
      if (!btn) return;
      var src = document.getElementById(btn.dataset.copy);
      if (!src) return;
      if (navigator.clipboard) navigator.clipboard.writeText(src.textContent).then(function () { btn.textContent = "Copié ✓"; setTimeout(function () { btn.textContent = "Copier"; }, 1500); });
    });
  }

  function init() {
    renderNav();
    renderOverview();
    renderTrack(D.accor, "track-accor");
    renderTrack(D.bfor, "track-bfor");
    renderCharles();
    renderMocks();
    renderPostman();
    renderRecap();
    setupUi();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
