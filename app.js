/* ============================================================
   APP — Siete Colores
   Lógica del catálogo: pinta productos, filtra y arma links WA.
   (No necesitas editar este archivo para cambiar productos.)
   ============================================================ */

(function () {
  "use strict";

  // --- Formatea precio a pesos colombianos: 79900 -> $79.900 ---
  function precioCOP(n) {
    return "$" + n.toLocaleString("es-CO");
  }

  // --- Arma el link de WhatsApp con mensaje del producto ---
  function linkWhatsApp(producto) {
    var mensaje =
      "Hola Siete Colores 💜 estoy interesada en: *" +
      producto.nombre +
      "* (" +
      precioCOP(producto.precio) +
      "). ¿Me das más info?";
    return (
      "https://wa.me/" +
      NUMERO_WHATSAPP +
      "?text=" +
      encodeURIComponent(mensaje)
    );
  }

  // --- Crea la tarjeta HTML de un producto ---
  function crearCard(producto) {
    var tagHTML = producto.etiqueta
      ? '<span class="card-tag">' + producto.etiqueta + "</span>"
      : "";

    var imgHTML = producto.imagen
      ? '<img src="' + producto.imagen + '" alt="' + producto.nombre + '" loading="lazy">'
      : '<div class="placeholder-img" data-label="Foto del producto"></div>';

    return (
      '<article class="card" data-cat="' + producto.categoria + '">' +
        '<div class="card-img">' + imgHTML + tagHTML + '</div>' +
        '<div class="card-body">' +
          '<h3>' + producto.nombre + '</h3>' +
          '<p class="card-desc">' + producto.descripcion + '</p>' +
          '<div class="card-foot">' +
            '<span class="card-price">' + precioCOP(producto.precio) + '</span>' +
            '<a class="btn-card" href="' + linkWhatsApp(producto) + '" target="_blank" rel="noopener">' +
              '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.821 11.821 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.748-.997zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>' +
              'Pedir' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  // --- Pinta los productos en el grid ---
  function render(lista) {
    var grid = document.getElementById("productGrid");
    if (!grid) return;
    if (!lista.length) {
      grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--texto-suave)">No hay productos en esta categoría todavía.</p>';
      return;
    }
    grid.innerHTML = lista.map(crearCard).join("");
  }

  // --- Filtro por categoría (chips) ---
  function initFiltros() {
    var chips = document.querySelectorAll(".chip");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.remove("is-active"); });
        chip.classList.add("is-active");
        var filtro = chip.getAttribute("data-filter");
        var lista = filtro === "todos"
          ? PRODUCTOS
          : PRODUCTOS.filter(function (p) { return p.categoria === filtro; });
        render(lista);
      });
    });
  }

  // --- Menú móvil ---
  function initMenu() {
    var toggle = document.getElementById("navToggle");
    var menu = document.getElementById("navMobile");
    if (!toggle || !menu) return;
    toggle.addEventListener("click", function () {
      menu.classList.toggle("open");
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { menu.classList.remove("open"); });
    });
  }

  // --- Año del footer ---
  function initYear() {
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  }

  // --- Arranque ---
  document.addEventListener("DOMContentLoaded", function () {
    if (typeof PRODUCTOS === "undefined") {
      console.error("No se encontró productos.js");
      return;
    }
    render(PRODUCTOS);
    initFiltros();
    initMenu();
    initYear();
  });
})();
