/* Главная: карусель, печатающийся текст, tilt-карточки, счётчики, бегущая строка */

(function () {
  "use strict";

  var ART = window.MOKKA_ART;

  /* ---------- фоны слайдов ---------- */
  document.getElementById("slide-art-0").innerHTML = ART.slideBG("#4a3320", "#161210", 3);
  document.getElementById("slide-art-1").innerHTML = ART.slideBG("#20303a", "#12100e", 7);
  document.getElementById("slide-art-2").innerHTML = ART.slideBG("#40221c", "#141010", 11);

  /* ---------- данные слайдов ---------- */
  var SLIDES = [
    { title: "Свежая обжарка каждую неделю", text: "Зерно из Эфиопии, Кении и Колумбии — мы сами ростим, сами жарим, сами варим." },
    { title: "Варим на V60, аэропрессе и фильтре", text: "Альтернативные способы заваривания каждое утро: спросите бариста о дрип-меню." },
    { title: "Пространство, где хочется остаться", text: "Тихая зона, розетки у каждого стола и плейлист, который не мешает думать." }
  ];

  var slides = document.querySelectorAll(".hero-slide");
  var dotsBox = document.getElementById("hero-dots");
  var current = 0;
  var timer = null;
  var typeTimer = null;

  /* ---------- точки-переключатели (создаём элементы) ---------- */
  SLIDES.forEach(function (s, i) {
    var dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot" + (i === 0 ? " current" : "");
    dot.setAttribute("aria-label", "Слайд " + (i + 1));
    dot.addEventListener("click", function () {
      show(i, true);
    });
    dotsBox.appendChild(dot);
  });
  var dots = dotsBox.querySelectorAll(".dot");

  /* ---------- печатающийся текст ---------- */
  function typeText(el, text) {
    if (typeTimer) clearInterval(typeTimer);
    el.textContent = "";
    var pos = 0;
    typeTimer = setInterval(function () {
      pos += 1;
      el.textContent = text.slice(0, pos);
      if (pos >= text.length) clearInterval(typeTimer);
    }, 26);
  }

  /* ---------- показать слайд ---------- */
  function show(i, userAction) {
    current = (i + SLIDES.length) % SLIDES.length;
    slides.forEach(function (s, k) {
      s.classList.toggle("current", k === current);
    });
    dots.forEach(function (d, k) {
      d.classList.toggle("current", k === current);
    });
    var el = slides[current].querySelector("[id^='typing']");
    if (el) typeText(el, SLIDES[current].text);
    if (userAction) restart();
  }

  function next() { show(current + 1, true); }
  function prev() { show(current - 1, true); }

  function restart() {
    if (timer) clearInterval(timer);
    timer = setInterval(function () { show(current + 1, false); }, 7000);
  }

  /* мышь: стрелки и пауза при наведении */
  document.getElementById("next-slide").addEventListener("click", next);
  document.getElementById("prev-slide").addEventListener("click", prev);

  var hero = document.getElementById("hero");
  hero.addEventListener("mouseenter", function () {
    if (timer) clearInterval(timer);
  });
  hero.addEventListener("mouseleave", restart);

  /* клавиатура: ← → листают, Enter — в меню */
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
    if (e.key === "Enter" && !e.target.closest("input, textarea, select, a, button")) {
      location.href = "menu.html";
    }
  });

  /* первый запуск */
  typeText(document.getElementById("typing"), SLIDES[0].text);
  restart();

  /* ---------- tilt-эффект карточек ---------- */
  document.querySelectorAll("[data-tilt]").forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      var rect = card.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = "rotateY(" + x * 10 + "deg) rotateX(" + -y * 10 + "deg) translateZ(6px)";
    });
    card.addEventListener("mouseleave", function () {
      card.style.transform = "";
    });
  });

  /* ---------- счётчики при попадании в экран ---------- */
  function animateCount(el) {
    var target = parseInt(el.dataset.count, 10);
    var suffix = el.dataset.suffix || "";
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1400, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var counters = document.querySelectorAll(".stat-num");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { io.observe(c); });
  } else {
    counters.forEach(animateCount);
  }

  /* ---------- бегущая строка ---------- */
  var words = ["спешелти", "своя обжарка", "латте-арт", "дрип-меню", "свежая выпечка", "тихая зона"];
  var track = document.getElementById("marquee-track");
  var line = words.map(function (w) { return "<span>" + w + "</span>"; }).join("");
  track.innerHTML = line + line; /* дубль для бесшовного цикла */
})();
