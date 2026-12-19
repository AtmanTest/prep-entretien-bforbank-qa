/* =========================================================================
   Application — rendu, navigation, progression, entraînement
   ========================================================================= */
(function () {
  "use strict";
  var P = window.PREP;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- stockage local ---------- */
  var KEY = "bforprep.v1.";
  function load(k, def) { try { var v = localStorage.getItem(KEY + k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function save(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) {} }

  var state = {
    ask: load("ask", {}),
    check: load("check", {}),
    cards: load("cards", {}),      // id -> "no" | "yes"
    theme: "all",
    query: "",
    cardTheme: load("cardTheme", "all"),
    current: null,
    revealed: false
  };

  function esc(s) { return String(s).replace(/&(?![a-zA-Z#]+;)/g, "&amp;"); }
  function strip(html) { var d = document.createElement("div"); d.innerHTML = html; return (d.textContent || "").toLowerCase(); }

  /* =====================================================================
     NAV
     ===================================================================== */
  var SECTIONS = [
    { id: "deroule", n: "01", label: "Déroulé de l'entretien" },
    { id: "poste", n: "02", label: "Le poste décodé" },
    { id: "pitchs", n: "03", label: "Pitchs à l'oral" },
    { id: "questions", n: "04", label: "Questions / réponses" },
    { id: "poser", n: "05", label: "Tes questions au client" },
    { id: "epargne", n: "06", label: "Épargne & BforBank" },
    { id: "entrainement", n: "07", label: "Entraînement" },
    { id: "checklist", n: "08", label: "Checklist & pièges" }
  ];

  function renderNav() {
    var nav = $("#nav");
    nav.innerHTML = SECTIONS.map(function (s) {
      return '<a href="#' + s.id + '" data-id="' + s.id + '"><span class="n">' + s.n + '</span>' + s.label + '</a>';
    }).join("");
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          $$("#nav a").forEach(function (a) { a.classList.toggle("on", a.dataset.id === e.target.id); });
        }
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    SECTIONS.forEach(function (s) { var el = document.getElementById(s.id); if (el) obs.observe(el); });

    $$("#nav a").forEach(function (a) {
      a.addEventListener("click", function () { closeSide(); });
    });
  }

  function openSide() { $(".side").classList.add("open"); $(".scrim").classList.add("on"); }
  function closeSide() { $(".side").classList.remove("open"); $(".scrim").classList.remove("on"); }

  /* =====================================================================
     HERO + RÈGLES D'OR
     ===================================================================== */
  function renderHero() {
    var m = P.meta;
    $("#hero-title").innerHTML = "Entretien <em>QA Agile</em><br>Front Épargne";
    $("#hero-meta").innerHTML = [
      '<span class="pill is-teal"><b>' + m.company + '</b> · banque en ligne du groupe Crédit Agricole</span>',
      '<span class="pill">' + m.format + '</span>',
      '<span class="pill">Préparé pour <b>' + m.candidate + '</b></span>',
      '<span class="pill is-amber">Taux & plafonds vérifiés le ' + m.updated + '</span>'
    ].join("");
    $("#rules").innerHTML = P.tldr.map(function (r, i) {
      return '<div class="rule"><span class="k">0' + (i + 1) + '</span><b>' + r.t + '</b><span>' + r.d + '</span></div>';
    }).join("");
  }

  /* =====================================================================
     DÉROULÉ
     ===================================================================== */
  function renderSteps() {
    $("#steps").innerHTML = P.steps.map(function (s) {
      var html = '<article class="tl-item">' +
        '<div class="tl-time">' + s.dur + '<small>' + s.when + '</small></div>' +
        '<div class="tl-body">' +
          '<h3><span>' + s.n + '</span>' + s.title + '</h3>' +
          '<p class="tl-goal">' + s.goal + '</p>';
      if (s.say) html += '<div class="speak">' + s.say + '</div>';
      if (s.notes) html += '<div class="minibox"><b>À noter pendant qu\'il parle</b><ul>' + s.notes.map(function (n) { return '<li>' + n + '</li>'; }).join("") + '</ul></div>';
      if (s.askTop) html += '<div class="pblock"><h4>Les questions à poser (tes 6 préférées)</h4><ul>' + s.askTop.map(function (q) { return '<li>' + q + '</li>'; }).join("") + '</ul></div>';
      if (s.blocks) html += '<div class="pblock"><h4>Le plan</h4><ul>' + s.blocks.map(function (q) { return '<li>' + q + '</li>'; }).join("") + '</ul></div>';
      html += '<div class="tl-grid">' +
        '<div class="minibox"><b>Ce qu\'ils évaluent</b><p>' + s.eval + '</p></div>' +
        '<div class="minibox"><b>Conseils de passage</b><ul>' + s.tips.map(function (t) { return '<li>' + t + '</li>'; }).join("") + '</ul></div>' +
      '</div></div></article>';
      return html;
    }).join("");
  }

  /* =====================================================================
     POSTE DÉCODÉ
     ===================================================================== */
  function renderPoste() {
    var f = P.fiche;
    $("#fiche-head").innerHTML = f.header.map(function (h) {
      return '<div class="minibox"><b>' + h.k + '</b><p>' + h.v + '</p></div>';
    }).join("");
    $("#fiche-quotes").innerHTML = f.quotes.map(function (q) { return '<span class="pill">' + q + '</span>'; }).join("");
    $("#fiche-read").innerHTML = f.read.map(function (r) { return '<li>' + r + '</li>'; }).join("");

    var groups = ["Mission", "Transverse", "Profil", "Technique", "Comportemental"];
    var labels = { ok: "Preuve acquise", warn: "À préparer", gap: "Manque assumé" };
    var html = "";
    groups.forEach(function (g) {
      var rows = P.mapping.filter(function (m) { return m.grp === g; });
      if (!rows.length) return;
      html += '<h3 class="sub">' + g + ' <small style="font-family:var(--mono);font-size:.64rem;color:var(--dim);letter-spacing:.08em;text-transform:uppercase;font-weight:400">' + rows.length + ' attendus</small></h3>' +
        '<div class="tbl-wrap"><table><thead><tr><th>Ce que demande la fiche</th><th>Ce qu\'ils vérifient vraiment</th><th>Ta preuve</th><th>Statut</th></tr></thead><tbody>' +
        rows.map(function (m) {
          var q = m.qa ? ' <a href="#' + m.qa + '" data-open="' + m.qa + '">voir la réponse →</a>' : "";
          return '<tr><td class="req"><b>' + m.req + '</b></td><td>' + m.what + '</td><td>' + m.proof + q + '</td>' +
            '<td><span class="status ' + m.level + '" title="' + labels[m.level] + '">' + labels[m.level] + '</span></td></tr>';
        }).join("") +
        '</tbody></table></div>';
    });
    $("#mapping").innerHTML = html;

    $$("#mapping a[data-open]").forEach(function (a) {
      a.addEventListener("click", function () {
        var d = document.getElementById(a.dataset.open);
        if (d) { d.open = true; }
      });
    });
  }

  /* =====================================================================
     PITCHS
     ===================================================================== */
  function renderPitches() {
    var tabs = P.pitches.map(function (p, i) {
      return '<button class="tab" role="tab" data-p="' + p.id + '" aria-selected="' + (i === 0) + '">' + p.tab + '<small>' + p.dur + '</small></button>';
    }).join("");
    $("#pitch-tabs").innerHTML = tabs;
    $("#pitch-panels").innerHTML = P.pitches.map(function (p, i) {
      var html = '<article class="pitch' + (i === 0 ? " on" : "") + '" id="p-' + p.id + '" role="tabpanel">' +
        '<div class="pitch-head"><h3>' + p.title + '</h3><span class="dur">' + p.dur + '</span><span class="when">' + p.when + '</span></div>';
      p.blocks.forEach(function (b) {
        html += '<div class="pblock"><h4>' + b.label + '</h4>';
        if (b.type === "say") html += '<div class="speak say">' + b.text + '</div>';
        else if (b.type === "list") html += '<ul>' + b.items.map(function (it) { return '<li>' + it + '</li>'; }).join("") + '</ul>';
        html += '</div>';
      });
      if (p.relances && p.relances.length) {
        html += '<details class="rel"><summary>Questions de relance probables sur cette mission</summary><ul>' +
          p.relances.map(function (r) { return '<li>' + r + '</li>'; }).join("") + '</ul></details>';
      }
      html += '</article>';
      return html;
    }).join("");

    $$("#pitch-tabs .tab").forEach(function (t) {
      t.addEventListener("click", function () {
        $$("#pitch-tabs .tab").forEach(function (x) { x.setAttribute("aria-selected", "false"); });
        t.setAttribute("aria-selected", "true");
        $$(".pitch").forEach(function (p) { p.classList.toggle("on", p.id === "p-" + t.dataset.p); });
      });
    });
  }

  /* =====================================================================
     Q&A
     ===================================================================== */
  var THEME_LABEL = { mobile: "Tests mobiles", recette: "Recette & méthodologie", anomalies: "Anomalies, API & données", ia: "IA, équipe & métier" };

  function renderQA() {
    $("#qa-themes").innerHTML = P.themes.map(function (t) {
      return '<button class="tab" data-t="' + t.id + '" aria-selected="' + (t.id === "all") + '">' + t.label + '</button>';
    }).join("");
    $$("#qa-themes .tab").forEach(function (b) {
      b.addEventListener("click", function () {
        state.theme = b.dataset.t;
        $$("#qa-themes .tab").forEach(function (x) { x.setAttribute("aria-selected", "false"); });
        b.setAttribute("aria-selected", "true");
        drawQA();
      });
    });
    var si = $("#qa-search");
    si.addEventListener("input", function () { state.query = si.value.trim().toLowerCase(); drawQA(); });
    drawQA();
  }

  function qaHtml(q) {
    var html = '<details class="qa" id="' + q.id + '" data-theme="' + q.theme + '">' +
      '<summary><span class="qid">' + q.id.replace("q-", "").toUpperCase() + '</span><span>' + q.q + '</span></summary>' +
      '<div class="qa-body">' +
        '<div class="short"><b>Réponse en 20 secondes</b>' + q.short + '</div>' +
        '<ul class="points">' + q.points.map(function (p) { return '<li>' + p + '</li>'; }).join("") + '</ul>';
    if (q.example) html += '<div class="ex"><b>Ton exemple vécu</b>' + q.example + '</div>';
    if (q.trap) html += '<div class="trap"><b>Piège à éviter</b>' + q.trap + '</div>';
    html += '</div></details>';
    return html;
  }

  function drawQA() {
    var list = P.qa.filter(function (q) {
      var okT = state.theme === "all" || q.theme === state.theme;
      if (!okT) return false;
      if (!state.query) return true;
      var hay = (q.q + " " + strip(q.short) + " " + q.points.map(strip).join(" ") + " " + (q.example ? strip(q.example) : "") + " " + (q.trap ? strip(q.trap) : "")).toLowerCase();
      return hay.indexOf(state.query) !== -1;
    });
    var wrap = $("#qa-list");
    var count = $("#qa-count");
    if (!list.length) {
      wrap.innerHTML = '<div class="empty">Aucune question ne correspond à « ' + state.query.replace(/[<>&]/g, "") + ' ». Essaie un autre mot — ou efface la recherche.</div>';
      count.textContent = "";
      return;
    }
    var order = state.theme === "all" ? ["mobile", "recette", "anomalies", "ia"] : [state.theme];
    var html = "";
    order.forEach(function (t) {
      var rows = list.filter(function (q) { return q.theme === t; });
      if (!rows.length) return;
      html += '<div class="qa-group-title">' + THEME_LABEL[t] + '<span>' + rows.length + ' question' + (rows.length > 1 ? "s" : "") + '</span></div>' + rows.map(qaHtml).join("");
    });
    wrap.innerHTML = html;
    count.textContent = list.length + " question" + (list.length > 1 ? "s" : "") + " affichée" + (list.length > 1 ? "s" : "") + " sur " + P.qa.length;

    // ouvrir automatiquement si un seul résultat ou ancre directe
    if (list.length === 1) { var d = wrap.querySelector("details"); if (d && state.query) d.open = true; }
    if (location.hash && location.hash.length > 1) {
      var target = document.getElementById(location.hash.slice(1));
      if (target && target.matches("details.qa")) target.open = true;
    }
  }

  /* =====================================================================
     QUESTIONS À POSER
     ===================================================================== */
  function renderAsk() {
    var html = "";
    P.ask.forEach(function (g, gi) {
      html += '<div class="card ask-card"><h3>' + g.group + '</h3>';
      g.items.forEach(function (it, ii) {
        var id = "ask-" + gi + "-" + ii;
        html += '<div class="ask-item"><input type="checkbox" id="' + id + '" data-key="' + id + '"' + (state.ask[id] ? " checked" : "") + '>' +
          '<label for="' + id + '">' + it.q + '<span class="why">' + it.why + '</span></label></div>';
      });
      html += '</div>';
    });
    $("#ask-grid").innerHTML = html;
    $$("#ask-grid input").forEach(function (cb) {
      cb.addEventListener("change", function () {
        state.ask[cb.dataset.key] = cb.checked;
        save("ask", state.ask);
        updateProgress();
      });
    });
  }

  /* =====================================================================
     ÉPARGNE
     ===================================================================== */
  function renderEpargne() {
    $("#bfor-facts").innerHTML = P.epargne.bforbank.map(function (b) { return '<li>' + b + '</li>'; }).join("");
    $("#products").innerHTML = P.epargne.products.map(function (p) {
      return '<article class="prod' + (p.bfor ? " is-bfor" : "") + '">' +
        (p.bfor ? '<span class="flag">BforBank</span>' : '') +
        '<span class="kicker">' + p.kicker + '</span>' +
        '<h4>' + p.name + '</h4>' +
        '<div class="rate">' + p.rate + '<small>' + p.rateNote + '</small></div>' +
        '<dl><dt>Plafond</dt><dd>' + p.plafond + '</dd><dt>Fiscalité</dt><dd>' + p.fiscalite + '</dd><dt>À savoir</dt><dd>' + p.note + '</dd></dl>' +
        '</article>';
    }).join("");
    $("#regles-test").innerHTML = P.epargne.regles.map(function (r) {
      return '<div class="rt"><span class="chk">' + r.chk + '</span><b>' + r.t + '</b><span>' + r.d + '</span></div>';
    }).join("");
    $("#glossaire").innerHTML = P.epargne.glossaire.map(function (g) {
      return '<div><dt>' + g.k + '</dt><dd>' + g.v + '</dd></div>';
    }).join("");
  }

  /* =====================================================================
     CHECKLIST
     ===================================================================== */
  function checkHtml(items, prefix) {
    return items.map(function (t, i) {
      var id = prefix + "-" + i;
      return '<div class="check"><input type="checkbox" id="' + id + '" data-key="' + id + '"' + (state.check[id] ? " checked" : "") + '>' +
        '<label for="' + id + '">' + t + '</label></div>';
    }).join("");
  }
  function renderChecklist() {
    $("#chk-j1").innerHTML = checkHtml(P.checklist.j1, "j1");
    $("#chk-jour").innerHTML = checkHtml(P.checklist.jourJ, "jour");
    $("#pieges").innerHTML = P.checklist.pieges.map(function (p) { return '<li><b>' + p.t + '</b> ' + p.d + '</li>'; }).join("");
    $("#memo").innerHTML = P.checklist.memo.map(function (m) {
      return '<div class="rt"><b>' + m.k + '</b><span>' + m.v + '</span></div>';
    }).join("");
    $$("#checklist input[type=checkbox]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        state.check[cb.dataset.key] = cb.checked;
        save("check", state.check);
        updateProgress();
      });
    });
  }

  /* =====================================================================
     ENTRAÎNEMENT (flashcards)
     ===================================================================== */
  function cardsPool() {
    return P.qa.filter(function (q) { return state.cardTheme === "all" || q.theme === state.cardTheme; });
  }
  function renderTrainerControls() {
    var sel = $("#card-theme");
    sel.innerHTML = P.themes.filter(function (t) { return t.id !== "all"; }).map(function (t) {
      return '<option value="' + t.id + '"' + (t.id === state.cardTheme ? " selected" : "") + '>' + t.label + '</option>';
    }).join("") + '<option value="all"' + (state.cardTheme === "all" ? " selected" : "") + '>Toutes les questions</option>';
    sel.addEventListener("change", function () {
      state.cardTheme = sel.value; save("cardTheme", state.cardTheme); state.current = null; nextCard();
    });
  }
  function pickNext() {
    var pool = cardsPool();
    var todo = pool.filter(function (q) { return !state.cards[q.id]; });
    var list = todo.length ? todo : pool;
    if (!list.length) return null;
    if (list.length > 1 && state.current) list = list.filter(function (q) { return q.id !== state.current.id; });
    return list[Math.floor(Math.random() * list.length)];
  }
  function nextCard() {
    state.current = pickNext();
    state.revealed = false;
    drawCard();
  }
  function drawCard() {
    var q = state.current;
    var box = $("#flash");
    if (!q) {
      box.innerHTML = '<div class="trainer-done"><h3 style="font-size:1.3rem;margin-bottom:.4rem">Aucune question dans cette sélection</h3><p style="color:var(--muted);font-size:.9rem;margin:0">Change de thème pour t\'entraîner.</p></div>';
      return;
    }
    var pool = cardsPool();
    var known = pool.filter(function (x) { return state.cards[x.id] === "yes"; }).length;
    var review = pool.filter(function (x) { return state.cards[x.id] === "no"; }).length;
    $("#t-progress").innerHTML = 'Maîtrisées : <b>' + known + '</b> / ' + pool.length + (review ? ' · à revoir : <b style="color:#f0b25a">' + review + '</b>' : '');
    box.className = "flash" + (state.revealed ? " revealed" : "");
    box.innerHTML = '<span class="ftheme">' + THEME_LABEL[q.theme] + '</span>' +
      '<div class="fq">' + q.q + '</div>' +
      '<div class="fa"><div class="short"><b>Réponse en 20 secondes</b>' + q.short + '</div>' +
      '<ul>' + q.points.slice(0, 3).map(function (p) { return '<li>' + p + '</li>'; }).join("") + '</ul>' +
      (q.trap ? '<div class="trap" style="margin-top:.7rem"><b>Piège</b>' + q.trap + '</div>' : '') +
      '</div>';
  }
  function setupTrainer() {
    renderTrainerControls();
    $("#t-reveal").addEventListener("click", function () { state.revealed = true; drawCard(); });
    $("#t-no").addEventListener("click", function () { if (state.current) { state.cards[state.current.id] = "no"; save("cards", state.cards); updateProgress(); nextCard(); } });
    $("#t-yes").addEventListener("click", function () { if (state.current) { state.cards[state.current.id] = "yes"; save("cards", state.cards); updateProgress(); nextCard(); } });
    $("#t-next").addEventListener("click", function () { nextCard(); });
    nextCard();
    document.addEventListener("keydown", function (e) {
      var tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      var sec = $("#entrainement");
      var r = sec.getBoundingClientRect();
      if (r.bottom < 120 || r.top > window.innerHeight - 120) return;
      if (e.code === "Space") { e.preventDefault(); state.revealed = true; drawCard(); }
      else if (e.key === "ArrowRight") { nextCard(); }
      else if (e.key === "1") { if (state.current) { state.cards[state.current.id] = "no"; save("cards", state.cards); updateProgress(); nextCard(); } }
      else if (e.key === "2") { if (state.current) { state.cards[state.current.id] = "yes"; save("cards", state.cards); updateProgress(); nextCard(); } }
    });
    // Si l'état "revealed" change via clic sur la carte
    $("#flash").addEventListener("click", function () { if (!state.revealed) { state.revealed = true; drawCard(); } });
  }

  /* =====================================================================
     PROGRESSION
     ===================================================================== */
  function updateProgress() {
    var askTotal = P.ask.reduce(function (n, g) { return n + g.items.length; }, 0);
    var askDone = Object.keys(state.ask).filter(function (k) { return state.ask[k]; }).length;
    var chkTotal = P.checklist.j1.length + P.checklist.jourJ.length;
    var chkDone = Object.keys(state.check).filter(function (k) { return state.check[k]; }).length;
    var cardTotal = P.qa.length;
    var cardDone = Object.keys(state.cards).filter(function (k) { return state.cards[k] === "yes"; }).length;
    var total = askTotal + chkTotal + cardTotal;
    var done = askDone + chkDone + cardDone;
    var pct = Math.round((done / total) * 100);
    document.documentElement.style.setProperty("--p", pct);
    $("#prog-pct").textContent = pct + " %";
    $("#prog-detail").innerHTML = "questions à poser " + askDone + "/" + askTotal + " · checklist " + chkDone + "/" + chkTotal + " · cartes maîtrisées " + cardDone + "/" + cardTotal;
  }

  function resetAll() {
    if (!confirm("Effacer toute la progression (questions cochées, checklist, cartes maîtrisées) ?")) return;
    state.ask = {}; state.check = {}; state.cards = {};
    ["ask", "check", "cards"].forEach(function (k) { try { localStorage.removeItem(KEY + k); } catch (e) {} });
    $$("input[type=checkbox]").forEach(function (c) { c.checked = false; });
    updateProgress(); nextCard();
  }

  /* =====================================================================
     INIT
     ===================================================================== */
  function init() {
    renderNav();
    renderHero();
    renderSteps();
    renderPoste();
    renderPitches();
    renderQA();
    renderAsk();
    renderEpargne();
    renderChecklist();
    setupTrainer();
    updateProgress();

    $(".topbar .toggle").addEventListener("click", openSide);
    $(".scrim").addEventListener("click", closeSide);
    $$(".js-print").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });
    $$('a[href="#entrainement"], a[href="#checklist"]').forEach(function (a) {
      a.addEventListener("click", function () {
        setTimeout(function () { var t = document.getElementById(a.getAttribute("href").slice(1)); if (t) t.scrollIntoView({ behavior: "smooth" }); }, 30);
      });
    });
    $("#reset").addEventListener("click", resetAll);
    // Impression : ouvrir toutes les réponses avant, refermer après
    window.addEventListener("beforeprint", function () {
      $$("details").forEach(function (d) { if (!d.open) { d.dataset.wasClosed = "1"; d.open = true; } });
    });
    window.addEventListener("afterprint", function () {
      $$("details[data-was-closed]").forEach(function (d) { d.open = false; delete d.dataset.wasClosed; });
    });
    // ouvrir une question ciblée par ancre (ex : #q-squash)
    if (location.hash && /^#q-/.test(location.hash)) {
      var d = document.getElementById(location.hash.slice(1));
      if (d) { d.open = true; setTimeout(function () { d.scrollIntoView({ behavior: "smooth", block: "start" }); }, 200); }
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
