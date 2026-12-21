/* =========================================================================
   Application v2 — rendu, navigation, progression, flashcards Leitner,
   examen blanc chronométré, éditeur des « à personnaliser », faits vérifiés,
   thème clair/sombre. Tout le stockage est local (localStorage) ; rien n'est
   envoyé sur le réseau.
   ========================================================================= */
(function () {
  "use strict";
  var P = window.PREP;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- stockage local (v2, reprise des données v1) ---------- */
  var KEY = "bforprep.v2.";
  var KEY1 = "bforprep.v1.";
  function load(k, def) {
    try {
      var v = localStorage.getItem(KEY + k);
      if (v !== null) return JSON.parse(v);
      var old = localStorage.getItem(KEY1 + k);
      if (old !== null) { var p = JSON.parse(old); save(k, p); return p; }
      return def;
    } catch (e) { return def; }
  }
  function save(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) {} }
  function todayStr(d) { var t = d ? new Date(d) : new Date(); return t.toISOString().slice(0, 10); }
  function addDays(n) { var t = new Date(); t.setDate(t.getDate() + n); return t.toISOString().slice(0, 10); }

  /* Leitner : boîte 1..5, intervalle en jours avant le prochain retour */
  var INTERVALS = { 1: 0, 2: 1, 3: 3, 4: 7, 5: 21 };
  function migrateCards(raw) {
    var out = {};
    Object.keys(raw || {}).forEach(function (id) {
      var v = raw[id];
      if (typeof v === "string") out[id] = { b: v === "yes" ? 4 : 1, due: v === "yes" ? addDays(7) : todayStr() };
      else if (v && v.b) out[id] = v;
    });
    return out;
  }

  var state = {
    ask: load("ask", {}),
    check: load("check", {}),
    cards: migrateCards(load("cards", {})),
    todos: load("todos", {}),
    exams: load("exams", []),
    theme: "all",
    query: "",
    cardTheme: load("cardTheme", "all"),
    current: null,
    revealed: false
  };

  function strip(html) { var d = document.createElement("div"); d.innerHTML = html; return (d.textContent || "").toLowerCase(); }
  function escAttr(s) { return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  /* =====================================================================
     NAV
     ===================================================================== */
  var SECTIONS = [
    { href: "parcoeur.html", n: "★", label: "Par cœur — à réciter", cls: "nav-star" },
    { id: "etape-1", n: "1", label: "Tour de table", sub: "20 s" },
    { id: "etape-2", n: "2", label: "Le client présente le projet" },
    { id: "etape-3", n: "3", label: "Tes questions sur le projet" },
    { id: "etape-4", n: "4", label: "Ta présentation" },
    { id: "etape-4a", n: "a", label: "Introduction · 1 min", lvl: 2 },
    { id: "etape-4b", n: "b", label: "Focus missions · 5 min", lvl: 2 },
    { id: "etape-5", n: "5", label: "Questions / réponses" },
    { id: "etape-6", n: "6", label: "Conclusion" },
    { id: "garder", n: "✓", label: "À garder en tête" },
    { id: "annexe-a", n: "A", label: "La fiche de poste décodée", grp: "Annexes" },
    { id: "annexe-b", n: "B", label: "Épargne & BforBank" },
    { id: "annexe-c", n: "C", label: "Compléter ton dossier" },
    { id: "annexe-d", n: "D", label: "Entraînement & examen" },
    { id: "annexe-e", n: "E", label: "Checklist, pièges & mémo" }
  ];

  function renderNav() {
    $("#nav").innerHTML = SECTIONS.map(function (s) {
      var grp = s.grp ? '<div class="nav-grp">' + s.grp + '</div>' : "";
      if (s.href) return grp + '<a class="' + (s.cls || "") + '" href="' + s.href + '"><span class="n">' + s.n + '</span>' + s.label + '</a>';
      return grp + '<a href="#' + s.id + '" data-id="' + s.id + '"' + (s.lvl ? ' class="lvl' + s.lvl + '"' : "") + '><span class="n">' + s.n + '</span>' + s.label + (s.sub ? '<span class="sub">' + s.sub + '</span>' : "") + '</a>';
    }).join("");
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          $$("#nav a[data-id]").forEach(function (a) { a.classList.toggle("on", a.dataset.id === e.target.id); });
        }
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    SECTIONS.forEach(function (s) { if (s.id) { var el = document.getElementById(s.id); if (el) obs.observe(el); } });
    $$("#nav a").forEach(function (a) { a.addEventListener("click", closeSide); });
  }
  function openSide() { $(".side").classList.add("open"); $(".scrim").classList.add("on"); }
  function closeSide() { $(".side").classList.remove("open"); $(".scrim").classList.remove("on"); }

  /* =====================================================================
     HERO
     ===================================================================== */
  function renderHero() {
    var m = P.meta;
    $("#hero-meta").innerHTML = [
      '<span class="pill is-teal"><b>' + m.company + '</b> · banque en ligne du groupe Crédit Agricole</span>',
      '<span class="pill">' + m.format + '</span>',
      '<span class="pill">Préparé pour <b>' + m.candidate + '</b></span>',
      '<span class="pill is-amber">Taux, plafonds & faits vérifiés le ' + m.updated + '</span>'
    ].join("");
    $("#rules").innerHTML = P.tldr.map(function (r, i) {
      return '<div class="rule"><span class="k">0' + (i + 1) + '</span><b>' + r.t + '</b><span>' + r.d + '</span></div>';
    }).join("");
  }

  /* =====================================================================
     DÉROULÉ 1 → 6 — l'ossature de la page, comme la fiche de préparation
     ===================================================================== */
  function pitchById(id) { return P.pitches.filter(function (p) { return p.id === id; })[0]; }
  function pitchBlockHtml(b) {
    var h = '<div class="pblock"><h4>' + b.label + '</h4>';
    if (b.type === "say") h += '<div class="speak">' + b.text + '</div>';
    else if (b.type === "list") h += '<ul>' + b.items.map(function (it) { return '<li>' + it + '</li>'; }).join("") + '</ul>';
    return h + '</div>';
  }
  function relancesHtml(p) {
    if (!p.relances || !p.relances.length) return "";
    return '<details class="rel"><summary>Questions de relance probables sur cette mission</summary><ul>' +
      p.relances.map(function (r) { return '<li>' + r + '</li>'; }).join("") + '</ul></details>';
  }
  function stepShell(s, inner) {
    var n = parseInt(s.n, 10);
    return '<article class="step" id="etape-' + n + '">' +
      '<div class="step-rail"><div class="step-num">' + n + '</div><div class="step-line"></div></div>' +
      '<div class="step-body">' +
        '<div class="step-head"><h3>' + s.title + '</h3><span class="step-dur">' + s.dur + '</span>' +
          (s.when ? '<span class="step-when">' + s.when + '</span>' : "") + '</div>' +
        (s.audio ? '<audio class="step-audio" controls preload="none" src="' + s.audio + '" aria-label="Écouter l\'étape ' + n + '"></audio>' : "") +
        '<p class="step-goal">' + s.goal + '</p>' +
        inner +
        '<div class="step-foot">' +
          (s.eval ? '<div class="minibox"><b>Ce qu\'ils évaluent</b><p>' + s.eval + '</p></div>' : "") +
          (s.tips ? '<div class="minibox"><b>Conseils de passage</b><ul>' + s.tips.map(function (t) { return '<li>' + t + '</li>'; }).join("") + '</ul></div>' : "") +
        '</div>' +
      '</div></article>';
  }
  function missionHtml(id, num) {
    var p = pitchById(id);
    if (!p) return "";
    return '<article class="mission" id="mission-' + p.id + '">' +
      '<div class="mission-head"><span class="mission-n">' + num + '</span>' +
        '<h4>' + p.title + '</h4><span class="step-dur">' + p.dur + '</span></div>' +
      '<p class="note" style="margin-top:.2rem">' + p.when + '</p>' +
      '<audio class="step-audio" controls preload="none" src="assets/audio/pitch-' + p.id + '.mp3" aria-label="Écouter : ' + p.title + '"></audio>' +
      p.blocks.map(pitchBlockHtml).join("") +
      relancesHtml(p) +
      '</article>';
  }

  function renderDeroule() {
    var S = {};
    P.steps.forEach(function (s) { S[parseInt(s.n, 10)] = s; });
    var html = "";

    /* 1 — Tour de table */
    html += stepShell(S[1], pitchById("tour").blocks.map(pitchBlockHtml).join(""));

    /* 2 — Le client présente le projet */
    html += stepShell(S[2], '<div class="minibox"><b>À noter pendant qu\'il parle</b><ul>' +
      S[2].notes.map(function (n) { return '<li>' + n + '</li>'; }).join("") + '</ul></div>');

    /* 3 — Tes questions sur le projet */
    var q3 = '<div class="card"><h4 class="mini">Les six questions à poser — dans cet ordre</h4><ol class="step-ask">' +
      S[3].askTop.map(function (q) { return '<li>' + q + '</li>'; }).join("") + '</ol></div>' +
      '<div id="ask-extra"></div>';
    html += stepShell(S[3], q3);

    /* 4 — Ta présentation : le plan, 4.a, 4.b */
    var intro = pitchById("intro");
    var inner4 =
      '<div class="plan-box"><b>Le plan de ta présentation</b><ol class="plan-list">' +
        S[4].blocks.map(function (b) { return '<li>' + b + '</li>'; }).join("") + '</ol></div>' +
      '<article class="substep" id="etape-4a">' +
        '<div class="substep-head"><span class="substep-tag">4.a</span><h4>Introduction — 1 minute</h4><span class="step-dur">60 s</span></div>' +
        '<audio class="step-audio" controls preload="none" src="assets/audio/pitch-intro.mp3" aria-label="Écouter : l\'introduction d\'une minute"></audio>' +
        intro.blocks.map(pitchBlockHtml).join("") +
      '</article>' +
      '<article class="substep" id="etape-4b">' +
        '<div class="substep-head"><span class="substep-tag">4.b</span><h4>Focus sur les missions — environ 5 minutes chacune</h4></div>' +
        '<p class="note">Commence par <b>Accor</b>, puis <b>BRED</b>, puis <b>Oodrive</b> si le temps le permet. Pour chaque mission, les blocs sont numérotés dans l\'ordre de la fiche. Et après chaque mission : « Est-ce que vous avez des questions avant que je passe à la suivante ? »</p>' +
        missionHtml("accor", 1) + missionHtml("bred", 2) + missionHtml("oodrive", 3) + missionHtml("autres", 4) +
      '</article>';
    html += stepShell(S[4], inner4);

    /* 5 — Questions / réponses */
    var q5 = '<p class="note">Les quatre premiers thèmes sont les <b>questions déjà posées chez BforBank</b> (fiche de préparation) ; les deux derniers sont des questions probables en plus. Chaque réponse s\'écoute.</p>' +
      '<div class="qa-tools"><label class="search">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
      '<input id="qa-search" type="search" placeholder="Rechercher : Squash, plafond, Kafka, Gherkin, IA, quinzaine…" autocomplete="off"></label></div>' +
      '<div class="tabs" id="qa-themes"></div><div class="count-line" id="qa-count"></div><div id="qa-list"></div>';
    html += stepShell(S[5], q5);

    /* 6 — Conclusion */
    var fin = pitchById("conclusion");
    var q6 = fin.blocks.map(pitchBlockHtml).join("") +
      '<div class="ask-audio" style="margin-top:.8rem"><div><span class="lab">Écouter</span>' +
      '<audio controls preload="none" src="assets/audio/ask-fin.mp3"></audio><span>Les 2 questions de fin</span></div></div>';
    html += stepShell(S[6], q6);

    $("#steps-mount").innerHTML = html;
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
            '<td><span class="status ' + m.level + '">' + labels[m.level] + '</span></td></tr>';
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
     Q&R
     ===================================================================== */
  var THEME_LABEL = {
    mobile: "Tests mobiles", recette: "Recette et méthodologie", anomalies: "Anomalies, API et données",
    ia: "IA, équipe et métier", situations: "Mises en situation — questions probables", carriere: "Motivation et posture — questions probables"
  };
  var THEME_ORDER = ["mobile", "recette", "anomalies", "situations", "ia", "carriere"];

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
        '<audio class="qa-audio" controls preload="none" src="assets/audio/qa-' + q.id.replace(/^q-/, "") + '.mp3" aria-label="Écouter la réponse"></audio>' +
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
    var wrap = $("#qa-list"), count = $("#qa-count");
    if (!list.length) {
      wrap.innerHTML = '<div class="empty">Aucune question ne correspond à « ' + escAttr(state.query) + ' ». Essaie un autre mot — ou efface la recherche.</div>';
      count.textContent = "";
      return;
    }
    var order = state.theme === "all" ? THEME_ORDER : [state.theme];
    var html = "";
    order.forEach(function (t) {
      var rows = list.filter(function (q) { return q.theme === t; });
      if (!rows.length) return;
      html += '<div class="qa-group-title">' + (THEME_LABEL[t] || t) + '<span>' + rows.length + ' question' + (rows.length > 1 ? "s" : "") + '</span></div>' + rows.map(qaHtml).join("");
    });
    wrap.innerHTML = html;
    count.textContent = list.length + " question" + (list.length > 1 ? "s" : "") + " affichée" + (list.length > 1 ? "s" : "") + " sur " + P.qa.length;
    if (list.length === 1 && state.query) { var d = wrap.querySelector("details"); if (d) d.open = true; }
    if (location.hash && /^#q-/.test(location.hash)) {
      var target = document.getElementById(location.hash.slice(1));
      if (target && target.matches("details.qa")) target.open = true;
    }
  }

  /* =====================================================================
     QUESTIONS À POSER
     ===================================================================== */
  function renderAsk() {
    var host = $("#ask-extra");
    if (!host) return;
    var html = "";
    P.ask.forEach(function (g, gi) {
      html += '<div class="card ask-card"><h3>' + g.group + '</h3>' +
        '<audio class="qa-audio qa-audio-sm" controls preload="none" src="assets/audio/ask-g' + (gi + 1) + '.mp3" aria-label="Écouter : ' + g.group + '"></audio>';
      g.items.forEach(function (it, ii) {
        var id = "ask-" + gi + "-" + ii;
        html += '<div class="ask-item"><input type="checkbox" id="' + id + '" data-key="' + id + '"' + (state.ask[id] ? " checked" : "") + '>' +
          '<label for="' + id + '">' + it.q + '<span class="why">' + it.why + '</span></label></div>';
      });
      html += '</div>';
    });
    host.innerHTML = '<h4 class="sub" style="margin-top:1.7rem">Pour aller plus loin : toutes tes questions au client</h4>' +
      '<p class="note">Seize questions classées par famille, avec ce que la réponse t\'apprend. Coche celles que tu retiens : vise <b>cinq questions</b>, dont deux pour la conclusion.</p>' +
      '<div class="ask-grid">' + html + '</div>';
    $$("#ask-extra input[type=checkbox]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        state.ask[cb.dataset.key] = cb.checked; save("ask", state.ask); updateProgress();
      });
    });
  }

  /* =====================================================================
     ÉPARGNE + FAITS VÉRIFIÉS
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
    if (window.PARCOEUR && PARCOEUR.chiffres && $("#chiffres-tbody")) {
      $("#chiffres-tbody").innerHTML = PARCOEUR.chiffres.map(function (c) {
        return '<tr><td>' + c[0] + '</td><td class="req"><b>' + c[1] + '</b></td><td>' + c[2] + '</td></tr>';
      }).join("");
    }
    if (P.facts && P.facts.length) {
      $("#facts").innerHTML = P.facts.map(function (f) {
        var badge = f.st === "rev" ? '<span class="status warn">À revérifier</span>' : '<span class="status ok">Stable</span>';
        return '<tr><td class="req"><b>' + f.fait + '</b></td><td>' + f.valeur + '</td><td>' + f.source + '</td><td>' + f.date + '</td><td>' + badge + '</td></tr>';
      }).join("");
    }
  }

  /* =====================================================================
     À COMPLÉTER — éditeur des placeholders ✎
     ===================================================================== */
  var todoEls = [];
  var todoOriginals = [];

  function bindTodos() {
    todoEls = $$(".todo:not(.static)");
    todoOriginals = todoEls.map(function (el) { return el.innerHTML; });
    todoEls.forEach(function (el, i) {
      el.dataset.todo = i;
      applyTodo(i);
    });
    buildTodoEditor();
    $("#todos-export").addEventListener("click", exportTodos);
  }

  function applyTodo(i) {
    var els = $$('[data-todo="' + i + '"]');
    var val = (state.todos[i] || "").trim();
    els.forEach(function (el) {
      if (val) { el.innerHTML = val.replace(/</g, "&lt;"); el.classList.add("done"); }
      else { el.innerHTML = todoOriginals[i]; el.classList.remove("done"); }
    });
  }

  function buildTodoEditor() {
    var list = $("#todos-list");
    if (!list || !todoEls.length) return;
    list.innerHTML = todoEls.map(function (el, i) {
      var label = (P.todoLabels && P.todoLabels[i]) || "";
      var orig = strip(todoOriginals[i]).replace(/^\s*✎\s*/, "");
      var val = state.todos[i] || "";
      return '<div class="todo-card">' +
        '<label for="td-' + i + '"><span class="todo-n">' + (i + 1 < 10 ? "0" : "") + (i + 1) + '</span>' + (label || "À compléter") + '</label>' +
        '<p class="todo-orig">Mention d\'origine : « ' + orig + ' »</p>' +
        '<textarea id="td-' + i + '" data-i="' + i + '" rows="2" placeholder="À toi d\'écrire — ce que tu écris reste dans ce navigateur.">' + escAttr(val) + '</textarea>' +
        '</div>';
    }).join("");
    $$("#todos-list textarea").forEach(function (ta) {
      ta.addEventListener("input", function () {
        var i = ta.dataset.i;
        if (ta.value.trim()) state.todos[i] = ta.value; else delete state.todos[i];
        save("todos", state.todos);
        applyTodo(i);
        updateTodoProgress();
        updateProgress();
      });
    });
    updateTodoProgress();
  }

  function updateTodoProgress() {
    var done = todoEls.filter(function (_, i) { return (state.todos[i] || "").trim(); }).length;
    var el = $("#todos-progress");
    if (el) el.innerHTML = "Infos complétées : <b>" + done + "</b> / " + todoEls.length;
  }

  function exportTodos() {
    var out = {};
    todoEls.forEach(function (el, i) {
      out[i] = {
        libelle: (P.todoLabels && P.todoLabels[i]) || "",
        reponse: state.todos[i] || ""
      };
    });
    var blob = new Blob([JSON.stringify(out, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "mes-infos-bforbank.json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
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
        state.check[cb.dataset.key] = cb.checked; save("check", state.check); updateProgress();
      });
    });
  }

  /* =====================================================================
     ENTRAÎNEMENT — flashcards en répétition espacée (Leitner)
     ===================================================================== */
  function cardsPool() { return P.qa.filter(function (q) { return state.cardTheme === "all" || q.theme === state.cardTheme; }); }

  function nextCard() {
    var pool = cardsPool();
    var t = todayStr();
    var due = pool.filter(function (q) { var c = state.cards[q.id]; return c && c.due <= t; });
    var unseen = pool.filter(function (q) { return !state.cards[q.id]; });
    var list = due.length ? due : (unseen.length ? unseen : pool);
    if (list.length > 1 && state.current) list = list.filter(function (q) { return q.id !== state.current.id; });
    state.current = list.length ? list[Math.floor(Math.random() * list.length)] : null;
    state.revealed = false;
    drawCard();
  }

  function drawCard() {
    var q = state.current, box = $("#flash");
    if (!q) {
      box.innerHTML = '<div class="trainer-done"><h3 style="font-size:1.3rem;margin-bottom:.4rem">Aucune question dans cette sélection</h3><p style="color:var(--muted);font-size:.9rem;margin:0">Change de thème pour t\'entraîner.</p></div>';
      return;
    }
    var pool = cardsPool();
    var known = pool.filter(function (x) { return state.cards[x.id] && state.cards[x.id].b >= 4; }).length;
    var dueN = pool.filter(function (x) { var c = state.cards[x.id]; return c && c.due <= todayStr(); }).length;
    var nw = pool.filter(function (x) { return !state.cards[x.id]; }).length;
    $("#t-progress").innerHTML = 'Maîtrisées : <b>' + known + '</b> / ' + pool.length + ' · à revoir aujourd\'hui : <b>' + dueN + '</b> · jamais vues : <b>' + nw + '</b>';
    var boxNo = state.cards[q.id] ? state.cards[q.id].b : 0;
    box.className = "flash" + (state.revealed ? " revealed" : "");
    box.innerHTML = '<div class="flash-head"><span class="ftheme">' + (THEME_LABEL[q.theme] || q.theme) + '</span>' +
      '<span class="box-badge" title="Boîte de Leitner : plus le numéro est élevé, plus la carte revient tard">boîte ' + (boxNo || "–") + '/5</span></div>' +
      '<div class="fq">' + q.q + '</div>' +
      '<div class="fa"><div class="short"><b>Réponse en 20 secondes</b>' + q.short + '</div>' +
      '<ul>' + q.points.slice(0, 3).map(function (p) { return '<li>' + p + '</li>'; }).join("") + '</ul>' +
      (q.trap ? '<div class="trap" style="margin-top:.7rem"><b>Piège</b>' + q.trap + '</div>' : '') +
      '</div>';
  }

  function rateCard(ok) {
    var q = state.current;
    if (!q) return;
    var cur = state.cards[q.id] || { b: 0 };
    var b = ok ? Math.min(5, (cur.b || 1) + 1) : Math.max(1, (cur.b || 2) - 1);
    state.cards[q.id] = { b: b, due: addDays(INTERVALS[b] || 0), last: todayStr() };
    save("cards", state.cards);
    updateProgress();
    nextCard();
  }

  function setupTrainer() {
    var sel = $("#card-theme");
    sel.innerHTML = P.themes.filter(function (t) { return t.id !== "all"; }).map(function (t) {
      return '<option value="' + t.id + '"' + (t.id === state.cardTheme ? " selected" : "") + '>' + t.label + '</option>';
    }).join("") + '<option value="all"' + (state.cardTheme === "all" ? " selected" : "") + '>Toutes les questions</option>';
    sel.addEventListener("change", function () { state.cardTheme = sel.value; save("cardTheme", sel.value); state.current = null; nextCard(); });

    $("#t-reveal").addEventListener("click", function () { state.revealed = true; drawCard(); });
    $("#t-no").addEventListener("click", function () { rateCard(false); });
    $("#t-yes").addEventListener("click", function () { rateCard(true); });
    $("#t-next").addEventListener("click", nextCard);
    $("#flash").addEventListener("click", function () { if (!state.revealed) { state.revealed = true; drawCard(); } });
    nextCard();

    document.addEventListener("keydown", function (e) {
      var tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      var r = $("#entrainement").getBoundingClientRect();
      if (r.bottom < 120 || r.top > window.innerHeight - 120) return;
      if (e.code === "Space") { e.preventDefault(); state.revealed = true; drawCard(); }
      else if (e.key === "ArrowRight") nextCard();
      else if (e.key === "1") rateCard(false);
      else if (e.key === "2") rateCard(true);
    });
  }

  /* =====================================================================
     EXAMEN BLANC CHRONOMÉTRÉ (+ enregistrement vocal local)
     ===================================================================== */
  var exam = { q: null, dur: 20, theme: "all", running: false, revealed: false, deadline: 0, timer: null };

  function renderExamAnswer() {
    var q = exam.q, box = $("#exam-reveal-box");
    if (!q) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = '<div class="short"><b>Réponse en 20 secondes</b>' + q.short + '</div>' +
      '<ul>' + q.points.slice(0, 5).map(function (p) { return '<li>' + p + '</li>'; }).join("") + '</ul>' +
      (q.example ? '<div class="ex"><b>Ton exemple vécu</b>' + q.example + '</div>' : '') +
      (q.trap ? '<div class="trap"><b>Piège à éviter</b>' + q.trap + '</div>' : '');
  }

  function examDisplay(sec) {
    var s = Math.max(0, Math.ceil(sec));
    $("#exam-timer").textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
    $("#exam-timer").classList.toggle("over", s <= 0);
  }

  function stopExamTimer() {
    if (exam.timer) { clearInterval(exam.timer); exam.timer = null; }
    exam.running = false;
    $("#exam-start").textContent = "▶ Démarrer";
  }

  function startExamTimer() {
    stopExamTimer();
    exam.running = true;
    exam.deadline = Date.now() + exam.dur * 1000;
    $("#exam-start").textContent = "■ Arrêter";
    examDisplay(exam.dur);
    exam.timer = setInterval(function () {
      var left = (exam.deadline - Date.now()) / 1000;
      examDisplay(left);
      if (left <= 0) {
        stopExamTimer();
        examDisplay(0);
        if (!exam.revealed) revealExam();
      }
    }, 200);
  }

  function revealExam() {
    if (!exam.q) return;
    exam.revealed = true;
    renderExamAnswer();
  }

  function pickExamQuestion() {
    var pool = P.qa.filter(function (q) { return exam.theme === "all" || q.theme === exam.theme; });
    if (!pool.length) return null;
    if (pool.length > 1 && exam.q) pool = pool.filter(function (q) { return q.id !== exam.q.id; });
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function drawExamQuestion() {
    exam.q = pickExamQuestion();
    exam.revealed = false;
    $("#exam-reveal-box").hidden = true;
    $("#exam-q").textContent = exam.q ? exam.q.q : "Aucune question dans ce thème.";
    examDisplay(exam.dur);
    examStats();
  }

  function recordExam(ok) {
    if (!exam.q) return;
    state.exams.push({ d: todayStr(), id: exam.q.id, ok: !!ok });
    if (state.exams.length > 200) state.exams = state.exams.slice(-200);
    save("exams", state.exams);
    examStats();
    drawExamQuestion();
  }

  function examStats() {
    var t = todayStr();
    var todays = state.exams.filter(function (e) { return e.d === t; });
    var ok = todays.filter(function (e) { return e.ok; }).length;
    var el = $("#exam-stats");
    if (el) el.innerHTML = 'Aujourd\'hui : <b>' + todays.length + '</b> question' + (todays.length > 1 ? "s" : "") + ' passée' + (todays.length > 1 ? "s" : "") +
      (todays.length ? ' · <b>' + ok + '</b> ça passe · <b>' + (todays.length - ok) + '</b> à revoir' : '') +
      (todays.length ? ' · <span style="opacity:.75">dernier score : ' + Math.round(100 * ok / todays.length) + ' %</span>' : '');
  }

  function setupExam() {
    var sel = $("#exam-theme");
    sel.innerHTML = '<option value="all">Toutes les questions</option>' + P.themes.filter(function (t) { return t.id !== "all"; }).map(function (t) {
      return '<option value="' + t.id + '">' + t.label + '</option>';
    }).join("");
    sel.addEventListener("change", function () { exam.theme = sel.value; stopExamTimer(); drawExamQuestion(); });
    $$("#exam .seg-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        $$("#exam .seg-btn").forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
        exam.dur = parseInt(b.dataset.sec, 10) || 20;
        stopExamTimer();
        examDisplay(exam.dur);
      });
    });
    $("#exam-start").addEventListener("click", function () {
      if (exam.running) { stopExamTimer(); return; }
      if (!exam.q) drawExamQuestion();
      startExamTimer();
    });
    $("#exam-reveal").addEventListener("click", function () { stopExamTimer(); revealExam(); });
    $("#exam-next").addEventListener("click", function () { stopExamTimer(); drawExamQuestion(); });
    $("#exam-ok").addEventListener("click", function () { stopExamTimer(); recordExam(true); });
    $("#exam-no").addEventListener("click", function () { stopExamTimer(); recordExam(false); });

    /* enregistrement vocal local (MediaRecorder) */
    var rec = { mr: null, chunks: [], url: null, stream: null };
    var btn = $("#rec-btn"), status = $("#rec-status"), audio = $("#rec-audio");
    btn.addEventListener("click", function () {
      if (rec.mr && rec.mr.state === "recording") { rec.mr.stop(); return; }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
        status.textContent = "Enregistrement indisponible dans ce navigateur.";
        return;
      }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        rec.stream = stream; rec.chunks = [];
        var mr = new MediaRecorder(stream);
        rec.mr = mr;
        mr.ondataavailable = function (e) { if (e.data && e.data.size) rec.chunks.push(e.data); };
        mr.onstop = function () {
          try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
          var blob = new Blob(rec.chunks, { type: mr.mimeType || "audio/webm" });
          if (rec.url) URL.revokeObjectURL(rec.url);
          rec.url = URL.createObjectURL(blob);
          audio.src = rec.url; audio.hidden = false;
          btn.textContent = "● S'enregistrer"; btn.classList.remove("recording");
          status.textContent = "Extrait prêt (" + Math.max(1, Math.round(blob.size / 1024)) + " Ko) — écoute-le : il reste dans ce navigateur, rien n'est envoyé.";
        };
        mr.start();
        btn.textContent = "■ Arrêter"; btn.classList.add("recording");
        status.textContent = "Enregistrement en cours… réponds à voix haute.";
      }).catch(function (err) {
        status.textContent = "Micro refusé ou indisponible" + (err && err.name ? " (" + err.name + ")" : "") + ".";
      });
    });

    drawExamQuestion();
  }

  /* =====================================================================
     THÈME CLAIR / SOMBRE
     ===================================================================== */
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t === "light" ? "light" : "dark");
    $("#theme-toggle").textContent = t === "light" ? "☀" : "☾";
  }
  function setupTheme() {
    var saved = load("theme", "dark");
    applyTheme(saved);
    $("#theme-toggle").addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next); save("theme", next);
    });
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
    var cardDone = Object.keys(state.cards).filter(function (k) { return state.cards[k] && state.cards[k].b >= 4; }).length;
    var todoTotal = todoEls.length || Object.keys(P.todoLabels || {}).length;
    var todoDone = Object.keys(state.todos).filter(function (k) { return (state.todos[k] || "").trim(); }).length;
    var total = askTotal + chkTotal + cardTotal + todoTotal;
    var done = askDone + chkDone + cardDone + todoDone;
    var pct = total ? Math.round((done / total) * 100) : 0;
    document.documentElement.style.setProperty("--p", pct);
    $("#prog-pct").textContent = pct + " %";
    $("#prog-detail").innerHTML = "questions à poser " + askDone + "/" + askTotal + " · checklist " + chkDone + "/" + chkTotal +
      " · cartes maîtrisées " + cardDone + "/" + cardTotal + " · infos " + todoDone + "/" + todoTotal;
  }

  function resetAll() {
    if (!confirm("Effacer toute la progression (questions cochées, checklist, cartes, infos personnalisées, historique d'examen) ?")) return;
    state.ask = {}; state.check = {}; state.cards = {}; state.todos = {}; state.exams = [];
    ["ask", "check", "cards", "todos", "exams"].forEach(function (k) { try { localStorage.removeItem(KEY + k); localStorage.removeItem(KEY1 + k); } catch (e) {} });
    $$("input[type=checkbox]").forEach(function (c) { c.checked = false; });
    todoEls.forEach(function (_, i) { applyTodo(i); });
    buildTodoEditor();
    updateProgress(); nextCard(); examStats();
  }

  /* =====================================================================
     INIT
     ===================================================================== */
  function init() {
    renderNav();
    renderHero();
    renderDeroule();
    renderQA();
    renderAsk();
    renderPoste();
    renderEpargne();
    renderChecklist();
    bindTodos();
    setupTheme();
    setupTrainer();
    setupExam();
    updateProgress();

    $(".topbar .toggle").addEventListener("click", openSide);
    $(".scrim").addEventListener("click", closeSide);
    $$(".js-print").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });
    $("#reset").addEventListener("click", resetAll);

    window.addEventListener("beforeprint", function () {
      $$("details").forEach(function (d) { if (!d.open) { d.dataset.wasClosed = "1"; d.open = true; } });
    });
    window.addEventListener("afterprint", function () {
      $$("details[data-was-closed]").forEach(function (d) { d.open = false; delete d.dataset.wasClosed; });
    });

    if (location.hash && /^#q-/.test(location.hash)) {
      var d = document.getElementById(location.hash.slice(1));
      if (d) { d.open = true; setTimeout(function () { d.scrollIntoView({ behavior: "auto", block: "start" }); }, 0); }
    }

    if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
