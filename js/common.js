/* МОККА — общие скрипты для всех страниц */

(function () {
  "use strict";

  /* ---------- появление страницы ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    requestAnimationFrame(function () {
      document.body.classList.add("page-in");
    });
  });

  /* ---------- шапка при скролле ---------- */
  var header = document.querySelector(".site-header");

  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- бургер-меню ---------- */
  var burger = document.querySelector(".burger");
  var nav = document.querySelector(".main-nav");

  if (burger && nav) {
    burger.addEventListener("click", function () {
      var opened = nav.classList.toggle("open");
      burger.classList.toggle("open", opened);
      burger.setAttribute("aria-expanded", opened ? "true" : "false");
    });

    /* закрыть меню кликом по ссылке */
    nav.addEventListener("click", function (e) {
      if (e.target.closest(".nav-link")) {
        nav.classList.remove("open");
        burger.classList.remove("open");
      }
    });

    /* и с клавиатуры — Esc */
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        burger.classList.remove("open");
      }
    });
  }

  /* ---------- подсветка активного пункта меню ---------- */
  var page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach(function (link) {
    var target = link.getAttribute("href");
    if (target === page) link.classList.add("active");
  });

  /* ---------- год в футере ---------- */
  var yearEl = document.querySelector("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- кнопка «вверх» (создаём элемент через DOM API) ---------- */
  var toTop = document.createElement("button");
  toTop.className = "to-top";
  toTop.type = "button";
  toTop.innerHTML = "↑";
  toTop.title = "Наверх";
  document.body.appendChild(toTop);

  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  window.addEventListener("scroll", function () {
    toTop.classList.toggle("show", window.scrollY > 500);
  }, { passive: true });

  /* ---------- эффект «ripple» на кнопках ---------- */
  document.querySelectorAll(".btn, .arrow-btn").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      var rect = btn.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height);
      var ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = e.clientX - rect.left - size / 2 + "px";
      ripple.style.top = e.clientY - rect.top - size / 2 + "px";
      btn.appendChild(ripple);
      /* удаляем элемент после анимации */
      ripple.addEventListener("animationend", function () {
        ripple.remove();
      });
    });
  });

  /* ---------- подсказки про клавиатуру ---------- */
  var HINTS = {
    "index.html": [
      { keys: ["←", "→"], text: "листать слайды" },
      { keys: ["Enter"], text: "перейти в меню" }
    ],
    "menu.html": [
      { keys: ["←", "→"], text: "выбрать напиток" },
      { keys: ["Enter"], text: "открыть карточку" },
      { keys: ["Esc"], text: "закрыть окно" }
    ],
    "gallery.html": [
      { keys: ["←", "→"], text: "листать кадры" },
      { keys: ["Esc"], text: "закрыть просмотр" }
    ],
    "contacts.html": [
      { keys: ["↑↓←→"], text: "двигать чашку" },
      { keys: ["Enter"], text: "отправить форму" }
    ]
  };

  var hints = HINTS[page];
  if (hints && window.matchMedia("(min-width: 821px)").matches) {
    var panel = document.createElement("div");
    panel.className = "kbd-hints";
    panel.setAttribute("aria-hidden", "true");
    hints.forEach(function (h) {
      var row = document.createElement("div");
      row.className = "row";
      h.keys.forEach(function (k) {
        var key = document.createElement("kbd");
        key.textContent = k;
        row.appendChild(key);
      });
      var label = document.createElement("span");
      label.textContent = h.text;
      row.appendChild(label);
      panel.appendChild(row);
    });
    document.body.appendChild(panel);
  }

  /* ---------- reveal-анимации при прокрутке ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("revealed"); });
  }
})();
