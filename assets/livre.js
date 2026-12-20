/* Page « Audio complet » — rendu du livre audio (lecteur intégral + 21 chapitres). */
(function () {
  "use strict";
  var L = window.LIVRE;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function mmss(sec) { sec = Math.round(sec || 0); return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"); }
  function mo(bytes) { return (bytes / 1048576).toFixed(0) + " Mo"; }

  function render() {
    var f = L.full || { file: "dossier-entretien-bforbank-audio-complet.mp3", dur: 0, size: 0 };
    $("#livre-full").innerHTML =
      '<div class="livre-full-head"><span class="qid">INTÉGRALE</span>' +
      '<h3>Le dossier complet, d\'une seule traite</h3>' +
      '<p class="livre-meta">' + mmss(f.dur) + ' · ' + mo(f.size || 0) + ' · MP3 64 kbps, mono</p></div>' +
      '<audio class="livre-player" controls preload="metadata" src="' + esc(f.file) + '"></audio>' +
      '<p class="livre-dl"><a class="btn btn-primary" href="' + esc(f.file) + '" download>Télécharger le MP3 complet (' + mo(f.size || 0) + ')</a>' +
      '<span class="livre-hint">Le fichier s\'ouvre aussi seul : il ne dépend d\'aucune autre page.</span></p>';

    $("#livre-list").innerHTML = L.chapters.map(function (c) {
      return '<li class="livre-item" id="' + c.id + '">' +
        '<div class="livre-num">' + c.num + '</div>' +
        '<div class="livre-body"><h3>' + esc(c.title) + '</h3>' +
        '<span class="livre-dur">' + mmss(c.dur) + '</span></div>' +
        '<audio class="livre-audio" controls preload="none" src="' + esc(c.file) + '" aria-label="Écouter : ' + esc(c.title) + '"></audio>' +
        '</li>';
    }).join("");

    $("#livre-nav").innerHTML =
      '<a class="nav-star" href="index.html"><span class="n">←</span>Fiche de préparation</a>' +
      '<a href="#integrale" data-id="integrale"><span class="n">♪</span>Écoute intégrale</a>' +
      L.chapters.map(function (c) {
        return '<a href="#' + c.id + '" data-id="' + c.id + '" class="nav-ch"><span class="n">' + c.num + '</span>' + esc(c.title) + '</a>';
      }).join("") +
      '<a href="parcoeur.html" style="margin-top:.5rem"><span class="n">★</span>Par cœur — à réciter</a>';
  }

  function setupUi() {
    var toggle = $(".topbar .toggle");
    if (toggle) toggle.addEventListener("click", function () { $(".side").classList.add("open"); $(".scrim").classList.add("on"); });
    var scrim = $(".scrim");
    if (scrim) scrim.addEventListener("click", function () { $(".side").classList.remove("open"); $(".scrim").classList.remove("on"); });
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

  function init() { render(); setupUi(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
