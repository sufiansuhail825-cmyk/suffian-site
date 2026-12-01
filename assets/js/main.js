/* Suffian Suhail site: small, dependency-free helpers */
(function () {
  "use strict";

  /* ---- mobile navigation ---- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.querySelector("span").textContent = open ? "Close" : "Menu";
    };
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("open"));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ---- photo lightbox ---- */
  var shots = Array.prototype.slice.call(document.querySelectorAll(".shot button"));
  if (shots.length && typeof HTMLDialogElement === "function") {
    var dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.setAttribute("aria-label", "Photo viewer");
    dlg.innerHTML =
      '<div class="lb-stage"><img alt=""></div>' +
      '<button class="lb-btn lb-close" type="button" aria-label="Close photo">&times;</button>' +
      '<button class="lb-btn lb-prev" type="button" aria-label="Previous photo">&lsaquo;</button>' +
      '<button class="lb-btn lb-next" type="button" aria-label="Next photo">&rsaquo;</button>';
    document.body.appendChild(dlg);
    var img = dlg.querySelector("img");
    var current = 0;

    var show = function (i) {
      current = (i + shots.length) % shots.length;
      var b = shots[current];
      img.src = b.getAttribute("data-large");
      img.alt = b.getAttribute("data-alt") || "";
    };
    shots.forEach(function (b, i) {
      b.addEventListener("click", function () {
        show(i);
        dlg.showModal();
      });
    });
    dlg.querySelector(".lb-close").addEventListener("click", function () { dlg.close(); });
    dlg.querySelector(".lb-prev").addEventListener("click", function () { show(current - 1); });
    dlg.querySelector(".lb-next").addEventListener("click", function () { show(current + 1); });
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg || e.target.classList.contains("lb-stage")) dlg.close();
    });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }

  /* ---- Spotify player loads only when asked ---- */
  var loadPlayer = document.querySelector("[data-embed]");
  if (loadPlayer) {
    loadPlayer.addEventListener("click", function () {
      var holder = loadPlayer.closest(".player");
      var frame = document.createElement("iframe");
      frame.src = loadPlayer.getAttribute("data-embed");
      frame.title = "Podcast player on Spotify";
      frame.loading = "lazy";
      frame.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      holder.innerHTML = "";
      holder.appendChild(frame);
    });
  }

  /* ---- pre-select the subject on the contact form ---- */
  var subject = document.getElementById("subject");
  if (subject) {
    var wanted = new URLSearchParams(window.location.search).get("subject");
    if (wanted) {
      Array.prototype.forEach.call(subject.options, function (o) {
        if (o.value === wanted) subject.value = wanted;
      });
    }
  }
})();
