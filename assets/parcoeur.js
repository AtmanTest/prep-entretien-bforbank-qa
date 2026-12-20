/* =========================================================================
   Page « Par cœur » — rendu des scripts, réponses, chiffres, formules.
   Aucune animation. Le mode « écran » masque le texte sans déplacer la page.
   ========================================================================= */
(function () {
  "use strict";
  var D = window.PARCOEUR;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var SECTIONS = [
    { id: "scripts", n: "01", label: "Les 5 blocs à réciter" },
    { id: "reponses", n: "02", label: "21 réponses par cœur" },
    { id: "chiffres", n: "03", label: "Les 14 chiffres" },
    { id: "formules", n: "04", label: "Les 5 formules de secours" },
    { id: "methode", n: "05", label: "Comment réciter" }
  ];

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function renderNav() {
    $("#pc-nav").innerHTML =
      '<a class="nav-star" href="index.html"><span class="n">←</span>Fiche de préparation</a>' +
      SECTIONS.map(function (s) {
        return '<a href="#' + s.id + '" data-id="' + s.id + '"><span class="n">' + s.n + '</span>' + s.label + '</a>';
      }).join("") +
      '<a href="demo.html"><span class="n">→</span>Démo E2E</a>' +
      '<a href="audio.html"><span class="n">♪</span>Audio complet</a>';

    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            $$("#pc-nav a[data-id]").forEach(function (a) { a.classList.toggle("on", a.dataset.id === e.target.id); });
          }
        });
      }, { rootMargin: "-25% 0px -65% 0px" });
      SECTIONS.forEach(function (s) { var el = document.getElementById(s.id); if (el) obs.observe(el); });
    }
    $$("#pc-nav a").forEach(function (a) {
      a.addEventListener("click", function () { $(".side").classList.remove("open"); $(".scrim").classList.remove("on"); });
    });
  }

  function renderStats() {
    $("#pc-stats").innerHTML = D.meta.stats.map(function (s) {
      return '<div class="dstat"><b>' + s[0] + '</b><span>' + s[1] + '</span></div>';
    }).join("");
  }

  function renderScripts() {
    $("#pc-scripts-list").innerHTML = D.scripts.map(function (s) {
      return '<article class="pc-script" id="' + s.id + '">' +
        '<div class="pc-script-head"><span class="num">' + s.num + '</span><h3>' + s.title + '</h3><span class="dur">' + s.dur + '</span>' +
        '<audio class="pc-audio" controls preload="none" src="assets/audio/' + s.id + '.mp3" aria-label="Écouter : ' + s.title + '"></audio></div>' +
        '<p class="note" style="margin:0 0 .3rem">' + s.when + '</p>' +
        '<ol class="pc-lines">' + s.lines.map(function (l) { return '<li>' + l + '</li>'; }).join("") + '</ol>' +
        '<div class="pc-keys"><span class="lab">Mots-clés</span>' + s.keys.map(function (k) { return '<span class="pc-key">' + esc(k) + '</span>'; }).join("") + '</div>' +
        (s.trap ? '<div class="trap"><b>Piège</b>' + s.trap + '</div>' : "") +
        '</article>';
    }).join("");
  }

  function renderAnswers() {
    $("#pc-answers-list").innerHTML = D.answers.map(function (a, i) {
      var n = (i + 1 < 10 ? "0" : "") + (i + 1);
      return '<article class="pc-answer" id="' + a.id + '">' +
        '<div class="pc-answer-top"><span class="n">' + n + '</span><h3>' + a.q + '</h3></div>' +
        '<div class="say">' + a.say.map(function (p) { return '<p>' + p + '</p>'; }).join("") + '</div>' +
        '<div class="pc-answer-foot"><span class="lab" style="font-family:var(--mono);font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;color:var(--dim)">3 mots</span>' +
        a.keys.map(function (k) { return '<span class="pc-key">' + esc(k) + '</span>'; }).join("") +
        (a.nb ? '<span class="pc-nb">' + esc(a.nb) + '</span>' : "") +
        '<audio class="pc-audio pc-audio-sm" controls preload="none" src="assets/audio/' + a.id + '.mp3" aria-label="Écouter la réponse"></audio>' +
        (a.ref ? '<a class="pc-ref" href="index.html#' + a.ref + '">la fiche complète →</a>' : "") +
        '</div></article>';
    }).join("");
  }

  function renderChiffres() {
    $("#pc-chiffres").innerHTML = D.chiffres.map(function (c) {
      return '<tr><td>' + c[0] + '</td><td class="req"><b>' + c[1] + '</b></td><td>' + c[2] + '</td></tr>';
    }).join("");
  }

  function renderFormules() {
    $("#pc-formules-list").innerHTML = D.formules.map(function (f) {
      return '<div class="pc-formule"><b class="k">' + f.k + '</b><p>' + f.p + '</p></div>';
    }).join("");
  }

  function renderMethode() {
    $("#pc-methode-list").innerHTML = D.methode.map(function (m) {
      return '<li><b>' + m.t + '</b> — ' + m.d + '</li>';
    }).join("");
    $("#pc-plan").innerHTML = D.plan.map(function (p) {
      return '<tr><td><b>' + p.j + '</b></td><td>' + p.d + '</td></tr>';
    }).join("");
  }

  function setupBlind() {
    $$("[data-blind]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = document.getElementById(btn.dataset.blind);
        var on = target.classList.toggle("blind");
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        btn.textContent = on ? "Afficher les textes" : "Masquer les textes (mode écran)";
      });
    });
  }

  function setupUi() {
    var toggle = $(".topbar .toggle");
    if (toggle) toggle.addEventListener("click", function () { $(".side").classList.add("open"); $(".scrim").classList.add("on"); });
    var scrim = $(".scrim");
    if (scrim) scrim.addEventListener("click", function () { $(".side").classList.remove("open"); $(".scrim").classList.remove("on"); });
    $$(".js-print").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });

    var tt = $("#theme-toggle");
    if (tt) {
      var saved = "dark";
      try { saved = JSON.parse(localStorage.getItem("bforprep.v2.theme") || '"dark"'); } catch (e) {}
      function apply(t) {
        document.documentElement.setAttribute("data-theme", t === "light" ? "light" : "dark");
        tt.textContent = t === "light" ? "☀" : "☾";
      }
      apply(saved);
      tt.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
        apply(next);
        try { localStorage.setItem("bforprep.v2.theme", JSON.stringify(next)); } catch (e) {}
      });
    }
  }

  function init() {
    renderNav();
    renderStats();
    renderScripts();
    renderAnswers();
    renderChiffres();
    renderFormules();
    renderMethode();
    setupBlind();
    setupUi();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
