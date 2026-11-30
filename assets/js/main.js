/* 공간노트 — main.js
   모바일 메뉴, 카테고리 필터, 목차(TOC), 읽기 진행률, 맨 위로 */
(function () {
  "use strict";

  /* ── 모바일 메뉴 ───────────────────────────── */
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.getElementById("site-nav");

  function closeNav() {
    document.body.classList.remove("nav-open");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "메뉴 열기");
    }
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) closeNav();
    });
  }

  /* ── 홈 카테고리 필터 ──────────────────────── */
  var filters = document.querySelectorAll(".filter");
  var grid = document.getElementById("post-grid");
  var emptyMsg = document.getElementById("post-empty");

  if (filters.length && grid) {
    filters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-filter");
        var shown = 0;

        filters.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });

        grid.querySelectorAll(".card").forEach(function (card) {
          var match = target === "all" || card.getAttribute("data-cat") === target;
          card.hidden = !match;
          if (match) shown += 1;
        });

        if (emptyMsg) emptyMsg.hidden = shown !== 0;
      });
    });
  }

  /* ── 목차(TOC) ─────────────────────────────── */
  var content = document.getElementById("post-content");
  var toc = document.getElementById("post-toc");
  var tocList = document.getElementById("post-toc-list");

  if (content && toc && tocList) {
    var headings = content.querySelectorAll("h2, h3");
    if (headings.length >= 2) {
      headings.forEach(function (h, i) {
        if (!h.id) h.id = "section-" + (i + 1);
        var li = document.createElement("li");
        if (h.tagName === "H3") li.className = "toc--h3";
        var a = document.createElement("a");
        a.href = "#" + h.id;
        a.textContent = h.textContent.trim();
        li.appendChild(a);
        tocList.appendChild(li);
      });
      toc.hidden = false;

      /* 접기/펴기 (모바일에서는 기본 접힘) */
      var tocTitle = toc.querySelector("[data-toc-toggle]");
      if (window.innerWidth <= 760) {
        toc.classList.add("is-collapsed");
        tocTitle.setAttribute("aria-expanded", "false");
      }
      if (tocTitle) {
        var flip = function () {
          var collapsed = toc.classList.toggle("is-collapsed");
          tocTitle.setAttribute("aria-expanded", collapsed ? "false" : "true");
        };
        tocTitle.addEventListener("click", flip);
        tocTitle.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            flip();
          }
        });
      }

      /* 스크롤 위치에 따라 현재 항목 표시 */
      var links = Array.prototype.slice.call(tocList.querySelectorAll("a"));
      var targets = links.map(function (a) {
        return document.getElementById(a.getAttribute("href").slice(1));
      });

      var setActive = function () {
        var pos = window.scrollY + 120;
        var idx = -1;
        targets.forEach(function (el, i) {
          if (el && el.offsetTop <= pos) idx = i;
        });
        links.forEach(function (a, i) {
          a.classList.toggle("is-active", i === idx);
        });
      };

      var ticking = false;
      window.addEventListener("scroll", function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          setActive();
          ticking = false;
        });
      }, { passive: true });
      setActive();
    }
  }

  /* ── 모바일 표 라벨 ───────────────────────── */
  document.querySelectorAll(".prose table").forEach(function (table) {
    var heads = Array.prototype.map.call(
      table.querySelectorAll("thead th"),
      function (th) { return th.textContent.trim(); }
    );
    if (!heads.length) return;
    table.querySelectorAll("tbody tr").forEach(function (row) {
      Array.prototype.forEach.call(row.children, function (cell, i) {
        if (heads[i]) cell.setAttribute("data-label", heads[i]);
      });
    });
  });

  /* ── 읽기 진행률 + 맨 위로 ─────────────────── */
  var bar = document.querySelector("[data-progress-bar]");
  var toTop = document.querySelector("[data-to-top]");

  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (bar) bar.style.width = (ratio * 100).toFixed(2) + "%";
    if (toTop) toTop.hidden = window.scrollY < 600;
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
