/* МОККА — генератор SVG-иллюстраций (без внешних картинок) */

(function () {
  "use strict";

  var seq = 0;
  function uid(prefix) {
    seq += 1;
    return prefix + "-" + seq;
  }

  /* стилизованная чашка с паром */
  function cup(main, dark) {
    var id = uid("cg");
    return (
      '<svg viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
      "<stop offset=\"0\" stop-color=\"" + main + "\"/>" +
      "<stop offset=\"1\" stop-color=\"" + dark + "\"/>" +
      "</linearGradient></defs>" +
      '<path d="M8 36h64v22a18 18 0 0 1-18 18H26a18 18 0 0 1-18-18V36z" fill="url(#' + id + ')"/>' +
      '<path d="M72 40h10a10 10 0 0 1 0 20H72v-7h10a3 3 0 0 0 0-6H72v-7z" fill="' + dark + '"/>' +
      '<ellipse cx="40" cy="36" rx="32" ry="6" fill="' + dark + '"/>' +
      '<ellipse cx="40" cy="35" rx="26" ry="4" fill="#f6ead8" opacity=".85"/>' +
      '<path d="M34 20c-4-5 4-8 0-13M48 20c-4-5 4-8 0-13M62 22c-4-5 4-8 0-13" stroke="#f2eae0" stroke-width="3" stroke-linecap="round" fill="none" opacity=".55">' +
      '<animate attributeName="opacity" values=".2;.7;.2" dur="2.6s" repeatCount="indefinite"/>' +
      "</path>" +
      "</svg>"
    );
  }

  /* фоновая композиция для слайда */
  function slideBG(from, to, seed) {
    var id = uid("sg");
    var beans = "";
    for (var i = 0; i < 7; i++) {
      var x = (seed * 13 + i * 29) % 90 + 4;
      var y = (seed * 31 + i * 17) % 80 + 8;
      var r = (seed + i * 13) % 40 - 20;
      beans +=
        '<ellipse cx="' + x + '" cy="' + y + '" rx="7" ry="4.5" transform="rotate(' + r + " " + x + " " + y + ')" fill="#f2eae0" opacity=".07"/>';
    }
    return (
      '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs><radialGradient id="' + id + '" cx="30%" cy="30%" r="90%">' +
      "<stop offset=\"0\" stop-color=\"" + from + "\"/>" +
      "<stop offset=\"1\" stop-color=\"" + to + "\"/>" +
      "</radialGradient></defs>" +
      '<rect width="100" height="100" fill="url(#' + id + ')"/>' +
      '<circle cx="78" cy="22" r="26" fill="#f2eae0" opacity=".06"/>' +
      '<circle cx="16" cy="82" r="32" fill="#14100c" opacity=".35"/>' +
      beans +
      "</svg>"
    );
  }

  /* кадры для галереи: тип + цветовая пара */
  var TILES = {
    latte: function (i) {
      return (
        '<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">' +
        '<rect width="200" height="150" fill="#2a231e"/>' +
        '<circle cx="100" cy="75" r="56" fill="#e9dcc6"/>' +
        '<path d="M72 70c10 14 46 14 56 0-6 22-50 22-56 0z" fill="#b07c46"/>' +
        '<path d="M78 74c8 8 36 8 44 0-4 14-40 14-44 0z" fill="#7a4e28"/>' +
        '<path d="M60 46c14-8 30 8 44 0M70 34c10-6 22 6 32 0" stroke="#f2eae0" stroke-width="4" stroke-linecap="round" fill="none" opacity=".5"/>' +
        "</svg>"
      );
    },
    interior: function (i) {
      return (
        '<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">' +
        '<rect width="200" height="150" fill="#33291f"/>' +
        '<rect x="18" y="30" width="60" height="44" rx="6" fill="#4d3b2a"/>' +
        '<rect x="26" y="38" width="44" height="28" rx="4" fill="#e0a458" opacity=".8"/>' +
        '<rect x="92" y="46" width="88" height="70" rx="8" fill="#241d17"/>' +
        '<circle cx="136" cy="76" r="18" fill="#e9dcc6"/>' +
        '<rect x="0" y="118" width="200" height="32" fill="#1b1613"/>' +
        '<circle cx="50" cy="126" r="6" fill="#e0a458"/><circle cx="150" cy="132" r="6" fill="#e0a458"/>' +
        "</svg>"
      );
    },
    beans: function (i) {
      return (
        '<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">' +
        '<rect width="200" height="150" fill="#221b15"/>' +
        '<ellipse cx="70" cy="60" rx="34" ry="22" transform="rotate(-24 70 60)" fill="#5d4630"/>' +
        '<path d="M50 44c14 22 26 32 40 32" stroke="#2a2019" stroke-width="7" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="136" cy="96" rx="30" ry="19" transform="rotate(18 136 96)" fill="#6b5137"/>' +
        '<path d="M118 82c10 18 24 26 36 28" stroke="#31251b" stroke-width="6" fill="none" stroke-linecap="round"/>' +
        "</svg>"
      );
    },
    barista: function (i) {
      return (
        '<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">' +
        '<rect width="200" height="150" fill="#2b2420"/>' +
        '<rect x="40" y="52" width="120" height="10" rx="5" fill="#e0a458"/>' +
        '<path d="M56 62h14l6 40H62zM130 62h14l8 40h-14z" fill="#4d3b2a"/>' +
        '<circle cx="100" cy="40" r="14" fill="#e9dcc6"/>' +
        '<path d="M86 42c8 6 20 6 28 0l-4 10h-20z" fill="#b07c46"/>' +
        '<path d="M84 26c4-8 28-8 32 0l-2 8c-6-5-22-5-28 0z" fill="#33291f"/>' +
        '<rect x="66" y="108" width="68" height="8" rx="4" fill="#e0a458" opacity=".6"/>' +
        "</svg>"
      );
    },
    pastry: function (i) {
      return (
        '<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">' +
        '<rect width="200" height="150" fill="#332a22"/>' +
        '<path d="M60 96c-8-30 24-44 40-44s48 14 40 44c-4 16-24 22-40 22s-36-6-40-22z" fill="#c98d4e"/>' +
        '<path d="M70 88c4-20 22-28 30-28s26 8 30 28" fill="none" stroke="#8a5a2c" stroke-width="6" stroke-linecap="round"/>' +
        '<circle cx="100" cy="64" r="7" fill="#5d4630"/><circle cx="84" cy="80" r="5" fill="#5d4630"/><circle cx="118" cy="82" r="5" fill="#5d4630"/>' +
        '<rect x="0" y="116" width="200" height="34" fill="#241d17"/>' +
        "</svg>"
      );
    },
    event: function (i) {
      return (
        '<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">' +
        '<rect width="200" height="150" fill="#241d18"/>' +
        '<path d="M0 150V96l36-18 36 18 36-24 36 24 36-14v68z" fill="#3a322b"/>' +
        '<circle cx="100" cy="60" r="26" fill="none" stroke="#e0a458" stroke-width="5"/>' +
        '<circle cx="100" cy="60" r="12" fill="#e0a458"/>' +
        '<path d="M100 34v-12M100 86v12M74 60H62M126 60h12" stroke="#e0a458" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="46" cy="30" r="4" fill="#f2eae0" opacity=".5"/><circle cx="160" cy="24" r="5" fill="#f2eae0" opacity=".4"/>' +
        "</svg>"
      );
    }
  };

  window.MOKKA_ART = {
    cup: cup,
    slideBG: slideBG,
    tile: function (kind) {
      return (TILES[kind] || TILES.latte)();
    }
  };
})();
