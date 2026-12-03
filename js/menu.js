/* Меню: генерация карточек из массива, фильтры, живой поиск, навигация стрелками, модалка */

(function () {
  "use strict";

  var ART = window.MOKKA_ART;

  /* ---------- данные меню ---------- */
  var MENU = [
    { name: "Эспрессо", cat: "espresso", price: 190, desc: "Классическая порция на нашем бленде «МОККА-день».", strong: "крепкий", color: ["#c98d4e", "#8a5a2c"] },
    { name: "Капучино", cat: "espresso", price: 260, desc: "Эспрессо, молоко и плотная бархатная пенка.", strong: "средний", color: ["#e0a458", "#a06a34"] },
    { name: "Латте", cat: "espresso", price: 290, desc: "Мягкий молочный кофе с тонким молочным вкусом.", strong: "нежный", color: ["#ecd3ae", "#b07c46"] },
    { name: "Флэт уайт", cat: "espresso", price: 300, desc: "Двойной ристретто и микропенка — для любителей яркого вкуса.", strong: "крепкий", color: ["#d9b98a", "#8f5b34"] },
    { name: "V60 Эфиопия", cat: "alt", price: 350, desc: "Фильтр-кофе с нотами персика, жасмина и бергамота.", strong: "лёгкий", color: ["#e9c98f", "#9c6b38"] },
    { name: "Аэропресс Кения", cat: "alt", price: 340, desc: "Яркая кислотность: чёрная смородина и цитрус.", strong: "лёгкий", color: ["#d4a5a5", "#7a4e28"] },
    { name: "Колд брю", cat: "alt", price: 320, desc: "12 часов холодной экстракции — мягкий и сладкий.", strong: "средний", color: ["#9db4a0", "#4d5c50"] },
    { name: "Раф «МОККА»", cat: "author", price: 380, desc: "Сливки, ваниль и немного солёной карамели. Наш бестселлер.", strong: "нежный", color: ["#eecfa3", "#b07c46"] },
    { name: "Матча-латте", cat: "author", price: 360, desc: "Церемониальная матча на овсяном молоке.", strong: "бодрящий", color: ["#b6cf9e", "#5f7a4a"] },
    { name: "Какао с зефиром", cat: "author", price: 310, desc: "Бельгийский шоколад 70% и домашний зефир.", strong: "сладкий", color: ["#d3a6a6", "#7a4e28"] },
    { name: "Чизкейк Нью-Йорк", cat: "dessert", price: 340, desc: "Плотный, сливочный, с ягодным соусом.", strong: "десерт", color: ["#e9dcc6", "#b07c46"] },
    { name: "Круассан", cat: "dessert", price: 180, desc: "Слоёный, на масле 82,5%, хрустит как надо.", strong: "выпечка", color: ["#e6b980", "#9c6b38"] },
    { name: "Синнабон", cat: "dessert", price: 290, desc: "Коричная булочка с крем-чиз глазурью.", strong: "десерт", color: ["#dfb27e", "#8f5b34"] },
    { name: "Печенье с шоколадом", cat: "dessert", price: 160, desc: "Тёплое, с кусочками бельгийского шоколада.", strong: "выпечка", color: ["#caa276", "#6b4a2f"] }
  ];

  var CAT_TITLES = { all: "Всё меню", espresso: "Эспрессо-напитки", alt: "Альтернатива", author: "Авторские напитки", dessert: "Десерты и выпечка" };

  var grid = document.getElementById("menu-grid");
  var emptyNote = document.getElementById("menu-empty");
  var searchInput = document.getElementById("menu-search");
  var state = { cat: "all", query: "", selected: -1 };
  var visible = [];

  /* ---------- построение карточки через DOM API ---------- */
  function buildCard(item) {
    var card = document.createElement("article");
    card.className = "menu-card";
    card.tabIndex = 0;

    var art = document.createElement("div");
    art.className = "cup-art";
    art.innerHTML = ART.cup(item.color[0], item.color[1]);

    var h = document.createElement("h3");
    h.textContent = item.name;

    var desc = document.createElement("p");
    desc.className = "desc";
    desc.textContent = item.desc;

    var row = document.createElement("div");
    row.className = "row";
    var price = document.createElement("span");
    price.className = "price";
    price.textContent = item.price + " ₽";
    var tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = item.strong;
    row.append(price, tag);

    card.append(art, h, desc, row);

    /* события мыши */
    card.addEventListener("click", function () { openModal(item); });
    card.addEventListener("mouseenter", function () {
      card.style.borderColor = "rgba(224,164,88,.5)";
    });
    card.addEventListener("mouseleave", function () {
      if (!card.classList.contains("selected")) card.style.borderColor = "";
    });

    /* события клавиатуры — карточка доступна с Tab */
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(item);
      }
    });

    return card;
  }

  /* ---------- отрисовка с анимацией появления ---------- */
  function render() {
    visible = MENU.filter(function (m) {
      var byCat = state.cat === "all" || m.cat === state.cat;
      var byQuery = !state.query ||
        (m.name + " " + m.desc).toLowerCase().indexOf(state.query) !== -1;
      return byCat && byQuery;
    });

    /* очищаем сетку — удаление узлов */
    while (grid.firstChild) grid.removeChild(grid.firstChild);
    state.selected = -1;

    visible.forEach(function (item, i) {
      var card = buildCard(item);
      grid.appendChild(card);
      /* каскадная анимация появления */
      card.style.transitionDelay = i * 45 + "ms";
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { card.classList.add("shown"); });
      });
      card.addEventListener("transitionend", function () {
        card.style.transitionDelay = "";
      });
    });

    emptyNote.hidden = visible.length !== 0;
  }

  /* ---------- фильтры-чипы (мышь) ---------- */
  document.getElementById("menu-chips").addEventListener("click", function (e) {
    var chip = e.target.closest(".chip");
    if (!chip) return;
    this.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("active"); });
    chip.classList.add("active");
    state.cat = chip.dataset.cat;
    render();
  });

  /* ---------- живой поиск (клавиатура) ---------- */
  searchInput.addEventListener("input", function () {
    state.query = this.value.trim().toLowerCase();
    render();
  });

  /* ---------- стрелки выбирают карточку, Enter открывает ---------- */
  document.addEventListener("keydown", function (e) {
    if (e.target === searchInput && e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "Enter") return;
    if (!visible.length) return;

    var cards = grid.querySelectorAll(".menu-card");

    if (e.key === "Enter") {
      if (state.selected >= 0) {
        e.preventDefault();
        openModal(visible[state.selected]);
      }
      return;
    }

    e.preventDefault();
    var dir = (e.key === "ArrowRight" || e.key === "ArrowDown") ? 1 : -1;
    state.selected = (state.selected + dir + visible.length) % visible.length;

    cards.forEach(function (c, k) {
      c.classList.toggle("selected", k === state.selected);
      c.style.borderColor = k === state.selected ? "" : "";
    });
    cards[state.selected].scrollIntoView({ block: "nearest", behavior: "smooth" });
  });

  /* ---------- модальное окно с деталями ---------- */
  var overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.innerHTML =
    '<div class="modal" role="dialog" aria-modal="true">' +
    '<div class="modal-art" id="modal-art" style="width:96px;margin:0 auto 18px"></div>' +
    '<h3 id="modal-title"></h3>' +
    '<p id="modal-desc"></p>' +
    '<button class="btn" type="button" id="modal-ok">Отлично, беру</button>' +
    "</div>";
  document.body.appendChild(overlay);

  overlay.addEventListener("click", function (e) {
    if (e.target === overlay || e.target.id === "modal-ok") closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay.classList.contains("open")) closeModal();
  });

  function openModal(item) {
    overlay.querySelector("#modal-art").innerHTML = ART.cup(item.color[0], item.color[1]);
    overlay.querySelector("#modal-title").textContent = item.name + " — " + item.price + " ₽";
    overlay.querySelector("#modal-desc").textContent =
      item.desc + " Категория: " + CAT_TITLES[item.cat] + ", крепость: " + item.strong + ".";
    overlay.classList.add("open");
    overlay.querySelector("#modal-ok").focus();
  }
  function closeModal() {
    overlay.classList.remove("open");
  }

  render();
})();
