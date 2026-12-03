/* Контакты: аккордеон, живая валидация формы, попап успеха, чашка на drag&drop и стрелках */

(function () {
  "use strict";

  var ART = window.MOKKA_ART;

  /* ================= FAQ-аккордеон ================= */
  var FAQ = [
    { q: "Можно ли с ноутбуком и на весь день?", a: "Да! У каждого стола есть розетка, Wi-Fi бесплатный и без лимита. В будни до 18:00 работает тихая зона — там удобно работать." },
    { q: "Есть ли безлактозное и растительное молоко?", a: "Овсяное, миндальное и кокосовое — по +40 ₽ к напитку. Есть также безлактозная молочная альтернатива для капучино." },
    { q: "Можно с собакой?", a: "Небольших питомцев на руках и в переносках — можно. На входе есть поилка и печенье для хвостатых гостей." },
    { q: "Проводите ли каптестинги и события?", a: "Каждую среду в 19:00 — открытый каптестинг, по субботам латте-арт баттлы. Следите за анонсами в Telegram." },
    { q: "Продаёте ли зерно с собой?", a: "Да, все сорта из дрип-меню можно купить в зерне: 250 г и 1 кг, свежая обжарка каждую неделю." }
  ];

  var faqList = document.getElementById("faq-list");

  FAQ.forEach(function (item) {
    var box = document.createElement("div");
    box.className = "faq-item";

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "faq-q";
    btn.innerHTML = "<span>" + item.q + "</span><span class='faq-icon'>+</span>";

    var answer = document.createElement("div");
    answer.className = "faq-a";
    var p = document.createElement("p");
    p.textContent = item.a;
    answer.appendChild(p);

    /* мышь: клик раскрывает ответ с анимацией высоты */
    btn.addEventListener("click", function () {
      var isOpen = box.classList.contains("open");

      /* закрываем остальные */
      faqList.querySelectorAll(".faq-item.open").forEach(function (other) {
        other.classList.remove("open");
        other.querySelector(".faq-a").style.maxHeight = "0px";
      });

      if (!isOpen) {
        box.classList.add("open");
        answer.style.maxHeight = answer.scrollHeight + "px";
      } else {
        box.classList.remove("open");
        answer.style.maxHeight = "0px";
      }
    });

    box.append(btn, answer);
    faqList.appendChild(box);
  });

  /* ================= Валидация формы ================= */
  var form = document.getElementById("booking-form");

  var RULES = {
    name: function (v) {
      if (v.trim().length < 2) return "Введите имя (минимум 2 буквы).";
      return "";
    },
    phone: function (v) {
      var digits = v.replace(/\D/g, "");
      if (digits.length < 10) return "Телефон: минимум 10 цифр.";
      return "";
    },
    date: function (v) {
      if (!v) return "Выберите дату визита.";
      var d = new Date(v);
      var today = new Date();
      today.setHours(0, 0, 0, 0);
      if (isNaN(d.getTime())) return "Некорректная дата.";
      if (d < today) return "Дата уже прошла — выберите будущую.";
      return "";
    }
  };

  function validateField(input) {
    var rule = RULES[input.id];
    if (!rule) return true;
    var field = input.closest(".field");
    var msg = rule(input.value);
    var errEl = field.querySelector(".err-msg");

    field.classList.toggle("invalid", !!msg);
    field.classList.toggle("valid", !msg && input.value !== "");
    errEl.textContent = msg;
    return !msg;
  }

  /* проверка при потере фокуса (мышь и Tab) и во время ввода (клавиатура) */
  Object.keys(RULES).forEach(function (id) {
    var input = document.getElementById(id);
    input.addEventListener("blur", function () { validateField(input); });
    input.addEventListener("input", function () {
      if (input.closest(".field").classList.contains("invalid")) validateField(input);
    });
  });

  /* ================= Попап успеха ================= */
  var overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.innerHTML =
    '<div class="modal" role="dialog" aria-modal="true">' +
    '<div class="modal-art" style="width:96px;margin:0 auto 18px" id="ok-art"></div>' +
    "<h3>Стол забронирован!</h3>" +
    '<p id="ok-text"></p>' +
    '<button class="btn" type="button" id="ok-close">Отлично</button>' +
    "</div>";
  document.body.appendChild(overlay);
  overlay.querySelector("#ok-art").innerHTML = ART.cup("#e0a458", "#8f5b34");

  overlay.addEventListener("click", function (e) {
    if (e.target === overlay || e.target.id === "ok-close") overlay.classList.remove("open");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") overlay.classList.remove("open");
  });

  function showSuccess(name, date, guests) {
    var d = date ? new Date(date).toLocaleDateString("ru-RU") : "скоро";
    document.getElementById("ok-text").textContent =
      name + ", ждём вас " + d + ", гостей: " + guests + ". Бариста уже готовит welcome-напиток!";
    overlay.classList.add("open");
  }

  /* отправка: по клику и по Enter */
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var allOk = true;
    Object.keys(RULES).forEach(function (id) {
      var input = document.getElementById(id);
      if (!validateField(input)) allOk = false;
    });
    if (!allOk) {
      var firstBad = form.querySelector(".field.invalid input, .field.invalid select");
      if (firstBad) firstBad.focus();
      return;
    }
    showSuccess(
      document.getElementById("name").value.trim(),
      document.getElementById("date").value,
      document.getElementById("guests").selectedOptions[0].textContent
    );
    form.reset();
    form.querySelectorAll(".field").forEach(function (f) {
      f.classList.remove("valid", "invalid");
      var err = f.querySelector(".err-msg");
      if (err) err.textContent = "";
    });
  });

  /* ================= Чашка-игрушка ================= */
  var playground = document.getElementById("playground");
  var cup = document.createElement("div");
  cup.className = "cup-toy";
  cup.innerHTML = ART.cup("#e0a458", "#8f5b34");
  playground.appendChild(cup);

  var pos = { x: 40, y: 40 };

  function place() {
    var maxX = playground.clientWidth - cup.offsetWidth - 8;
    var maxY = playground.clientHeight - cup.offsetHeight - 8;
    pos.x = Math.max(8, Math.min(pos.x, maxX));
    pos.y = Math.max(8, Math.min(pos.y, maxY));
    cup.style.left = pos.x + "px";
    cup.style.top = pos.y + "px";
  }

  /* мышь: перетаскивание mousedown → mousemove → mouseup */
  var dragging = false;

  cup.addEventListener("mousedown", function (e) {
    dragging = true;
    cup.classList.remove("wobble");
    e.preventDefault();
  });

  document.addEventListener("mousemove", function (e) {
    if (!dragging) return;
    var rect = playground.getBoundingClientRect();
    pos.x = e.clientX - rect.left - cup.offsetWidth / 2;
    pos.y = e.clientY - rect.top - cup.offsetHeight / 2;
    place();
  });

  document.addEventListener("mouseup", function () {
    if (dragging) {
      dragging = false;
      cup.classList.add("wobble");
      setTimeout(function () { cup.classList.remove("wobble"); }, 500);
    }
  });

  /* клавиатура: стрелки двигают чашку */
  document.addEventListener("keydown", function (e) {
    var step = 14;
    var moved = false;
    if (e.key === "ArrowLeft") { pos.x -= step; moved = true; }
    if (e.key === "ArrowRight") { pos.x += step; moved = true; }
    if (e.key === "ArrowUp") { pos.y -= step; moved = true; }
    if (e.key === "ArrowDown") { pos.y += step; moved = true; }
    if (moved) {
      e.preventDefault();
      place();
      cup.classList.add("wobble");
      setTimeout(function () { cup.classList.remove("wobble"); }, 500);
    }
  });

  /* при изменении размеров окна — держим чашку внутри */
  window.addEventListener("resize", place);

  place();
})();
