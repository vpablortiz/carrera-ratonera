/* La Carrera Ratonera · lógica e ilustraciones.
   No hace falta tocar este archivo: el contenido está en datos.js. */
(function () {
  "use strict";

  var C = window.CARRERA;
  var NS = 'xmlns="http://www.w3.org/2000/svg"';
  var TINTA = "#2B2321";
  var T = 'stroke="' + TINTA + '" stroke-linecap="round" stroke-linejoin="round"';
  var S = T + ' stroke-width="2.2"';
  var ROJO = "#C8402E", ROJO2 = "#E0605A", QUESO = "#F2C14E", QUESO2 = "#E0A030";
  var PINO = "#2F5D4A", HOJA_V = "#4E8A5C", AZUL = "#3B6EA5", CREMA = "#FFF8EA";
  var MARCA = "[PROVISIONAL]";
  var reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(t) {
    return String(t == null ? "" : t)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function f(n) { return Math.round(n * 10) / 10; }
  function esProvisional(t) { return String(t || "").indexOf(MARCA) === 0; }
  function sinMarca(t) { return String(t || "").replace(MARCA, "").trim(); }

  /* =========================================================
     EL RATÓN (personaje)
     Origen en los pies, mira de frente. Unos 130 de alto.
     ========================================================= */
  function raton(o) {
    var piel = o.piel || "#BFB2A5";
    var vientre = "#EAE0D3";
    var rosa = "#F2B0A6";
    var buf = o.bufanda || ROJO;
    var s = "";

    // cola
    s += '<path class="cola" d="M14 -10 C38 -6 46 -28 34 -36 C25 -42 18 -31 27 -27" fill="none" stroke="#D49A90" stroke-width="3.4" stroke-linecap="round"/>';
    // pies
    s += '<ellipse cx="-11" cy="-3.5" rx="9.5" ry="4.4" fill="' + rosa + '" ' + T + ' stroke-width="2"/>';
    s += '<ellipse cx="11" cy="-3.5" rx="9.5" ry="4.4" fill="' + rosa + '" ' + T + ' stroke-width="2"/>';
    // cuerpo y barriga
    s += '<path d="M-23 -8 C-27 -38 -16 -60 0 -60 C16 -60 27 -38 23 -8 C14 -2 -14 -2 -23 -8 Z" fill="' + piel + '" ' + S + "/>";
    s += '<path d="M-14 -10 C-17 -32 -9 -47 0 -47 C9 -47 17 -32 14 -10 C8 -6 -8 -6 -14 -10 Z" fill="' + vientre + '"/>';
    // dorsal en el pecho
    if (o.dorsal) {
      s += '<g transform="rotate(-4 0 -28)">' +
        '<rect x="-12.5" y="-39" width="25" height="20" rx="2" fill="#FFFDF6" ' + T + ' stroke-width="1.6"/>' +
        '<path d="M-12.5 -35 V-37 Q-12.5 -39 -10.5 -39 H10.5 Q12.5 -39 12.5 -37 V-35 Z" fill="' + ROJO + '"/>' +
        '<text x="0" y="-22.5" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="800" font-size="12.5" fill="' + TINTA + '">' + esc(o.dorsal) + "</text>" +
        "</g>";
    }
    // bufanda
    s += '<path d="M12 -50 L16 -31 L23 -33 L19 -51 Z" fill="' + buf + '" ' + S + ' stroke-width="1.8"/>';
    s += '<path d="M-21 -57 Q0 -49 21 -57 L21 -50 Q0 -42 -21 -50 Z" fill="' + buf + '" ' + S + ' stroke-width="1.8"/>';
    s += '<path d="M-12 -52 L-12 -46 M-4 -50 L-4 -44 M4 -50 L4 -44 M12 -52 L12 -46" stroke="#FFF4DF" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>';
    // brazos
    s += '<ellipse cx="-22" cy="-33" rx="5" ry="10" transform="rotate(18 -22 -33)" fill="' + piel + '" ' + T + ' stroke-width="2"/>';
    if (o.bandera) {
      s += '<path d="M29 -62 L56 -130" stroke="#7A4A31" stroke-width="2.8" stroke-linecap="round"/>';
      s += '<g transform="translate(56 -130)"><g class="tela">' +
        '<rect x="0" y="0" width="30" height="20" fill="' + CREMA + '" ' + T + ' stroke-width="1.8"/>' +
        '<path d="M0 0h7.5v6.67H0z M15 0h7.5v6.67H15z M7.5 6.67h7.5v6.66H7.5z M22.5 6.67H30v6.66h-7.5z M0 13.33h7.5V20H0z M15 13.33h7.5V20H15z" fill="' + TINTA + '"/>' +
        "</g></g>";
      s += '<ellipse cx="25" cy="-55" rx="5" ry="11" transform="rotate(-28 25 -55)" fill="' + piel + '" ' + T + ' stroke-width="2"/>';
    } else {
      s += '<ellipse cx="22" cy="-33" rx="5" ry="10" transform="rotate(-18 22 -33)" fill="' + piel + '" ' + T + ' stroke-width="2"/>';
    }
    // orejas
    s += '<g class="oreja oreja-i"><circle cx="-25" cy="-104" r="17" fill="' + piel + '" ' + S + '/><circle cx="-25" cy="-103" r="10.5" fill="' + rosa + '"/></g>';
    s += '<g class="oreja oreja-d"><circle cx="25" cy="-104" r="17" fill="' + piel + '" ' + S + '/><circle cx="25" cy="-103" r="10.5" fill="' + rosa + '"/></g>';
    // cabeza
    s += '<path d="M-29 -86 C-29 -108 29 -108 29 -86 C29 -70 13 -59 0 -57 C-13 -59 -29 -70 -29 -86 Z" fill="' + piel + '" ' + S + "/>";
    s += '<path d="M-4 -104 Q-1 -112 1 -104 Q4 -110 7 -103" fill="none" ' + T + ' stroke-width="1.8"/>';
    // cara
    s += '<g class="ojos"><ellipse cx="-10" cy="-85" rx="3.4" ry="4.4" fill="' + TINTA + '"/><ellipse cx="10" cy="-85" rx="3.4" ry="4.4" fill="' + TINTA + '"/>' +
      '<circle cx="-9" cy="-87" r="1.2" fill="#fff"/><circle cx="11" cy="-87" r="1.2" fill="#fff"/></g>';
    s += '<circle cx="-17" cy="-73" r="5" fill="' + rosa + '" opacity=".7"/><circle cx="17" cy="-73" r="5" fill="' + rosa + '" opacity=".7"/>';
    s += '<g class="bigotes" stroke="' + TINTA + '" stroke-width="1.2" stroke-linecap="round" opacity=".55">' +
      '<path d="M-8 -67 L-36 -72 M-8 -65 L-37 -63 M-8 -63 L-33 -55 M8 -67 L36 -72 M8 -65 L37 -63 M8 -63 L33 -55"/></g>';
    s += '<ellipse cx="0" cy="-68" rx="4.6" ry="3.6" fill="#E07A72" ' + T + ' stroke-width="1.4"/>';
    s += '<path d="M-4.5 -62.5 Q-2 -59.5 0 -62.5 Q2 -59.5 4.5 -62.5" fill="none" ' + T + ' stroke-width="1.4"/>';
    return s;
  }

  // Cabeza pequeña para el retrato (origen en la barbilla)
  function cabecita(piel, buf) {
    return '<path d="M-10 2 Q0 7 10 2 L10 6 Q0 11 -10 6 Z" fill="' + buf + '" ' + T + ' stroke-width="1"/>' +
      '<circle cx="-10" cy="-21" r="7.5" fill="' + piel + '" ' + T + ' stroke-width="1.3"/><circle cx="-10" cy="-20.5" r="4.4" fill="#F2B0A6"/>' +
      '<circle cx="10" cy="-21" r="7.5" fill="' + piel + '" ' + T + ' stroke-width="1.3"/><circle cx="10" cy="-20.5" r="4.4" fill="#F2B0A6"/>' +
      '<path d="M-13 -12 C-13 -22 13 -22 13 -12 C13 -5 6 0 0 1 C-6 0 -13 -5 -13 -12 Z" fill="' + piel + '" ' + T + ' stroke-width="1.3"/>' +
      '<circle cx="-4.5" cy="-12" r="1.5" fill="' + TINTA + '"/><circle cx="4.5" cy="-12" r="1.5" fill="' + TINTA + '"/>' +
      '<circle cx="0" cy="-6" r="1.9" fill="#E07A72"/>' +
      '<circle cx="-8" cy="-7" r="2.2" fill="#F2B0A6" opacity=".7"/><circle cx="8" cy="-7" r="2.2" fill="#F2B0A6" opacity=".7"/>';
  }

  /* =========================================================
     ICONOS DE ETAPA (64 × 64)
     ========================================================= */
  function flor(cx, cy, color) {
    var p = "";
    for (var i = 0; i < 5; i++) {
      var a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      p += '<circle cx="' + f(cx + Math.cos(a) * 4.6) + '" cy="' + f(cy + Math.sin(a) * 4.6) + '" r="4.3" fill="' + color + '" ' + T + ' stroke-width="1.5"/>';
    }
    return p + '<circle cx="' + cx + '" cy="' + cy + '" r="2.8" fill="' + QUESO + '" ' + T + ' stroke-width="1.4"/>';
  }

  function bombillita(x, y, c) {
    return '<rect x="' + f(x - 1.6) + '" y="' + f(y) + '" width="3.2" height="3" fill="' + TINTA + '"/>' +
      '<ellipse cx="' + f(x) + '" cy="' + f(y + 7) + '" rx="3.2" ry="4.4" fill="' + c + '" ' + T + ' stroke-width="1.4"/>';
  }

  var ICONOS = {
    zapatilla:
      '<path d="M6 42 L7 29 Q8 23 14 22 L23 20 Q27 19 29 22 L35 30 L49 33 Q58 35 58 41 L58 43 Z" fill="' + ROJO + '" ' + S + "/>" +
      '<path d="M5 43 H59 Q59 50 52 50 H11 Q5 50 5 43 Z" fill="' + CREMA + '" ' + S + "/>" +
      '<path d="M20 26 L27 24.5 M22 30 L30 28 M37 39 Q45 35 53 38" stroke="' + CREMA + '" stroke-width="2.2" stroke-linecap="round" fill="none"/>' +
      '<path d="M10 54 H22 M28 56 H44" stroke="' + TINTA + '" stroke-width="1.6" stroke-linecap="round" opacity=".35"/>',
    regalo:
      '<rect x="13" y="30" width="38" height="25" rx="2" fill="' + ROJO + '" ' + S + "/>" +
      '<rect x="10" y="22" width="44" height="10" rx="2" fill="' + ROJO2 + '" ' + S + "/>" +
      '<rect x="29" y="22" width="6" height="33" fill="' + QUESO + '" ' + S + ' stroke-width="1.8"/>' +
      '<path d="M32 22 C23 11 12 15 19 21 C22 23 27 23 32 22 Z" fill="' + QUESO + '" ' + S + "/>" +
      '<path d="M32 22 C41 11 52 15 45 21 C42 23 37 23 32 22 Z" fill="' + QUESO + '" ' + S + "/>",
    cafe:
      '<ellipse cx="30" cy="52" rx="23" ry="4.5" fill="' + CREMA + '" ' + S + "/>" +
      '<path d="M48 31 Q58 31 57 39 Q56 46 46 44" fill="none" ' + S + "/>" +
      '<path d="M12 27 H48 V38 Q48 50 30 50 Q12 50 12 38 Z" fill="' + CREMA + '" ' + S + "/>" +
      '<ellipse cx="30" cy="27" rx="18" ry="3" fill="#7A4A31" ' + S + "/>" +
      '<path d="M14 38 H46" stroke="' + ROJO + '" stroke-width="2.4"/>' +
      '<path d="M24 19 Q20 15 24 11 Q28 7 24 3 M35 19 Q31 15 35 11 Q39 7 35 3" fill="none" ' + T + ' stroke-width="1.8" opacity=".5"/>',
    banera:
      '<path d="M14 50 L11 57 M50 50 L53 57" fill="none" ' + S + "/>" +
      '<path d="M7 33 H57 V38 Q57 50 45 50 H19 Q7 50 7 38 Z" fill="' + CREMA + '" ' + S + "/>" +
      '<rect x="4" y="30" width="56" height="5" rx="2.5" fill="' + CREMA + '" ' + S + "/>" +
      '<circle cx="15" cy="26" r="5" fill="#D6E7F0" ' + T + ' stroke-width="1.6"/>' +
      '<circle cx="24" cy="23" r="6" fill="#D6E7F0" ' + T + ' stroke-width="1.6"/>' +
      '<circle cx="34" cy="25.5" r="5" fill="#D6E7F0" ' + T + ' stroke-width="1.6"/>' +
      '<circle cx="43" cy="22" r="6" fill="#D6E7F0" ' + T + ' stroke-width="1.6"/>' +
      '<circle cx="51" cy="26.5" r="4" fill="#D6E7F0" ' + T + ' stroke-width="1.6"/>' +
      '<path d="M32 14 C32 14 24.5 9.5 24.5 5.2 C24.5 1.5 30 1 32 4.8 C34 1 39.5 1.5 39.5 5.2 C39.5 9.5 32 14 32 14 Z" fill="' + ROJO2 + '" ' + S + ' stroke-width="1.8"/>',
    corona:
      '<path d="M10 45 L8 20 L21 31 L32 14 L43 31 L56 20 L54 45 Z" fill="' + QUESO + '" ' + S + "/>" +
      '<rect x="9" y="43" width="46" height="9" rx="2" fill="' + QUESO2 + '" ' + S + "/>" +
      '<circle cx="32" cy="47.5" r="2.8" fill="' + ROJO + '"/><circle cx="20" cy="47.5" r="2.1" fill="' + PINO + '"/><circle cx="44" cy="47.5" r="2.1" fill="' + PINO + '"/>' +
      '<circle cx="8" cy="19" r="2.8" fill="' + ROJO + '" ' + T + ' stroke-width="1.5"/><circle cx="32" cy="12.5" r="2.8" fill="' + ROJO + '" ' + T + ' stroke-width="1.5"/><circle cx="56" cy="19" r="2.8" fill="' + ROJO + '" ' + T + ' stroke-width="1.5"/>',
    pasta:
      '<path d="M47 3 V21 M43 3 V12 Q43 16 47 16 Q51 16 51 12 V3" fill="none" ' + S + "/>" +
      '<path d="M11 32 Q13 22 23 22 Q27 16 35 18 Q45 17 50 25 Q54 28 53 32 Z" fill="' + QUESO + '" ' + S + "/>" +
      '<path d="M17 28 q4 -4 8 0 t8 0 t8 0" fill="none" stroke="#B9801A" stroke-width="1.8" stroke-linecap="round"/>' +
      '<circle cx="36" cy="22" r="4" fill="' + ROJO + '" ' + T + ' stroke-width="1.6"/>' +
      '<path d="M24 21 q-7 -6 -2 -11 q6 3 2 11 Z" fill="' + HOJA_V + '" ' + T + ' stroke-width="1.5"/>' +
      '<path d="M6 32 H58 Q56 52 32 52 Q8 52 6 32 Z" fill="' + CREMA + '" ' + S + "/>" +
      '<path d="M10 38 Q32 43 54 38" fill="none" stroke="' + AZUL + '" stroke-width="2.4" stroke-linecap="round"/>',
    flores:
      '<path d="M32 42 V21 M32 42 Q24 32 18 23 M32 42 Q40 32 46 23" fill="none" stroke="' + PINO + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M32 34 q-9 -2 -9 -9 q9 0 9 9 Z" fill="' + HOJA_V + '" ' + T + ' stroke-width="1.5"/>' +
      flor(18, 21, ROJO2) + flor(32, 16, "#F4B8C8") + flor(46, 21, CREMA) +
      '<path d="M21 41 H43 L40 56 Q32 60 24 56 Z" fill="' + AZUL + '" ' + S + "/>" +
      '<path d="M23 47 H41" stroke="' + CREMA + '" stroke-width="1.8" opacity=".7"/>',
    libros:
      '<rect x="10" y="44" width="44" height="10" rx="1.5" fill="' + PINO + '" ' + S + "/>" +
      '<rect x="14" y="34" width="38" height="10" rx="1.5" fill="' + ROJO + '" ' + S + "/>" +
      '<rect x="8" y="24" width="40" height="10" rx="1.5" fill="' + AZUL + '" ' + S + "/>" +
      '<path d="M16 49 H25 M20 39 H30 M13 29 H21" stroke="' + CREMA + '" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M40 34 V41 L42 39 L44 41 V34" fill="' + QUESO + '" ' + T + ' stroke-width="1.3"/>' +
      '<circle cx="24" cy="16" r="4.6" fill="#BFB2A5" ' + T + ' stroke-width="1.6"/><circle cx="36" cy="16" r="4.6" fill="#BFB2A5" ' + T + ' stroke-width="1.6"/>' +
      '<path d="M23 24 Q23 14 30 14 Q37 14 37 24 Z" fill="#BFB2A5" ' + T + ' stroke-width="1.6"/>' +
      '<circle cx="27.5" cy="19.5" r="1.3" fill="' + TINTA + '"/><circle cx="32.5" cy="19.5" r="1.3" fill="' + TINTA + '"/>',
    luces:
      '<path d="M4 14 Q32 38 60 14" fill="none" ' + T + ' stroke-width="1.6"/>' +
      bombillita(12.4, 20.1, ROJO2) + bombillita(23.6, 24.9, QUESO) + bombillita(32, 26, "#8FD9B0") + bombillita(40.4, 24.9, ROJO2) + bombillita(51.6, 20.1, QUESO) +
      '<path d="M4 40 Q32 60 60 40" fill="none" ' + T + ' stroke-width="1.6"/>' +
      bombillita(15, 45.5, "#8FD9B0") + bombillita(32, 49, ROJO2) + bombillita(49, 45.5, QUESO) +
      '<path d="M32 2 L33.6 6.4 L38 8 L33.6 9.6 L32 14 L30.4 9.6 L26 8 L30.4 6.4 Z" fill="' + QUESO + '" ' + T + ' stroke-width="1.3"/>',
    meta:
      '<path d="M17 3 H28 L36 25 H25 Z" fill="' + ROJO + '" ' + S + ' stroke-width="1.8"/>' +
      '<path d="M47 3 H36 L28 25 H39 Z" fill="' + ROJO2 + '" ' + S + ' stroke-width="1.8"/>' +
      '<circle cx="32" cy="41" r="17" fill="' + QUESO + '" ' + S + "/>" +
      '<circle cx="25" cy="35" r="3" fill="' + QUESO2 + '"/><circle cx="39" cy="47" r="3.6" fill="' + QUESO2 + '"/><circle cx="37" cy="33" r="2" fill="' + QUESO2 + '"/><circle cx="25.5" cy="48" r="1.8" fill="' + QUESO2 + '"/>' +
      '<path d="M28 41 l3 3 l6 -7" fill="none" ' + T + ' stroke-width="2.4"/>',
  };

  function icono(nombre) {
    return '<svg viewBox="0 0 64 64" aria-hidden="true" ' + NS + ">" + (ICONOS[nombre] || ICONOS.meta) + "</svg>";
  }

  function imperdible(clase) {
    return '<svg class="imperdible ' + clase + '" viewBox="0 0 64 18" aria-hidden="true" ' + NS + ">" +
      '<g fill="none" stroke="#9AA3AB" stroke-width="2.2" stroke-linecap="round"><path d="M11 5H50"/><path d="M11 13H46"/><circle cx="8" cy="9" r="4.6"/></g>' +
      '<rect x="45" y="2" width="16" height="11" rx="3.5" fill="#C5CBD1"/></svg>';
  }

  /* =========================================================
     GUIRNALDA
     ========================================================= */
  function guirnalda(clase) {
    var colores = [QUESO, "#FFF1CF", ROJO2, "#8FD9B0", "#FFB067"];
    var tramos = [
      [[-10, 12], [60, 76], [130, 28]],
      [[130, 28], [200, 82], [270, 28]],
      [[270, 28], [340, 76], [410, 12]],
    ];
    var b = "", n = 0;
    tramos.forEach(function (t) {
      [0.17, 0.34, 0.5, 0.66, 0.83].forEach(function (u) {
        var x = (1 - u) * (1 - u) * t[0][0] + 2 * (1 - u) * u * t[1][0] + u * u * t[2][0];
        var y = (1 - u) * (1 - u) * t[0][1] + 2 * (1 - u) * u * t[1][1] + u * u * t[2][1];
        var c = colores[n % colores.length];
        b += '<g class="bombilla" style="--i:' + n + '">' +
          '<circle class="halo" cx="' + f(x) + '" cy="' + f(y + 10) + '" r="15" fill="' + c + '"/>' +
          '<rect x="' + f(x - 2.4) + '" y="' + f(y) + '" width="4.8" height="5" rx="1" fill="#2A1A12"/>' +
          '<ellipse cx="' + f(x) + '" cy="' + f(y + 11) + '" rx="4.2" ry="6.2" fill="#4A3D33"/>' +
          '<ellipse class="cristal" cx="' + f(x) + '" cy="' + f(y + 11) + '" rx="4.2" ry="6.2" fill="' + c + '"/>' +
          '<ellipse cx="' + f(x - 1.4) + '" cy="' + f(y + 8.5) + '" rx="1.1" ry="2" fill="#fff" opacity=".55"/>' +
          "</g>";
        n++;
      });
    });
    function rama(x, y) {
      var r = "";
      for (var i = 0; i < 9; i++) {
        var a = -Math.PI + (i / 8) * Math.PI;
        r += "M" + x + " " + y + " l" + f(Math.cos(a) * 16) + " " + f(Math.sin(a) * 9 + 6);
      }
      return '<path d="' + r + '" stroke="' + PINO + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="' + r + '" stroke="' + HOJA_V + '" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>' +
        '<path d="M' + x + " " + (y + 2) + " c-9 -9 -17 -1 -9 3 c4 2 7 0 9 -3 c2 3 5 5 9 3 c8 -4 0 -12 -9 -3 Z M" + (x - 1) + " " + (y + 3) + " l-6 12 l4 -1 l2 4 l2 -11 M" + (x + 1) + " " + (y + 3) + ' l6 12 l-4 -1 l-2 4 l-2 -11" fill="' + ROJO + '" stroke="#7E1F12" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<circle cx="' + x + '" cy="' + (y + 2) + '" r="2.6" fill="' + ROJO2 + '" stroke="#7E1F12" stroke-width="1.2"/>';
    }
    return '<svg class="' + clase + '" viewBox="0 0 400 110" preserveAspectRatio="xMidYMin slice" aria-hidden="true" ' + NS + ">" +
      '<path d="M-10 12 Q60 76 130 28 Q200 82 270 28 Q340 76 410 12" fill="none" stroke="#120A06" stroke-width="1.8"/>' +
      b + rama(130, 26) + rama(270, 26) +
      "</svg>";
  }

  /* =========================================================
     ESCENA DE ENTRADA
     ========================================================= */
  function sala() {
    var chispas = "";
    for (var i = 0; i < 9; i++) {
      chispas += '<circle class="chispa" style="--i:' + i + '" cx="' + (168 + ((i * 37) % 64)) + '" cy="' + (372 - (i % 3) * 8) + '" r="' + (1.2 + (i % 3) * 0.6) + '" fill="#FFE7A8"/>';
    }
    var tablas = "";
    [418, 452, 492].forEach(function (y) {
      tablas += '<path d="M0 ' + y + " H400" + '" stroke="#2A170E" stroke-width="2" opacity=".55"/>';
    });
    [[60, 392, 418], [250, 392, 418], [150, 418, 452], [330, 418, 452], [90, 452, 492], [280, 452, 492], [190, 492, 520]].forEach(function (j) {
      tablas += '<path d="M' + j[0] + " " + j[1] + " V" + j[2] + '" stroke="#2A170E" stroke-width="1.6" opacity=".45"/>';
    });

    return '<svg class="sala" viewBox="0 0 400 520" aria-hidden="true" ' + NS + ">" +
      "<defs>" +
        '<radialGradient id="g-hueco" cx="50%" cy="78%" r="75%"><stop offset="0" stop-color="#FFF0C2"/><stop offset=".45" stop-color="#F6B14A"/><stop offset="1" stop-color="#7A3510"/></radialGradient>' +
        '<radialGradient id="g-suelo" cx="50%" cy="0%" r="60%"><stop offset="0" stop-color="#FFC35A" stop-opacity=".55"/><stop offset="1" stop-color="#FFC35A" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="g-sombra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>' +
        '<clipPath id="c-hueco"><path d="M138 393 V324 A62 62 0 0 1 262 324 V393 Z"/></clipPath>' +
      "</defs>" +

      // Calendario en la pared
      '<g class="calendario" transform="translate(64 178) rotate(-6)">' +
        '<path d="M0 -50 L-17 -36 M0 -50 L17 -36" stroke="#C9B48F" stroke-width="1.2"/>' +
        '<circle cx="0" cy="-50" r="2.6" fill="#8B8F94"/>' +
        '<rect x="-30" y="-36" width="60" height="74" rx="3" fill="#FFFBF1" ' + S + ' stroke-width="1.8"/>' +
        '<path d="M-30 -20 V-33 Q-30 -36 -27 -36 H27 Q30 -36 30 -33 V-20 Z" fill="' + ROJO + '" ' + S + ' stroke-width="1.8"/>' +
        '<text x="0" y="-24" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="700" font-size="10" letter-spacing="2.5" fill="#FFF4DF">DIC</text>' +
        '<text x="0" y="20" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="800" font-size="32" fill="' + TINTA + '">28</text>' +
        '<path d="M-24 9 C-25 -13 22 -14 24 7 C26 28 -19 31 -23 13 C-24 7 -20 -1 -14 -4" fill="none" stroke="' + ROJO + '" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M22 -9 C22 -9 17 -12 17 -15 C17 -17.5 21 -18 22 -15.5 C23 -18 27 -17.5 27 -15 C27 -12 22 -9 22 -9 Z" fill="' + ROJO2 + '"/>' +
      "</g>" +

      // Retrato de los dos ratones
      '<g class="retrato" transform="translate(200 186)">' +
        '<path d="M0 -78 L-24 -40 M0 -78 L24 -40" stroke="#C9B48F" stroke-width="1.2"/>' +
        '<circle cx="0" cy="-78" r="2.6" fill="#8B8F94"/>' +
        '<ellipse cx="0" cy="0" rx="38" ry="46" fill="#C99A3A" ' + S + ' stroke-width="1.8"/>' +
        '<ellipse cx="0" cy="0" rx="31" ry="39" fill="#E9BE5C" stroke="#9A6E1E" stroke-width="1.2"/>' +
        '<ellipse cx="0" cy="0" rx="27" ry="35" fill="#F5E6C8" ' + S + ' stroke-width="1.6"/>' +
        '<g transform="translate(-10 14) rotate(8)">' + cabecita("#BFB2A5", ROJO) + "</g>" +
        '<g transform="translate(11 14) rotate(-8)">' + cabecita("#A99A8C", PINO) + "</g>" +
        '<path d="M0 -20 C0 -20 -5 -23 -5 -26 C-5 -28.5 -1 -29 0 -26.5 C1 -29 5 -28.5 5 -26 C5 -23 0 -20 0 -20 Z" fill="' + ROJO2 + '"/>' +
      "</g>" +

      // Medalla colgada
      '<g class="medalla-pared" transform="translate(338 122)">' +
        '<g class="balanceo">' +
          '<path d="M0 0 L17 44 L6 48 L-5 10 Z" fill="' + ROJO2 + '" ' + S + ' stroke-width="1.5"/>' +
          '<path d="M0 0 L-17 44 L-6 48 L5 10 Z" fill="' + ROJO + '" ' + S + ' stroke-width="1.5"/>' +
          '<path d="M-11 30 L-4 32 M11 30 L4 32" stroke="' + CREMA + '" stroke-width="1.4" opacity=".6"/>' +
          '<circle cx="0" cy="62" r="17" fill="' + QUESO + '" ' + S + "/>" +
          '<circle cx="-6" cy="56" r="3" fill="' + QUESO2 + '"/><circle cx="7" cy="68" r="3.6" fill="' + QUESO2 + '"/><circle cx="5" cy="53" r="1.8" fill="' + QUESO2 + '"/><circle cx="-6" cy="69" r="1.7" fill="' + QUESO2 + '"/>' +
        "</g>" +
        '<circle cx="0" cy="0" r="2.6" fill="#8B8F94"/>' +
      "</g>" +

      // Zócalo y suelo
      '<rect x="0" y="326" width="400" height="66" fill="#5B3524"/>' +
      '<rect x="0" y="326" width="400" height="8" fill="#7A4A31"/>' +
      '<path d="M0 334.5 H400" stroke="#2A170E" stroke-width="1.5" opacity=".6"/>' +
      '<path d="M0 326.5 H400" stroke="#9C6643" stroke-width="1"/>' +
      '<rect x="0" y="392" width="400" height="128" fill="#3E2418"/>' +
      tablas +
      '<rect x="0" y="392" width="400" height="20" fill="url(#g-sombra)"/>' +
      '<ellipse class="luz-suelo" cx="200" cy="394" rx="190" ry="70" fill="url(#g-suelo)"/>' +

      // Agujero de la madriguera
      '<path d="M132 393 V324 A68 68 0 0 1 268 324 V393 Z" fill="#2A170E"/>' +
      '<path d="M138 393 V324 A62 62 0 0 1 262 324 V393 Z" fill="#3A1A0A"/>' +
      '<path class="luz-hueco" d="M138 393 V324 A62 62 0 0 1 262 324 V393 Z" fill="url(#g-hueco)"/>' +
      '<path d="M138 393 V324 A62 62 0 0 1 262 324" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="10" clip-path="url(#c-hueco)"/>' +
      '<g clip-path="url(#c-hueco)"><g transform="translate(200 392)"><g class="ella">' + raton({ dorsal: C.dorsal, bufanda: ROJO }) + "</g></g></g>" +

      // Felpudo y línea de salida
      '<path d="M164 396 H236 L244 408 H156 Z" fill="' + ROJO + '" stroke="#5E160B" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<path d="M166 400 H234 L239 405 H161 Z" fill="none" stroke="#F2B0A6" stroke-width="1" stroke-dasharray="2 2" opacity=".8"/>' +
      '<path d="M18 436 H382" stroke="#F3E7D2" stroke-width="3" stroke-dasharray="14 9" stroke-linecap="round" opacity=".55"/>' +
      '<text x="34" y="424" font-family="Caveat, cursive" font-weight="700" font-size="19" fill="#F3E7D2" opacity=".6" transform="rotate(-2 34 424)">salida</text>' +
      chispas +

      // Él, juez de salida con la bandera
      '<g transform="translate(302 414) scale(.78)"><g class="el">' + raton({ piel: "#A99A8C", bufanda: PINO, bandera: true }) + "</g></g>" +
      "</svg>";
  }

  function intro() {
    var letras = "Ratonera".split("").map(function (l, i) {
      return '<span class="letra" style="--i:' + i + '">' + l + "</span>";
    }).join("");
    return (
      '<div class="pared-luz"></div>' +
      guirnalda("guirnalda") +
      '<header class="intro-titulo">' +
        '<p class="intro-ante">' + esc(C.edicion) + " · " + esc(C.ciudad) + "</p>" +
        '<h1><span class="t-la">La Carrera</span><span class="t-raton">' + letras + "</span></h1>" +
        '<svg class="cola-titulo" viewBox="0 0 300 40" aria-hidden="true" ' + NS + '><path d="M8 22 C50 6 80 34 124 20 S 200 4 236 20 C256 29 276 26 282 16 C287 8 278 3 272 9" fill="none" stroke="#E9A89F" stroke-width="3" stroke-linecap="round"/></svg>' +
        '<p class="intro-fecha">' + esc(C.fecha) + "</p>" +
      "</header>" +
      '<div class="zocalo-ext"></div><div class="suelo-ext"></div>' +
      sala() +
      '<button class="intro-boton" type="button">Entrar en la madriguera</button>' +
      '<div class="apagon"></div>'
    );
  }

  /* =========================================================
     PÁGINA PRINCIPAL
     ========================================================= */
  function dorsal() {
    var ultima = C.etapas[C.etapas.length - 1];
    return (
      '<div class="dorsal-zona">' +
        '<div class="dorsal-marco">' +
          '<span class="oreja-dorsal izq"></span><span class="oreja-dorsal der"></span>' +
          '<div class="dorsal">' +
            '<div class="dorsal-banda">Carrera Ratonera <span>·</span> ' + esc(C.fechaCorta) + "</div>" +
            '<div class="dorsal-num">' + esc(C.dorsal) + "</div>" +
            '<div class="dorsal-nombre">' + esc(C.nombre) + "</div>" +
            '<div class="dorsal-pie">' +
              "<div><small>Salida</small><b>" + esc(C.etapas[0].hora) + "</b></div>" +
              "<div><small>Categoría</small><b>" + esc(C.categoria) + "</b></div>" +
              "<div><small>Meta</small><b>" + esc(ultima.hora) + "</b></div>" +
            "</div>" +
            imperdible("p1") + imperdible("p2") +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  /* =========================================================
     MAPA DE CARRERA
     El fondo (calles, parques y río) está dibujado a partir de
     coordenadas reales aproximadas; los puntos salen de datos.js.
     ========================================================= */
  var CIUDAD = {
    verdes: [
      // Retiro
      [[40.4203, -3.6884], [40.4224, -3.6788], [40.4182, -3.6757], [40.4112, -3.6768], [40.4086, -3.6813], [40.4096, -3.6880], [40.4140, -3.6903]],
      // Campo del Moro y Sabatini
      [[40.4222, -3.7142], [40.4226, -3.7176], [40.4182, -3.7212], [40.4140, -3.7203], [40.4142, -3.7160], [40.4176, -3.7158]],
      // Parque del Oeste
      [[40.4240, -3.7163], [40.4302, -3.7188], [40.4362, -3.7228], [40.4342, -3.7268], [40.4262, -3.7216], [40.4231, -3.7190]],
      // Jardín Botánico
      [[40.4122, -3.6921], [40.4121, -3.6896], [40.4093, -3.6894], [40.4094, -3.6920]],
    ],
    estanques: [[40.4180, -3.6846, 0.0011, 0.0007]],
    rio: [[40.4480, -3.7400], [40.4330, -3.7292], [40.4240, -3.7236], [40.4135, -3.7223], [40.4030, -3.7172], [40.3950, -3.7040]],
    calles: [
      { n: "Castellana", g: 1, p: [[40.4480, -3.6908], [40.4380, -3.6916], [40.4300, -3.6919], [40.4250, -3.6914], [40.4193, -3.6931], [40.4153, -3.6943], [40.4080, -3.6922]] },
      { n: "Gran Vía", g: 1, p: [[40.4235, -3.7122], [40.4215, -3.7085], [40.4200, -3.7058], [40.4201, -3.7020], [40.4197, -3.6990], [40.4190, -3.6967]] },
      { n: "Alcalá", g: 1, p: [[40.4169, -3.7035], [40.4181, -3.6990], [40.4190, -3.6967], [40.4193, -3.6931], [40.4200, -3.6887], [40.4232, -3.6790], [40.4262, -3.6718]] },
      { n: "Princesa", g: 1, p: [[40.4235, -3.7122], [40.4292, -3.7150], [40.4352, -3.7190], [40.4400, -3.7215]] },
      { n: "", g: 1, p: [[40.4302, -3.7160], [40.4300, -3.7100], [40.4290, -3.7040], [40.4285, -3.7015], [40.4276, -3.6960], [40.4252, -3.6905]] },
      { n: "Bravo Murillo", g: 1, p: [[40.4200, -3.7015], [40.4285, -3.7015], [40.4325, -3.7035], [40.4400, -3.7039], [40.4490, -3.7034]] },
      { n: "", g: 0, p: [[40.4392, -3.7175], [40.4386, -3.7100], [40.4383, -3.7040], [40.4385, -3.6960], [40.4384, -3.6912]] },
      { n: "", g: 0, p: [[40.4300, -3.7130], [40.4380, -3.7128], [40.4480, -3.7117]] },
      { n: "Mayor", g: 0, p: [[40.4155, -3.7140], [40.4155, -3.7095], [40.4162, -3.7065], [40.4169, -3.7035]] },
      { n: "", g: 0, p: [[40.4100, -3.7146], [40.4160, -3.7135], [40.4235, -3.7122]] },
      { n: "", g: 0, p: [[40.4169, -3.7035], [40.4178, -3.7090], [40.4182, -3.7118]] },
      { n: "", g: 0, p: [[40.4216, -3.7085], [40.4300, -3.7070], [40.4330, -3.7068]] },
      { n: "", g: 0, p: [[40.4206, -3.6870], [40.4320, -3.6868], [40.4440, -3.6858]] },
      { n: "", g: 0, p: [[40.4218, -3.6834], [40.4440, -3.6830]] },
      { n: "", g: 0, p: [[40.4252, -3.6905], [40.4250, -3.6740]] },
      { n: "", g: 0, p: [[40.4153, -3.6943], [40.4146, -3.7000], [40.4145, -3.7060]] },
    ],
  };

  function mapaCarrera() {
    var W = 340, PAD = 26, PAD_T = 30, PAD_B = 46, ALTO_MAX = 470, DUR = 6.5;

    // 1. Puntos de las etapas y recorrido completo, en orden.
    //    Una etapa con mapaRecuadro se dibuja en un recuadro aparte.
    var marcas = [], ruta = [], luces = null, ultimo = null, recuadro = null;
    C.etapas.forEach(function (e, i) {
      var p = e.mapaPunto;
      if (e.mapaRecuadro) {
        ruta.push({ fuera: true });
        recuadro = { nombre: e.mapaRecuadro, i: i };
        marcas.push({ i: i, e: e, fuera: true, ri: ruta.length - 1, p: {} });
        return;
      }
      var propio = p && p.length >= 2 && typeof p[0] === "number" && typeof p[1] === "number";
      if (propio) {
        ultimo = { lat: p[0], lon: p[1], prov: p[2] === "PROVISIONAL" };
        if (e.mapaRecorrido && e.mapaRecorrido.length > 1) {
          var ini = ruta.length, mejor = 0, dmin = 1e9;
          e.mapaRecorrido.forEach(function (q, j) {
            ruta.push({ lat: q[0], lon: q[1] });
            var dd = Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]);
            if (dd < dmin) { dmin = dd; mejor = j; }
          });
          luces = [ini, ruta.length - 1];
          ultimo.ri = ini + mejor;
        } else {
          ruta.push(ultimo);
          ultimo.ri = ruta.length - 1;
        }
      }
      if (ultimo) marcas.push({ i: i, e: e, p: ultimo, ri: ultimo.ri, junto: !propio });
    });
    var dentro = ruta.filter(function (r) { return !r.fuera; });
    if (dentro.length < 2) return "";

    // 2. Proyección: grados a unidades del dibujo
    var lat0 = dentro.reduce(function (a, r) { return a + r.lat; }, 0) / dentro.length;
    var kx = Math.cos((lat0 * Math.PI) / 180);
    var xs = dentro.map(function (r) { return r.lon * kx; }), ys = dentro.map(function (r) { return -r.lat; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs);
    var y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var s = Math.min((W - 2 * PAD) / (x1 - x0 || 1e-3), (ALTO_MAX - PAD_T - PAD_B) / (y1 - y0 || 1e-3));
    var H = Math.round((y1 - y0) * s + PAD_T + PAD_B);
    var ox = (W - (x1 - x0) * s) / 2;
    function P(lat, lon) { return [ox + (lon * kx - x0) * s, PAD_T + (-lat - y0) * s]; }
    function pts(lista) { return lista.map(function (q) { var a = P(q[0], q[1]); return f(a[0]) + " " + f(a[1]); }); }
    var pxKm = s / 111.32;

    // 2b. Recuadro para la etapa lejana, arriba, donde menos estorbe
    var BW = 92, BH = 64, caja = null;
    if (recuadro) {
      var fijos = dentro.map(function (r) { return P(r.lat, r.lon); });
      for (var bx = BW / 2 + 8; bx <= W - BW / 2 - 8; bx += 4) {
        var dmin2 = 1e9;
        fijos.forEach(function (q) {
          var ddx = Math.max(bx - BW / 2 - q[0], 0, q[0] - bx - BW / 2);
          var ddy = Math.max(8 - q[1], 0, q[1] - 8 - BH);
          dmin2 = Math.min(dmin2, Math.hypot(ddx, ddy));
        });
        if (!caja || dmin2 > caja.d) caja = { x: bx, y: 8, d: dmin2 };
      }
    }

    // 3. Curva suave por todos los puntos (Catmull-Rom → Bézier).
    //    El recuadro tiene dos puertas: se entra por una y se sale por la otra.
    var nodos = [], qIdx = [];
    ruta.forEach(function (r, k) {
      if (r.fuera) {
        var previo = nodos.length ? nodos[nodos.length - 1].q : [W, 0];
        var porDer = previo[0] > caja.x;
        var yb = caja.y + BH;
        var ent = [caja.x + (porDer ? 16 : -16), yb], sal = [caja.x + (porDer ? -16 : 16), yb];
        qIdx[k] = nodos.length;
        nodos.push({ q: ent, tan: [0, 40] });
        nodos.push({ q: sal, tan: [0, 40], salto: true });
      } else {
        qIdx[k] = nodos.length;
        nodos.push({ q: P(r.lat, r.lon) });
      }
    });
    var Q = nodos.map(function (n) { return n.q; });
    var tramos = [], largos = [0];
    function bez(a, b, c, d, t) {
      var u = 1 - t;
      return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
              u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]];
    }
    var ctrl = [];
    for (var i = 0; i < Q.length - 1; i++) {
      var p0 = Q[i - 1] || Q[i], p1 = Q[i], p2 = Q[i + 1], p3 = Q[i + 2] || Q[i + 1];
      if (nodos[i + 1].salto) {
        ctrl.push(null);
        tramos.push(" M" + f(p2[0]) + " " + f(p2[1]));
        largos.push(largos[i]);
        continue;
      }
      var t1 = nodos[i].tan, t2 = nodos[i + 1].tan;
      var c1 = t1 ? [p1[0] + t1[0], p1[1] + t1[1]] : [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      var c2 = t2 ? [p2[0] + t2[0], p2[1] + t2[1]] : [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      ctrl.push([p1, c1, c2, p2]);
      tramos.push(" C" + f(c1[0]) + " " + f(c1[1]) + " " + f(c2[0]) + " " + f(c2[1]) + " " + f(p2[0]) + " " + f(p2[1]));
      var L = 0, prev = p1;
      for (var t = 0.05; t <= 1.0001; t += 0.05) {
        var q = bez(p1, c1, c2, p2, t);
        L += Math.hypot(q[0] - prev[0], q[1] - prev[1]);
        prev = q;
      }
      largos.push(largos[i] + L);
    }
    var total = largos[largos.length - 1] || 1;
    var dRuta = "M" + f(Q[0][0]) + " " + f(Q[0][1]) + tramos.join("");
    if (luces) luces = [qIdx[luces[0]], qIdx[luces[1]]];

    // 4. Distancia total (km), sin contar los tramos al recuadro
    function hav(a, b) {
      var R = 6371, r = Math.PI / 180;
      var dLa = (b.lat - a.lat) * r, dLo = (b.lon - a.lon) * r;
      var h = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
      return 2 * R * Math.asin(Math.sqrt(h));
    }
    var km = 0;
    for (var j = 1; j < ruta.length; j++) {
      if (!ruta[j - 1].fuera && !ruta[j].fuera) km += hav(ruta[j - 1], ruta[j]);
    }
    km = km * 1.25 + (Number(C.kmCorriendo) || 0);
    var kmTexto = C.distancia ? esc(C.distancia) : "≈ " + Math.round(km);

    // 5. Fondo: parques, río y calles
    var fondo = "";
    CIUDAD.verdes.forEach(function (v) {
      fondo += '<path class="m-verde" d="M' + pts(v).join(" L") + ' Z"/>';
    });
    CIUDAD.estanques.forEach(function (e) {
      var c = P(e[0], e[1]);
      fondo += '<ellipse class="m-agua" cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" rx="' + f(e[2] * kx * s) + '" ry="' + f(e[3] * s) + '"/>';
    });
    var dRio = "M" + pts(CIUDAD.rio).join(" L");
    fondo += '<path class="m-rio" d="' + dRio + '"/>';
    var nombres = "";
    CIUDAD.calles.forEach(function (c, k) {
      var d = "M" + pts(c.p).join(" L");
      fondo += '<path class="m-calle' + (c.g ? " grande" : "") + '" d="' + d + '"/>';
      if (c.n) {
        nombres += '<path id="m-c' + k + '" d="' + d + '" fill="none"/>' +
          '<text class="m-nombre-calle"><textPath href="#m-c' + k + '" startOffset="50%" text-anchor="middle">' + esc(c.n) + "</textPath></text>";
      }
    });
    // arboles del Retiro
    var arboles = "";
    [[40.4190, -3.6815], [40.4150, -3.6870], [40.4130, -3.6800], [40.4200, -3.6790], [40.4110, -3.6840], [40.4165, -3.6790]].forEach(function (a) {
      var c = P(a[0], a[1]);
      arboles += '<g class="m-arbol" transform="translate(' + f(c[0]) + " " + f(c[1]) + ')"><circle r="4.2"/><circle cx="3.4" cy="1.6" r="3.2"/><circle cx="-3.2" cy="1.8" r="3"/></g>';
    });

    // 6. Recuadro, marcas y bombillas
    var ocupados = [];
    var marcasSvg = "", cajaSvg = "";
    var vistos = {};
    if (caja) {
      var cx0 = caja.x - BW / 2, cy0 = caja.y;
      for (var oy = 0; oy <= BH; oy += BH / 2) {
        for (var oxx = 0; oxx <= BW; oxx += BW / 3) ocupados.push([cx0 + oxx, cy0 + oy]);
      }
      var mx = caja.x, my = cy0 + 40;
      cajaSvg = '<g class="m-caja">' +
        '<rect x="' + f(cx0) + '" y="' + cy0 + '" width="' + BW + '" height="' + BH + '" class="m-caja-fondo"/>' +
        '<rect x="' + f(cx0 + 3) + '" y="' + (cy0 + 3) + '" width="' + (BW - 6) + '" height="' + (BH - 6) + '" class="m-caja-filete"/>' +
        // colinas y la madriguera
        '<path d="M' + f(cx0 + 3) + " " + (cy0 + BH - 3) + " L" + f(cx0 + 3) + " " + (cy0 + 50) + " Q" + f(cx0 + 22) + " " + (cy0 + 38) + " " + f(mx - 10) + " " + (cy0 + 46) +
          " Q" + f(mx + 8) + " " + (cy0 + 30) + " " + f(mx + 30) + " " + (cy0 + 44) + " Q" + f(cx0 + BW - 10) + " " + (cy0 + 40) + " " + f(cx0 + BW - 3) + " " + (cy0 + 46) +
          " L" + f(cx0 + BW - 3) + " " + (cy0 + BH - 3) + ' Z" class="m-verde"/>' +
        '<g class="m-arbol" transform="translate(' + f(cx0 + 16) + " " + (cy0 + 46) + ') scale(.8)"><circle r="4.2"/><circle cx="3.4" cy="1.6" r="3.2"/><circle cx="-3.2" cy="1.8" r="3"/></g>' +
        '<g class="m-arbol" transform="translate(' + f(cx0 + BW - 16) + " " + (cy0 + 44) + ') scale(.7)"><circle r="4.2"/><circle cx="3.4" cy="1.6" r="3.2"/><circle cx="-3.2" cy="1.8" r="3"/></g>' +
        '<text x="' + f(mx) + '" y="' + (cy0 + 15) + '" class="m-caja-titulo">' + esc(recuadro.nombre) + "</text>" +
        "</g>";
    }
    marcas.forEach(function (m) {
      if (m.fuera) {
        var dF = (largos[qIdx[m.ri]] || 0) / total;
        marcasSvg += '<a href="#km-' + esc(m.e.km) + '" class="mp" data-f="' + dF.toFixed(4) + '" aria-label="Etapa ' + esc(m.e.km) + ": " + esc(m.e.titulo) + '">' +
          '<g transform="translate(' + f(caja.x) + " " + (caja.y + 38) + ')"><g class="mp-in">' +
            '<circle r="16.5" class="mp-toque"/><circle r="10.5" class="mp-disco"/>' +
            '<text y="4.2" class="mp-num">' + esc(m.e.km) + "</text></g></g></a>";
        return;
      }
      var c = P(m.p.lat, m.p.lon);
      var clave = f(c[0]) + "," + f(c[1]);
      var n = vistos[clave] || 0;
      vistos[clave] = n + 1;
      var x = c[0], y = c[1];
      var linea = "";
      if (m.junto) {
        var dx = 15 + 4 * (n - 1), dy = -13 - 4 * (n - 1);
        linea = '<path class="m-hilo" d="M' + f(x) + " " + f(y) + " L" + f(x + dx) + " " + f(y + dy) + '"/>';
        x += dx; y += dy;
      }
      ocupados.push([x, y]);
      var d = Math.min(1, (largos[qIdx[m.ri]] || 0) / total + (m.junto ? 0.04 : 0));
      var meta = m.i === C.etapas.length - 1, salida = m.i === 0;
      var clase = "mp" + (meta ? " meta" : "") + (salida ? " salida" : "") + (m.p.prov ? " prov" : "");
      var r = m.junto ? 8.5 : 10.5;
      marcasSvg += linea +
        '<a href="#km-' + esc(m.e.km) + '" class="' + clase + '" data-f="' + d.toFixed(4) + '" aria-label="Etapa ' + esc(m.e.km) + ": " + esc(m.e.titulo) + '">' +
        '<g transform="translate(' + f(x) + " " + f(y) + ')"><g class="mp-in">' +
          '<circle r="' + (r + 6) + '" class="mp-toque"/>' +
          '<circle r="' + r + '" class="mp-disco"/>' +
          '<text y="' + (m.junto ? 3.6 : 4.2) + '" class="mp-num' + (m.junto ? " peque" : "") + '">' + esc(m.e.km) + "</text>" +
          (m.p.prov ? '<g class="mp-duda" transform="translate(' + f(r * 0.8) + " " + f(-r * 0.8) + ')"><circle r="5.2"/><text y="2.6">?</text></g>' : "") +
        "</g></g></a>";
    });

    var bombillas = "", dLuces = "";
    if (luces) {
      dLuces = "M" + f(Q[luces[0]][0]) + " " + f(Q[luces[0]][1]) + tramos.slice(luces[0], luces[1]).join("");
      var paso = 7, acum = 0, sig = 0, cols = [QUESO, ROJO2, "#9FD3A8", QUESO, "#F6E7B0"], b = 0;
      for (var a = luces[0]; a < luces[1]; a++) {
        var cc = ctrl[a];
        if (!cc) continue;
        var prevb = cc[0];
        for (var tt = 0; tt <= 1.0001; tt += 0.02) {
          var qb = bez(cc[0], cc[1], cc[2], cc[3], tt);
          acum += Math.hypot(qb[0] - prevb[0], qb[1] - prevb[1]);
          prevb = qb;
          if (acum >= sig) {
            var frac = (largos[a] + (largos[a + 1] - largos[a]) * tt) / total;
            bombillas += '<circle class="m-bombilla" cx="' + f(qb[0]) + '" cy="' + f(qb[1]) + '" r="2.1" fill="' + cols[b % cols.length] + '" data-f="' + frac.toFixed(4) + '" style="--b:' + b + '"/>';
            sig += paso; b++;
          }
        }
      }
    }

    // 7. Rosa de los vientos y "aquí hay gatos" en las esquinas más libres
    var muestras = [];
    ctrl.forEach(function (cc) {
      if (!cc) return;
      for (var tm = 0; tm < 1; tm += 0.1) muestras.push(bez(cc[0], cc[1], cc[2], cc[3], tm));
    });
    function libre(e, extra) {
      var dmin = 1e9;
      ocupados.concat(extra || []).forEach(function (o) { dmin = Math.min(dmin, Math.hypot(o[0] - e[0], o[1] - e[1])); });
      muestras.forEach(function (o) { dmin = Math.min(dmin, Math.hypot(o[0] - e[0], o[1] - e[1]) + 6); });
      return dmin;
    }
    ocupados.push([22, H - 16], [46, H - 16], [70, H - 16]); // escala
    function mejorHueco(extra) {
      var mejor = null;
      for (var hy = PAD_T + 4; hy <= H - 30; hy += 6) {
        for (var hx = 32; hx <= W - 32; hx += 6) {
          var dh = Math.min(libre([hx, hy], extra), hx + 4, W - hx + 4, hy + 4, H - hy + 4);
          if (!mejor || dh > mejor.d) mejor = { x: hx, y: hy, d: dh };
        }
      }
      return mejor;
    }
    var esquinas = [];
    esquinas.push(mejorHueco([]));
    esquinas.push(mejorHueco([[esquinas[0].x, esquinas[0].y], [esquinas[0].x, esquinas[0].y - 12]]));
    esquinas[1].y -= 6; // el texto de los gatos va debajo del dibujo
    // rótulo de la ciudad en el hueco más amplio del interior
    var hueco = null;
    for (var gy = PAD_T + 30; gy < H - PAD_B - 20; gy += 10) {
      for (var gx = 70; gx <= W - 70; gx += 10) {
        var deco = [[esquinas[0].x, esquinas[0].y], [esquinas[1].x, esquinas[1].y + 10]];
        var dl = Math.min(libre([gx - 34, gy], deco), libre([gx, gy], deco), libre([gx + 34, gy], deco));
        if (!hueco || dl > hueco.d) hueco = { x: gx, y: gy, d: dl };
      }
    }
    var rotulo = hueco && hueco.d > 14
      ? '<text class="m-ciudad" x="' + hueco.x + '" y="' + (hueco.y + 7) + '">' + esc(C.ciudad) + "</text>"
      : "";
    var rosa = '<g class="m-rosa" transform="translate(' + esquinas[0].x + " " + esquinas[0].y + ')">' +
      '<circle r="15" fill="none" stroke="' + TINTA + '" stroke-width=".8" opacity=".5"/>' +
      '<path d="M0 -19 L4 0 L0 19 L-4 0 Z" fill="' + TINTA + '" opacity=".75"/>' +
      '<path d="M-19 0 L0 -3.4 L19 0 L0 3.4 Z" fill="' + TINTA + '" opacity=".4"/>' +
      '<path d="M0 -19 L4 0 L0 0 Z" fill="' + ROJO + '"/>' +
      '<circle r="2.4" fill="' + CREMA + '" stroke="' + TINTA + '" stroke-width=".8"/>' +
      '<circle cx="-4.4" cy="-24.4" r="2.6" fill="#BFB2A5" stroke="' + TINTA + '" stroke-width=".8"/><circle cx="4.4" cy="-24.4" r="2.6" fill="#BFB2A5" stroke="' + TINTA + '" stroke-width=".8"/>' +
      '<text y="-21" class="m-norte">N</text></g>';
    var g2 = esquinas[1];
    var gatos = '<g class="m-gatos" transform="translate(' + g2.x + " " + g2.y + ')">' +
      '<path d="M-9 4 L-9 -6 L-5 -2 L5 -2 L9 -6 L9 4 Q9 10 0 10 Q-9 10 -9 4 Z" fill="none" stroke="' + TINTA + '" stroke-width="1.1" stroke-linejoin="round"/>' +
      '<path d="M-4 3 L-2 3 M2 3 L4 3 M-1 6 L1 6 L0 7.2 Z M-13 5 L-6 6 M13 5 L6 6 M-13 8 L-6 7 M13 8 L6 7" stroke="' + TINTA + '" stroke-width=".9" fill="none" stroke-linecap="round"/>' +
      '<text y="22" class="m-gatos-txt">aquí hay gatos</text></g>';

    // 8. Escala (500 m)
    var esc500 = pxKm / 2, ex = 18, ey = H - 16;
    var escala = '<g class="m-escala" transform="translate(' + ex + " " + ey + ')">' +
      '<rect width="' + f(esc500 / 2) + '" height="4" fill="' + TINTA + '"/><rect x="' + f(esc500 / 2) + '" width="' + f(esc500 / 2) + '" height="4" fill="' + CREMA + '" stroke="' + TINTA + '" stroke-width=".8"/>' +
      '<text x="0" y="-4">0</text><text x="' + f(esc500) + '" y="-4" text-anchor="middle">500 m</text></g>';

    // 9. Ratón que recorre el mapa (visto desde arriba, mirando hacia +x)
    var ratonMapa = '<g class="m-raton"><g>' +
      '<path d="M-6 0 C-11 0 -12 5 -17 4 C-21 3 -22 -1 -25 0" fill="none" stroke="#D49A90" stroke-width="1.4" stroke-linecap="round"/>' +
      '<ellipse cx="-1" cy="0" rx="7" ry="4.6" fill="#BFB2A5" stroke="' + TINTA + '" stroke-width="1"/>' +
      '<circle cx="3.2" cy="-4" r="2.6" fill="#F2B0A6" stroke="' + TINTA + '" stroke-width=".9"/><circle cx="3.2" cy="4" r="2.6" fill="#F2B0A6" stroke="' + TINTA + '" stroke-width=".9"/>' +
      '<path d="M3 -3 Q10 -1.6 10.4 0 Q10 1.6 3 3 Z" fill="#BFB2A5" stroke="' + TINTA + '" stroke-width="1"/>' +
      '<circle cx="10.6" cy="0" r="1.1" fill="' + TINTA + '"/>' +
      "</g>" +
      "</g>";

    var svg = '<svg class="mapa-svg" data-dur="' + DUR + '" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Mapa del recorrido con las ' + C.etapas.length + ' etapas" ' + NS + ">" +
      "<defs>" +
        '<clipPath id="m-marco"><rect width="' + W + '" height="' + H + '"/></clipPath>' +
        '<mask id="m-mascara" maskUnits="userSpaceOnUse" x="0" y="0" width="' + W + '" height="' + H + '">' + dRuta.split(" M").map(function (sub, k) { return '<path class="m-trazo" d="' + (k ? "M" : "") + sub + '"/>'; }).join("") + '</mask>' +
      "</defs>" +
      '<g clip-path="url(#m-marco)">' + fondo + arboles + nombres + "</g>" + rotulo +
      '<path class="m-ruta-lapiz" d="' + dRuta + '"/>' +
      '<g mask="url(#m-mascara)"><path class="m-ruta" d="' + dRuta + '"/>' +
        (dLuces ? '<path class="m-ruta-luces" d="' + dLuces + '"/>' : "") + "</g>" +
      bombillas + rosa + gatos + escala + ratonMapa + cajaSvg + marcasSvg +
      "</svg>";

    var avituallamientos = C.etapas.filter(function (e) { return /cafe|pasta|flores|meta/.test(e.icono); }).length;

    return (
      '<section class="mapa-carrera revela" aria-labelledby="mapa-titulo">' +
        '<p class="mapa-cab" id="mapa-titulo">Mapa de carrera</p>' +
        '<div class="mapa-lienzo">' + svg +
                    '<div class="mapa-datos">' +
            "<div><small>Distancia</small><b>" + kmTexto + " <i>km</i></b></div>" +
            "<div><small>Etapas</small><b>" + esc(C.etapas.length) + "</b></div>" +
            "<div><small>Avituallamientos</small><b>" + avituallamientos + "</b></div>" +
          "</div>" +
        "</div>" +
        '<p class="mapa-nota">Toca un número para ir a su etapa · <button class="mapa-otra" type="button">otra vuelta ↻</button></p>' +
      "</section>"
    );
  }

  function adorno() {
    return '<svg class="adorno" viewBox="0 0 200 24" aria-hidden="true" ' + NS + ">" +
      '<path d="M4 14 H76 M124 14 H196" stroke="' + TINTA + '" stroke-width="1.2" opacity=".5"/>' +
      '<circle cx="91" cy="7" r="6" fill="#BFB2A5" ' + T + ' stroke-width="1.5"/><circle cx="109" cy="7" r="6" fill="#BFB2A5" ' + T + ' stroke-width="1.5"/>' +
      '<path d="M89 13 Q89 4 100 4 Q111 4 111 13 Q111 20 100 22 Q89 20 89 13 Z" fill="#BFB2A5" ' + T + ' stroke-width="1.5"/>' +
      '<circle cx="96" cy="12" r="1.2" fill="' + TINTA + '"/><circle cx="104" cy="12" r="1.2" fill="' + TINTA + '"/><circle cx="100" cy="17" r="1.6" fill="#E07A72"/>' +
      "</svg>";
  }

  function conector(i) {
    var w = 340, h = 104, x = w / 2;
    var cx = i % 2 === 0 ? 44 : 296;
    var P = [[x, 0], [cx, 30], [cx, 74], [x, h]];
    function punto(t) {
      var a = 1 - t;
      return [
        a * a * a * P[0][0] + 3 * a * a * t * P[1][0] + 3 * a * t * t * P[2][0] + t * t * t * P[3][0],
        a * a * a * P[0][1] + 3 * a * a * t * P[1][1] + 3 * a * t * t * P[2][1] + t * t * t * P[3][1],
      ];
    }
    function tangente(t) {
      var a = 1 - t;
      return [
        3 * a * a * (P[1][0] - P[0][0]) + 6 * a * t * (P[2][0] - P[1][0]) + 3 * t * t * (P[3][0] - P[2][0]),
        3 * a * a * (P[1][1] - P[0][1]) + 6 * a * t * (P[2][1] - P[1][1]) + 3 * t * t * (P[3][1] - P[2][1]),
      ];
    }
    var huellas = "";
    var k = 0;
    for (var t = 0.1; t < 0.92; t += 0.105) {
      var p = punto(t), d = tangente(t);
      var len = Math.sqrt(d[0] * d[0] + d[1] * d[1]) || 1;
      var lado = k % 2 ? 1 : -1;
      var px = p[0] + (-d[1] / len) * 5 * lado;
      var py = p[1] + (d[0] / len) * 5 * lado;
      var ang = (Math.atan2(d[1], d[0]) * 180) / Math.PI + 90;
      huellas += '<g class="huella" style="--k:' + k + '" transform="translate(' + f(px) + " " + f(py) + ") rotate(" + f(ang) + ')">' +
        '<ellipse cx="0" cy="1.6" rx="2.5" ry="3.1"/><circle cx="-2.7" cy="-2.6" r="1.05"/><circle cx="-0.95" cy="-3.9" r="1.05"/><circle cx="0.95" cy="-3.9" r="1.05"/><circle cx="2.7" cy="-2.6" r="1.05"/></g>';
      k++;
    }
    return '<li class="conector revela" aria-hidden="true"><svg viewBox="0 0 ' + w + " " + h + '" ' + NS + ">" +
      '<path d="M' + P[0].join(" ") + " C" + P[1].join(" ") + " " + P[2].join(" ") + " " + P[3].join(" ") + '" fill="none" stroke="' + TINTA + '" stroke-width="1.6" stroke-dasharray="1 7" stroke-linecap="round" opacity=".35"/>' +
      '<g fill="' + TINTA + '" opacity=".55">' + huellas + "</g></svg></li>";
  }

  function nota(texto, extra) {
    var prov = esProvisional(texto);
    return '<div class="nota' + (prov ? " provisional" : "") + (extra ? " " + extra : "") + '">' +
      (prov ? '<span class="sello">Provisional</span>' : "") +
      "<p>" + esc(sinMarca(texto)) + "</p>" +
      '<p class="firma">— ' + esc(C.firma) + "</p>" +
      "</div>";
  }

  var CAMARA_SVG = '<svg viewBox="0 0 48 40" aria-hidden="true" ' + NS + ">" +
    '<path d="M6 10 H15 L19 4 H29 L33 10 H42 Q45 10 45 13 V34 Q45 37 42 37 H6 Q3 37 3 34 V13 Q3 10 6 10 Z" fill="' + CREMA + '" ' + S + "/>" +
    '<circle cx="24" cy="23" r="9" fill="#BFD8E2" ' + S + "/>" +
    '<circle cx="21" cy="20" r="2.4" fill="#fff"/>' +
    '<circle cx="38.5" cy="15.5" r="1.8" fill="' + ROJO + '"/>' +
    '<path d="M9 6 Q9 3 12 3 Q15 3 15 6" fill="#BFB2A5" ' + T + ' stroke-width="1.6"/>' +
    "</svg>";

  function entradaCamara(clase) {
    return '<input class="' + clase + '" type="file" accept="image/*" capture="user" tabindex="-1">';
  }

  function foto(e, i) {
    var giro = i % 2 ? "-1.6deg" : "1.4deg";
    if (e.foto && e.foto !== "PROVISIONAL") {
      return '<figure class="polaroid" style="--giro:' + giro + '"><span class="celo"></span>' +
        '<img src="' + esc(e.foto) + '" alt="" loading="lazy"></figure>';
    }
    var km = esc(e.km);
    return '<figure class="polaroid camara" data-km="' + km + '" style="--giro:' + giro + '"><span class="celo"></span>' +
      '<div class="foto-marco">' +
        '<img class="foto-img" alt="Vuestra foto de la etapa ' + km + '" hidden>' +
        '<label class="foto-hueco">' +
          CAMARA_SVG +
          '<span class="foto-invita">La foto de esta etapa</span>' +
          '<span class="boton-foto">Hacer la foto</span>' +
          entradaCamara("foto-entrada") +
        "</label>" +
      "</div>" +
      '<figcaption class="foto-pie">' +
        '<span class="foto-leyenda">Km ' + km + " · " + esc(e.titulo) + "</span>" +
      "</figcaption>" +
      '<div class="foto-acciones" hidden>' +
        '<label class="foto-accion">Repetir' + entradaCamara("foto-entrada") + "</label>" +
        '<span aria-hidden="true">·</span>' +
        '<button class="foto-accion foto-guardar" type="button" aria-label="Guardar la foto en el móvil">Guardar</button>' +
        '<span aria-hidden="true">·</span>' +
        '<button class="foto-accion foto-borrar" type="button">Borrar</button>' +
      "</div>" +
      "</figure>";
  }

  function etapa(e, i) {
    var meta = i === C.etapas.length - 1;
    var horas = esc(e.hora) + (e.horaFin ? " – " + esc(e.horaFin) : "");
    var h = '<li class="etapa revela' + (meta ? " es-meta" : "") + '" id="km-' + esc(e.km) + '">' +
      '<div class="medallon">' + icono(e.icono) + '<span class="km">Km ' + esc(e.km) + "</span></div>" +
      '<p class="tipo">' + esc(e.tipo) + "</p>" +
      '<h3 class="titulo">' + esc(e.titulo) + "</h3>" +
      '<p class="hora">' + horas + "</p>" +
      '<p class="plan">' + esc(e.plan) + "</p>";

    if (e.ruta && e.ruta.length) {
      h += '<ol class="ruta">' + e.ruta.map(function (r, j) {
        return '<li style="--j:' + j + '">' + esc(r) + "</li>";
      }).join("") + "</ol>";
    }

    if (e.lugar || e.mapa) {
      h += '<div class="lugar">';
      if (e.lugar) {
        h += '<div class="lugar-texto"><svg viewBox="0 0 24 24" aria-hidden="true" ' + NS + '><path d="M12 22s7-7.2 7-12.5A7 7 0 0 0 5 9.5C5 14.8 12 22 12 22Z" fill="' + ROJO + '" ' + T + ' stroke-width="1.6"/><circle cx="12" cy="9.5" r="2.6" fill="' + CREMA + '"/></svg>' +
          "<div><b>" + esc(e.lugar) + "</b>" + (e.direccion ? "<span>" + esc(e.direccion) + "</span>" : "") + "</div></div>";
      }
      if (e.mapa) {
        h += '<a class="boton-mapa" href="' + esc(e.mapa) + '" target="_blank" rel="noopener">' +
          (e.ruta ? "Ver la ruta en el mapa" : "Cómo llegar") + ' <span aria-hidden="true">→</span></a>';
      }
      h += "</div>";
    }

    if (e.adelanto) {
      h += '<div class="etiqueta-regalo adelanto"><span class="agujero"></span><small>Regalo por adelantado</small><b>' + esc(e.adelanto) + "</b></div>";
    }
    h += foto(e, i);
    if (e.mensaje) h += nota(e.mensaje);
    if (e.regalo) {
      h += '<div class="etiqueta-regalo"><span class="agujero"></span><small>En esta etapa</small><b>' + esc(e.regalo) + "</b></div>";
    }
    return h + "</li>";
  }

  function medallaGrande() {
    var agujeros = [[-34, -20, 8], [30, 26, 10], [26, -34, 5], [-30, 30, 5], [44, -6, 4], [-46, 4, 4]].map(function (a) {
      return '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="' + a[2] + '" fill="' + QUESO2 + '"/>';
    }).join("");
    return '<svg class="medalla" viewBox="0 0 240 300" role="img" aria-label="Medalla de finisher" ' + NS + ">" +
      "<defs>" +
        '<path id="arco-texto" d="M120 194 m-58 0 a58 58 0 1 1 116 0 a58 58 0 1 1 -116 0"/>' +
        '<linearGradient id="g-brillo" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
        '<clipPath id="c-medalla"><circle cx="120" cy="194" r="80"/></clipPath>' +
      "</defs>" +
      '<g class="balanceo-medalla">' +
        '<path d="M72 0 H112 L138 120 H100 Z" fill="' + ROJO + '" ' + S + "/>" +
        '<path d="M86 0 H96 L120 116" fill="none" stroke="' + CREMA + '" stroke-width="4" opacity=".85"/>' +
        '<path d="M168 0 H128 L102 120 H140 Z" fill="' + ROJO2 + '" ' + S + "/>" +
        '<path d="M154 0 H144 L120 116" fill="none" stroke="' + CREMA + '" stroke-width="4" opacity=".85"/>' +
        '<rect x="96" y="104" width="48" height="16" rx="4" fill="' + QUESO2 + '" ' + S + "/>" +
        '<circle cx="120" cy="194" r="80" fill="' + QUESO + '" ' + S + ' stroke-width="3"/>' +
        '<g transform="translate(120 194)">' + agujeros + "</g>" +
        '<circle cx="120" cy="194" r="68" fill="none" stroke="' + QUESO2 + '" stroke-width="2"/>' +
        '<text font-family="Fraunces, Georgia, serif" font-weight="700" font-size="12" fill="#8A5A12"><textPath href="#arco-texto" startOffset="0" textLength="356" lengthAdjust="spacing">FINISHER ✦ CARRERA RATONERA ✦ ' + esc(C.ciudad.toUpperCase()) + " ✦</textPath></text>" +
        '<text x="120" y="214" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="800" font-size="56" fill="' + TINTA + '">' + esc(C.dorsal) + "</text>" +
        '<g clip-path="url(#c-medalla)"><rect class="destello" x="40" y="100" width="40" height="200" fill="url(#g-brillo)" transform="rotate(20 120 194)"/></g>' +
      "</g></svg>";
  }

  function final() {
    return (
      '<section class="final" id="meta">' +
        guirnalda("guirnalda-final") +
        '<div class="final-dentro">' +
          medallaGrande() +
          '<p class="final-ante">Has cruzado la meta</p>' +
          '<h2 class="final-titulo">¡Enhorabuena, finisher!</h2>' +
          (C.mensajeFinal ? nota(C.mensajeFinal, "nota-final") : "") +
          '<button class="boton-volver" type="button">Volver a la madriguera</button>' +
          '<p class="pie">Carrera Ratonera · Edición única<br>Hecha a mano, con cariño y mucho queso</p>' +
        "</div>" +
      "</section>"
    );
  }

  function principal() {
    var lista = "";
    C.etapas.forEach(function (e, i) {
      if (i > 0) lista += conector(i);
      lista += etapa(e, i);
    });
    return (
      '<div class="hoja">' +
        '<header class="cabecera">' +
          '<span class="marca">' + adorno() + "</span>" +
          '<p class="cabecera-texto">Inscripción confirmada</p>' +
        "</header>" +
        dorsal() +
        '<p class="entradilla revela">Querido ratón: el ' + esc(C.fecha.replace(/ de \d{4}$/, "")) +
          " se celebra la primera y única Carrera Ratonera. Diez etapas por " + esc(C.ciudad) +
          ", dos participantes y un recorrido pensado solo para ti.</p>" +
        mapaCarrera() +
        '<header class="recorrido-cab revela">' +
          '<p class="recorrido-ante">Libro de ruta</p>' +
          '<h2>El recorrido</h2>' +
          adorno() +
          "<p>" + esc(C.etapas.length) + " etapas, un solo día y ninguna prisa.</p>" +
        "</header>" +
        '<ol class="etapas">' + lista + "</ol>" +
      "</div>" +
      final()
    );
  }

  /* =========================================================
     MONTAJE Y COMPORTAMIENTO
     ========================================================= */
  var raiz = document.documentElement;
  var introEl = document.getElementById("intro");
  var velo = document.getElementById("velo");
  var app = document.getElementById("app");

  document.title = "La Carrera Ratonera";
  introEl.innerHTML = intro();
  app.innerHTML = principal();

  var CLAVE = "carrera-ratonera-vista";
  var yaVista = false;
  try { yaVista = localStorage.getItem(CLAVE) === "1"; } catch (e) {}

  function animarIntro(rapido) {
    introEl.classList.remove("anima", "entrando");
    introEl.style.setProperty("--t", reducido ? 0 : rapido ? 0.35 : 1);
    void introEl.offsetWidth;
    introEl.classList.add("anima");
  }

  function entrar() {
    if (introEl.classList.contains("entrando")) return;
    try { localStorage.setItem(CLAVE, "1"); } catch (e) {}
    if (reducido) {
      introEl.hidden = true;
      raiz.classList.remove("bloqueado");
      window.scrollTo(0, 0);
      app.classList.add("llegada");
      return;
    }
    introEl.classList.add("entrando");
    velo.classList.add("visible");
    setTimeout(function () {
      introEl.hidden = true;
      raiz.classList.remove("bloqueado");
      window.scrollTo(0, 0);
      app.classList.remove("llegada");
      void app.offsetWidth;
      app.classList.add("llegada");
      velo.classList.remove("visible");
    }, 1250);
  }

  function volver() {
    introEl.hidden = false;
    raiz.classList.add("bloqueado");
    animarIntro(true);
  }

  introEl.querySelector(".intro-boton").addEventListener("click", entrar);
  app.querySelector(".boton-volver").addEventListener("click", volver);

  // Aparición suave de cada bloque al hacer scroll
  var revelables = app.querySelectorAll(".revela");
  if ("IntersectionObserver" in window && !reducido) {
    raiz.classList.add("js-revela");
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("visto");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px" });
    revelables.forEach(function (el) { io.observe(el); });
  } else {
    revelables.forEach(function (el) { el.classList.add("visto"); });
  }

  // Mapa: el ratón recorre la ruta cuando el mapa entra en pantalla.
  // Un solo reloj mueve la línea, el ratón, los números y las bombillas,
  // para que todo vaya siempre a la vez.
  var mapa = app.querySelector(".mapa-svg");
  var bucleMapa = null;
  function lanzarMapa() {
    if (!mapa) return;
    var ruta = mapa.querySelector(".m-ruta");
    var trazos = Array.prototype.slice.call(mapa.querySelectorAll(".m-trazo"));
    var raton = mapa.querySelector(".m-raton");
    var hitos = Array.prototype.slice.call(mapa.querySelectorAll("[data-f]"));
    var L = ruta.getTotalLength();
    var dur = parseFloat(mapa.getAttribute("data-dur")) * 1000;
    if (bucleMapa) cancelAnimationFrame(bucleMapa);
    hitos.forEach(function (h) { h.classList.remove("on"); });
    mapa.classList.add("vivo");

    // Cada tramo separado de la ruta lleva su propio avance
    var acum = 0;
    var tramosMascara = trazos.map(function (tr) {
      var lt = tr.getTotalLength();
      tr.style.strokeDasharray = lt + " " + (lt + 20);
      var t = { el: tr, ini: acum, largo: lt };
      acum += lt;
      return t;
    });
    function pintar(p) {
      var l = p * L;
      tramosMascara.forEach(function (t) {
        var visto = Math.max(0, Math.min(t.largo, l - t.ini));
        t.el.style.strokeDashoffset = String(t.largo - visto + (visto > 0 ? 0 : 10));
      });
      var a = ruta.getPointAtLength(l);
      var b = ruta.getPointAtLength(Math.min(L, l + 1.5));
      var c = l > 1.5 ? ruta.getPointAtLength(l - 1.5) : a;
      var ang = (Math.atan2(b.y - c.y, b.x - c.x) * 180) / Math.PI;
      raton.setAttribute("transform", "translate(" + a.x.toFixed(1) + " " + a.y.toFixed(1) + ") rotate(" + ang.toFixed(1) + ")");
      hitos.forEach(function (h) {
        if (!h.classList.contains("on") && parseFloat(h.getAttribute("data-f")) <= p + 0.002) h.classList.add("on");
      });
    }
    if (reducido) { pintar(1); return; }
    var inicio = null;
    pintar(0);
    function paso(t) {
      if (inicio === null) inicio = t;
      var p = Math.min(1, (t - inicio) / dur);
      pintar(p);
      bucleMapa = p < 1 ? requestAnimationFrame(paso) : null;
    }
    bucleMapa = requestAnimationFrame(paso);
  }
  if (mapa) {
    app.querySelector(".mapa-otra").addEventListener("click", lanzarMapa);
    if ("IntersectionObserver" in window && !reducido) {
      var ioMapa = new IntersectionObserver(function (entradas) {
        if (entradas[0].isIntersecting) {
          ioMapa.disconnect();
          setTimeout(lanzarMapa, 250);
        }
      }, { threshold: 0.45 });
      ioMapa.observe(mapa);
    } else {
      lanzarMapa();
    }
  }

  // Fotos de las etapas: se hacen con la cámara y se guardan en este
  // móvil (IndexedDB), reducidas para que ocupen poco.
  var Album = (function () {
    var bd = null, memoria = {};
    var lista = new Promise(function (ok) {
      try {
        var pet = indexedDB.open("carrera-ratonera", 1);
        pet.onupgradeneeded = function () { pet.result.createObjectStore("fotos"); };
        pet.onsuccess = function () { bd = pet.result; ok(); };
        pet.onerror = function () { ok(); };
      } catch (e) { ok(); }
    });
    function almacen(modo) { return bd.transaction("fotos", modo).objectStore("fotos"); }
    return {
      leer: function (clave) {
        return lista.then(function () {
          if (!bd) return memoria[clave] || null;
          return new Promise(function (ok) {
            var p = almacen("readonly").get(clave);
            p.onsuccess = function () { ok(p.result || null); };
            p.onerror = function () { ok(null); };
          });
        });
      },
      guardar: function (clave, valor) {
        memoria[clave] = valor;
        return lista.then(function () {
          if (!bd) return;
          return new Promise(function (ok) {
            var p = almacen("readwrite").put(valor, clave);
            p.onsuccess = p.onerror = function () { ok(); };
          });
        });
      },
      borrar: function (clave) {
        delete memoria[clave];
        return lista.then(function () {
          if (!bd) return;
          return new Promise(function (ok, mal) {
            var p = almacen("readwrite").delete(clave);
            p.onsuccess = function () { ok(); };
            p.onerror = function () { mal(p.error); };
          });
        });
      },
    };
  })();
  if (navigator.storage && navigator.storage.persist) {
    try { navigator.storage.persist(); } catch (e) {}
  }

  function reducirFoto(archivo) {
    return new Promise(function (ok, mal) {
      var url = URL.createObjectURL(archivo);
      var img = new Image();
      img.onload = function () {
        var max = 1600, w = img.naturalWidth, h = img.naturalHeight;
        var k = Math.min(1, max / Math.max(w, h));
        var lienzo = document.createElement("canvas");
        lienzo.width = Math.round(w * k);
        lienzo.height = Math.round(h * k);
        lienzo.getContext("2d").drawImage(img, 0, 0, lienzo.width, lienzo.height);
        URL.revokeObjectURL(url);
        lienzo.toBlob(function (b) { b ? ok(b) : mal(); }, "image/jpeg", 0.86);
      };
      img.onerror = function () { URL.revokeObjectURL(url); mal(); };
      img.src = url;
    });
  }

  function horaDe(ms) {
    var f = new Date(ms);
    return ("0" + f.getHours()).slice(-2) + ":" + ("0" + f.getMinutes()).slice(-2);
  }

  function pintarFoto(pol, dato, revelar) {
    var img = pol.querySelector(".foto-img");
    if (img.dataset.url) URL.revokeObjectURL(img.dataset.url);
    var url = URL.createObjectURL(dato.foto);
    img.dataset.url = url;
    img.src = url;
    img.hidden = false;
    pol.classList.add("con-foto");
    pol.querySelector(".foto-acciones").hidden = false;
    pol.querySelector(".foto-leyenda").textContent = "Km " + pol.dataset.km + " · " + horaDe(dato.fecha);
    if (revelar && !reducido) {
      pol.classList.remove("revelando");
      void pol.offsetWidth;
      pol.classList.add("revelando");
    }
  }

  function quitarFoto(pol, leyenda) {
    var img = pol.querySelector(".foto-img");
    if (img.dataset.url) URL.revokeObjectURL(img.dataset.url);
    delete img.dataset.url;
    img.removeAttribute("src");
    img.hidden = true;
    pol.classList.remove("con-foto", "revelando");
    pol.querySelector(".foto-acciones").hidden = true;
    pol.querySelector(".foto-leyenda").textContent = leyenda;
  }

  app.querySelectorAll(".polaroid.camara").forEach(function (pol) {
    var clave = "km-" + pol.dataset.km;
    var leyenda = pol.querySelector(".foto-leyenda").textContent;
    Album.leer(clave).then(function (dato) { if (dato && dato.foto) pintarFoto(pol, dato, false); });

    pol.querySelectorAll(".foto-entrada").forEach(function (entrada) {
      entrada.addEventListener("change", function () {
        var archivo = entrada.files && entrada.files[0];
        entrada.value = "";
        if (!archivo) return;
        pol.classList.add("procesando");
        reducirFoto(archivo).catch(function () { return archivo; }).then(function (blob) {
          var dato = { foto: blob, fecha: Date.now() };
          pintarFoto(pol, dato, true);
          pol.classList.remove("procesando");
          return Album.guardar(clave, dato);
        });
      });
    });

    pol.querySelector(".foto-borrar").addEventListener("click", function () {
      if (!window.confirm("¿Borrar esta foto? No se puede recuperar.")) return;
      Album.borrar(clave).then(function () { quitarFoto(pol, leyenda); }, function () {
        window.alert("No se ha podido borrar la foto. Prueba otra vez.");
      });
    });

    pol.querySelector(".foto-guardar").addEventListener("click", function () {
      Album.leer(clave).then(function (dato) {
        if (!dato || !dato.foto) return;
        var nombre = "carrera-ratonera-km" + pol.dataset.km + ".jpg";
        var archivo = null;
        try { archivo = new File([dato.foto], nombre, { type: "image/jpeg" }); } catch (e) {}
        if (archivo && navigator.canShare && navigator.canShare({ files: [archivo] })) {
          navigator.share({ files: [archivo] }).catch(function () {});
          return;
        }
        var enlace = document.createElement("a");
        enlace.href = URL.createObjectURL(dato.foto);
        enlace.download = nombre;
        document.body.appendChild(enlace);
        enlace.click();
        setTimeout(function () { URL.revokeObjectURL(enlace.href); enlace.remove(); }, 1000);
      });
    });
  });

  // Vista previa directa del contenido: ?dentro=1
  if (/[?&]dentro=1/.test(location.search)) {
    introEl.hidden = true;
    raiz.classList.remove("bloqueado");
    app.classList.add("llegada");
  } else {
    animarIntro(yaVista);
  }
})();
