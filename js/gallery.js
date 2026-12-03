/* Галерея: плитки из массива, фильтр-чипы, LightBox с мышью и клавиатурой */

(function () {
  "use strict";

  var ART = window.MOKKA_ART;

  var SHOTS = [
    { art: "latte", cat: "drink", title: "Розетта на капучино" },
    { art: "interior", cat: "place", title: "Витринная полка у окна" },
    { art: "beans", cat: "place", title: "Свежая партия зерна" },
    { art: "barista", cat: "life", title: "За барной стойкой" },
    { art: "pastry", cat: "drink", title: "Синнабон к рафу" },
    { art: "event", cat: "life", title: "Каптестинг каждую среду" },
    { art: "interior", cat: "place", title: "Тихая зона для работы" },
    { art: "latte", cat: "drink", title: "Туллип на флэт уайте" },
    { art: "event", cat: "life", title: "Латте-арт баттл" },
    { art: "beans", cat: "place", title: "Ростер в зале" }
  ];

  var grid = document.getElementById("gallery-grid");
  var emptyNote = document.getElementById("gallery-empty");
  var state = { cat: "all" };
  var visible = [];

  /* ---------- плитка ---------- */
  function buildTile(shot, index) {
    var tile = document.createElement("figure");
    tile.className = "tile";
    tile.tabIndex = 0;

    var artBox = document.createElement("div");
    artBox.className = "tile-art";
    artBox.innerHTML = ART.tile(shot.art);

    var cap = document.createElement("figcaption");
    cap.className = "tile-cap";
    cap.textContent = shot.title;

    tile.append(artBox, cap);

    /* мышь: клик открывает LightBox, наведение — подсветка */
    tile.addEventListener("click", function () { openLB(index); });
    tile.addEventListener("mouseenter", function () {
      tile.style.borderColor = "rgba(224,164,88,.5)";
    });
    tile.addEventListener("mouseleave", function () {
      tile.style.borderColor = "";
    });

    /* клавиатура: Tab + Enter/Space */
    tile.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLB(index);
      }
    });

    return tile;
  }

  function render() {
    visible = SHOTS.map(function (s, i) { return { shot: s, index: i }; })
      .filter(function (o) { return state.cat === "all" || o.shot.cat === state.cat; });

    while (grid.firstChild) grid.removeChild(grid.firstChild);

    visible.forEach(function (o, i) {
      var tile = buildTile(o.shot, o.index);
      grid.appendChild(tile);
      tile.style.transitionDelay = i * 50 + "ms";
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { tile.classList.add("shown"); });
      });
      tile.addEventListener("transitionend", function () {
        tile.style.transitionDelay = "";
      });
    });

    emptyNote.hidden = visible.length !== 0;
  }

  /* ---------- фильтр ---------- */
  document.getElementById("gallery-chips").addEventListener("click", function (e) {
    var chip = e.target.closest(".chip");
    if (!chip) return;
    this.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("active"); });
    chip.classList.add("active");
    state.cat = chip.dataset.cat;
    render();
  });

  /* ---------- LightBox ---------- */
  var lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML =
    '<button class="lb-arrow prev" type="button" aria-label="Предыдущий кадр">←</button>' +
    '<figure class="lb-figure">' +
    '<div class="lb-art" id="lb-art"></div>' +
    '<figcaption class="lb-caption"><h3 id="lb-title"></h3><span class="lb-counter" id="lb-counter"></span></figcaption>' +
    "</figure>" +
    '<button class="lb-arrow next" type="button" aria-label="Следующий кадр">→</button>' +
    '<button class="lb-close" type="button" aria-label="Закрыть">✕</button>';
  document.body.appendChild(lb);

  var lbIndex = 0;

  function lbList() {
    return visible.length ? visible : SHOTS.map(function (s, i) { return { shot: s, index: i }; });
  }

  function openLB(shotIndex) {
    var list = lbList();
    var pos = list.findIndex(function (o) { return o.index === shotIndex; });
    lbIndex = pos === -1 ? 0 : pos;
    showLB();
    lb.classList.add("open");
  }

  function showLB() {
    var o = lbList()[lbIndex];
    document.getElementById("lb-art").innerHTML = ART.tile(o.shot.art);
    document.getElementById("lb-title").textContent = o.shot.title;
    document.getElementById("lb-counter").textContent = (lbIndex + 1) + " / " + lbList().length;
  }

  function stepLB(dir) {
    var list = lbList();
    lbIndex = (lbIndex + dir + list.length) % list.length;
    /* небольшая анимация смены кадра */
    var art = document.getElementById("lb-art");
    art.style.opacity = "0";
    art.style.transform = "translateX(" + (-dir * 24) + "px)";
    requestAnimationFrame(function () {
      showLB();
      art.style.transition = "opacity .35s, transform .35s";
      art.style.opacity = "1";
      art.style.transform = "translateX(0)";
    });
  }

  function closeLB() {
    lb.classList.remove("open");
  }

  /* мышь */
  lb.querySelector(".lb-close").addEventListener("click", closeLB);
  lb.querySelector(".lb-arrow.prev").addEventListener("click", function () { stepLB(-1); });
  lb.querySelector(".lb-arrow.next").addEventListener("click", function () { stepLB(1); });
  lb.addEventListener("click", function (e) {
    if (e.target === lb) closeLB();
  });

  /* клавиатура */
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLB();
    if (e.key === "ArrowLeft") stepLB(-1);
    if (e.key === "ArrowRight") stepLB(1);
  });

  render();
})();
