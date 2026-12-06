/* Tienda Labki — catálogo, ficha, cesta y pedido por mensaje.
   Los datos están en config.js y productos.js. */
(function () {
  "use strict";

  var CFG = window.LABKI_CONFIG || {};
  var PRODUCTOS = window.LABKI_PRODUCTOS || [];
  var COLORES = window.LABKI_COLORES || [];
  var CATEGORIAS = window.LABKI_CATEGORIAS || [];
  var CLAVE = "labki-cesta-v1";
  var SVGNS = "http://www.w3.org/2000/svg";
  var BASE = document.body.getAttribute("data-base") || "";
  var PAGINA = document.body.getAttribute("data-pagina") || "inicio";
  var TEMP = CFG.temporada || null, EN_TEMP = !!window.LABKI_EN_TEMPORADA;
  function esNuevo(p) { return EN_TEMP && !!TEMP && p.temporada === TEMP.id; }
  function ruta(r) { return /^(https?:|data:|\/)/.test(r) ? r : BASE + r; }
  function fotosDe(p) { return p.imagen === "foto" ? (p.fotos && p.fotos.length ? p.fotos : [p.id + ".jpg"]).map(function (f) { return ruta("img/fotos/" + f); }) : []; }
  // ---------- venta directa (stock del panel) y envíos ----------
  var DIRECTO = null, pagoSel = { zona: "peninsula", metodo: "correos" };
  function directo(p) { return !!(p && DIRECTO && DIRECTO.productos && DIRECTO.productos[p.id] && !p.texto && !p.colores && !p.variantes && !p.agotado); }
  function stockDe(p) { return directo(p) ? DIRECTO.productos[p.id].stock : 0; }
  function envios() { return (DIRECTO && DIRECTO.envios) || CFG.envios || {}; }
  function pesoCesta() {
    var e = envios();
    return (Number(e.embalaje) || 0) + cesta.reduce(function (a, l) { var d = DIRECTO && DIRECTO.productos && DIRECTO.productos[l.id]; return a + ((d && d.peso) || Number(e.pesoDefecto) || 200) * l.cantidad; }, 0);
  }
  function costeEnvio(metodo, zona) {
    var e = envios();
    if (metodo === "recogida") return e.recogida ? 0 : null;
    var m = (e.metodos || []).filter(function (x) { return x.id === metodo; })[0]; if (!m) return null;
    var t = (m.zonas || {})[zona]; if (!t || !t.length) return null;
    var peso = pesoCesta(), tramo = t.slice().sort(function (a, b) { return a[0] - b[0]; }).filter(function (r) { return peso <= r[0]; })[0];
    if (!tramo) return null;
    if (e.gratisDesde && subtotal() >= e.gratisDesde && (e.gratisZonas || []).indexOf(zona) >= 0) return 0;
    return Number(tramo[1]);
  }
  function nombreCategoria(id) { var c = CATEGORIAS.find(function (x) { return x.id === id; }); return c ? c.nombre : ""; }

  // ---------- utilidades ----------
  function $(id) { return document.getElementById(id); }
  function el(tag, attrs, hijos) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "texto") n.textContent = attrs[k];
      else if (k === "clase") n.className = attrs[k];
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    });
    (hijos || []).forEach(function (h) { if (h) n.appendChild(typeof h === "string" ? document.createTextNode(h) : h); });
    return n;
  }
  function svg(tag, attrs) {
    var n = document.createElementNS(SVGNS, tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }
  function euros(n) { return n.toLocaleString("es-ES", { style: "currency", currency: "EUR" }); }
  function producto(id) { return PRODUCTOS.find(function (p) { return p.id === id; }); }
  function color(id) { return COLORES.find(function (c) { return c.id === id; }) || COLORES[0]; }
  function aviso(txt) {
    var a = $("aviso-flotante");
    a.textContent = txt;
    a.classList.add("visible");
    clearTimeout(aviso.t);
    aviso.t = setTimeout(function () { a.classList.remove("visible"); }, 2600);
  }

  // ---------- vista previa del llavero con nombre ----------
  function vistaNombre(texto, baseId, relieveId) {
    var t = (texto || "").trim() || "Tu nombre";
    var primero = t.split(",")[0].trim() || "Tu nombre";
    var ancho = Math.max(170, 70 + primero.length * 34);
    var base = color(baseId || "indigo").hex;
    var relieve = color(relieveId || "mantequilla").hex;
    var s = svg("svg", { viewBox: "0 0 " + (ancho + 20) + " 120", class: "vista-nombre", role: "img", "aria-label": "Vista previa: " + primero });
    s.appendChild(svg("rect", { x: 10, y: 14, width: ancho, height: 92, rx: 40, fill: base, stroke: "#1F1A33", "stroke-opacity": "0.15", "stroke-width": 2 }));
    s.appendChild(svg("circle", { cx: 46, cy: 60, r: 11, fill: "#FFFFFF", stroke: "#1F1A33", "stroke-opacity": "0.2", "stroke-width": 2 }));
    var tx = svg("text", { x: 10 + (ancho + 52) / 2, y: 77, "text-anchor": "middle", fill: relieve, "font-family": "Bagel Fat One, DM Sans, sans-serif", "font-size": 50 });
    tx.textContent = primero.slice(0, 14);
    s.appendChild(tx);
    return s;
  }

  // Dibujo de Labki para productos que aún no tienen foto
  var ICONOS = {
    navidad: "M60 18 L84 54 H70 L92 84 H74 L96 112 H24 L46 84 H28 L50 54 H36 Z M54 112 H66 V126 H54 Z",
    joyeros: "M60 46 a30 30 0 1 0 0.1 0 Z M60 56 a20 20 0 1 1 -0.1 0 Z M48 22 L60 10 L72 22 L60 40 Z",
    personalizados: "M22 40 H74 L100 66 L74 92 H22 Z M38 66 a6 6 0 1 0 0.1 0 Z",
    llaveros: "M60 14 a14 14 0 1 0 0.1 0 Z M60 22 a6 6 0 1 1 -0.1 0 Z M36 42 H84 a10 10 0 0 1 10 10 V104 a10 10 0 0 1 -10 10 H36 a10 10 0 0 1 -10 -10 V52 a10 10 0 0 1 10 -10 Z"
  };
  function dibujoReserva(p) {
    var s = svg("svg", { viewBox: "0 0 120 140", role: "img", "aria-label": p.nombre, class: "dibujo-reserva" });
    s.appendChild(svg("path", { d: ICONOS[p.categoria] || ICONOS.llaveros, fill: "#45357F", "fill-rule": "evenodd" }));
    s.appendChild(svg("path", { d: "M100 4 Q100 16 112 16 Q100 16 100 28 Q100 16 88 16 Q100 16 100 4 Z", fill: "#4F84CB" }));
    return s;
  }
  function imagenProducto(p, texto, base, relieve, n) {
    if (p.imagen === "nombre") return vistaNombre(texto || (p.texto && p.texto.ejemplo), base, relieve);
    if (p.imagen === "foto") {
      var img = el("img", { src: fotosDe(p)[n || 0] || fotosDe(p)[0], alt: p.nombre, loading: "lazy", clase: "foto", width: "960", height: "1200" });
      img.addEventListener("error", function () { if (img.parentNode) img.parentNode.replaceChild(dibujoReserva(p), img); });
      return img;
    }
    return el("img", { src: ruta(p.imagen), alt: p.nombre, loading: "lazy", clase: "dibujo" });
  }

  // ---------- cesta (guardada en este navegador) ----------
  var cesta = [];
  try { cesta = JSON.parse(localStorage.getItem(CLAVE) || "[]") || []; } catch (e) { cesta = []; }
  cesta = cesta.filter(function (l) { return producto(l.id); });
  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(cesta)); } catch (e) { /* modo privado */ }
    var n = cesta.reduce(function (a, l) { return a + l.cantidad; }, 0);
    $("contador-cesta").textContent = n;
    $("contador-cesta").hidden = !n;
  }
  function subtotal() { return cesta.reduce(function (a, l) { return a + producto(l.id).precio * l.cantidad; }, 0); }
  function gastosEnvio(entrega) {
    if (entrega !== "envio") return 0;
    var c = costeEnvio("correos", "peninsula");
    return c == null ? 0 : c;
  }

  // ---------- catálogo ----------
  var filtroActual = "todos", busqueda = "", orden = "destacados";
  function normalizar(t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function enCategoria(p, c) { return c === "todos" || p.categoria === c; }
  function pintarFiltros() {
    var cont = $("filtros");
    if (!cont) return;
    cont.textContent = "";
    CATEGORIAS.forEach(function (c) {
      var n = PRODUCTOS.filter(function (p) { return enCategoria(p, c.id); }).length;
      cont.appendChild(el("button", {
        clase: "filtro", role: "tab", type: "button", "aria-selected": String(c.id === filtroActual),
        onclick: function () { filtroActual = c.id; pintarFiltros(); pintarRejilla(); }
      }, [c.nombre + " ", el("span", { clase: "filtro-num", texto: String(n) })]));
    });
  }
  function iconoCesta() {
    var s = svg("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" });
    s.appendChild(svg("path", { d: "M5 9h14l-1.2 10.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 9Z" }));
    s.appendChild(svg("path", { d: "M9 9V7a3 3 0 0 1 6 0v2" }));
    return s;
  }
  function iconoLapiz() {
    var s = svg("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" });
    s.appendChild(svg("path", { d: "M4 20h4L19 9l-4-4L4 16v4Z" }));
    s.appendChild(svg("path", { d: "M14 6l4 4" }));
    return s;
  }
  function anadirRapido(p) {
    var ya = cesta.filter(function (l) { return l.id === p.id; }).reduce(function (a, l) { return a + l.cantidad; }, 0);
    if (directo(p) && ya >= stockDe(p)) { aviso("No nos quedan más «" + p.nombre + "» en stock. Puedes pedir más por mensaje desde la ficha."); }
    var linea = { id: p.id, texto: "", variante: "", base: null, relieve: null, cantidad: 1 };
    var igual = cesta.find(function (l) { return l.id === p.id && !l.texto && !l.variante && !l.base; });
    if (igual) igual.cantidad = Math.min(50, igual.cantidad + 1); else cesta.push(linea);
    guardar();
    var b = $("abrir-cesta"); b.classList.remove("salto"); void b.offsetWidth; b.classList.add("salto");
    aviso("Añadido a la cesta: " + p.nombre);
  }
  function tarjeta(p) {
    var abrir = function () { abrirFicha(p.id); };
    var fs = fotosDe(p), simple = !(p.texto || p.colores || p.variantes);
    var media = el("button", { clase: "t-media" + (p.imagen === "foto" ? "" : " t-media-dibujo"), type: "button", "aria-label": "Ver " + p.nombre, onclick: abrir }, [imagenProducto(p)]);
    if (fs.length > 1) media.appendChild(el("img", { src: fs[1], alt: "", loading: "lazy", clase: "foto foto-alt", "aria-hidden": "true", width: "960", height: "1200" }));
    media.appendChild(el("span", { clase: "t-insignias" }, [
      esNuevo(p) ? el("span", { clase: "ins ins-new", texto: "NEW" }) : null,
      p.texto ? el("span", { clase: "ins", texto: "Personalizable" }) : null,
      directo(p) ? el("span", { clase: "ins ins-stock", texto: "En stock" }) : null,
      p.agotado ? el("span", { clase: "ins ins-agotado", texto: "Agotado" }) : null
    ]));
    var accion = p.agotado ? null : el("button", {
      clase: "t-accion" + (simple ? "" : " t-accion-pers"), type: "button",
      "aria-label": (simple ? "Añadir a la cesta: " : "Personalizar: ") + p.nombre,
      onclick: function (ev) { ev.stopPropagation(); if (simple) anadirRapido(p); else abrir(); }
    }, [simple ? iconoCesta() : iconoLapiz(), el("span", { texto: simple ? "Añadir" : "Personalizar" })]);
    return el("article", { clase: "t-producto" }, [
      el("div", { clase: "t-marco" }, [media, accion]),
      el("div", { clase: "t-info" }, [
        el("p", { clase: "t-cat", texto: nombreCategoria(p.categoria) + (fs.length > 1 ? " · " + fs.length + " fotos" : "") }),
        el("h3", { clase: "t-titulo" }, [el("button", { type: "button", clase: "t-nombre", onclick: abrir, texto: p.nombre })]),
        el("p", { clase: "t-precio", texto: euros(p.precio) })
      ])
    ]);
  }
  function ordenar(lista) {
    return lista.sort(function (a, b) {
      if (orden === "precio-asc") return a.precio - b.precio;
      if (orden === "precio-desc") return b.precio - a.precio;
      if (orden === "nombre") return a.nombre.localeCompare(b.nombre, "es");
      return ((esNuevo(b) ? 2 : 0) + (b.destacado ? 1 : 0)) - ((esNuevo(a) ? 2 : 0) + (a.destacado ? 1 : 0));
    });
  }
  function pintarRejilla() {
    var cont = $("rejilla");
    if (!cont) return;
    cont.textContent = "";
    var q = normalizar(busqueda).trim();
    var lista = PRODUCTOS
      .filter(function (p) { return PAGINA === "navidad" ? TEMP && p.temporada === TEMP.id : enCategoria(p, filtroActual); })
      .filter(function (p) { return !q || normalizar(p.nombre + " " + p.descripcion + " " + p.categoria + " " + (p.detalles || []).join(" ")).indexOf(q) >= 0; });
    ordenar(lista);
    $("sin-resultados").hidden = lista.length > 0;
    if (PAGINA === "inicio" && $("titulo-catalogo")) $("titulo-catalogo").textContent = filtroActual === "todos" ? "Todos los productos" : nombreCategoria(filtroActual);
    var r = $("resultados"); if (r) r.textContent = lista.length + (lista.length === 1 ? " producto" : " productos") + (q ? " para «" + busqueda.trim() + "»" : "");
    lista.forEach(function (p) { cont.appendChild(tarjeta(p)); });
  }
  function irACategoria(id) {
    filtroActual = id; busqueda = ""; var b = $("buscar"); if (b) b.value = "";
    pintarFiltros(); pintarRejilla();
    var cat = $("catalogo"); if (cat) cat.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function pintarCategorias() {
    var cont = $("categorias");
    if (!cont) return;
    cont.textContent = "";
    CATEGORIAS.filter(function (c) { return c.id !== "todos"; }).forEach(function (c) {
      var n = PRODUCTOS.filter(function (p) { return p.categoria === c.id; }).length;
      var nueva = EN_TEMP && TEMP && c.id === TEMP.id;
      cont.appendChild(el("a", { clase: "cat-tarjeta", href: "#c=" + c.id, onclick: function (ev) { ev.preventDefault(); irACategoria(c.id); history.replaceState(null, "", "#c=" + c.id); } }, [
        el("span", { clase: "cat-foto" + (/\.svg$/.test(c.foto || "") ? " cat-foto-dibujo" : "") }, [c.foto ? el("img", { src: ruta(c.foto), alt: "", loading: "lazy" }) : null, nueva ? el("span", { clase: "ins ins-new", texto: "NEW" }) : null]),
        el("span", { clase: "cat-texto" }, [el("strong", { texto: c.nombre }), el("small", { texto: c.texto || "" }), el("span", { clase: "cat-num", texto: n + " productos →" })])
      ]));
    });
  }
  function pintarFilas() {
    pintarFila("fila-navidad", TEMP && EN_TEMP ? ordenar(PRODUCTOS.filter(function (p) { return p.temporada === TEMP.id; })) : []);
    pintarFila("fila-favoritos", ordenar(PRODUCTOS.filter(function (p) { return !TEMP || p.temporada !== TEMP.id; })).slice(0, 10));
  }
  function pintarFila(id, lista) {
    var cont = $(id);
    if (!cont) return;
    cont.textContent = "";
    lista.forEach(function (p) { cont.appendChild(tarjeta(p)); });
    var sec = cont.closest("[data-fila]");
    if (sec) {
      sec.hidden = !lista.length;
      sec.querySelectorAll("[data-mover]").forEach(function (b) {
        b.onclick = function () { cont.scrollBy({ left: Number(b.getAttribute("data-mover")) * cont.clientWidth * 0.85, behavior: "smooth" }); };
      });
    }
  }

  // ---------- ficha de producto ----------
  var fichaActual = null;
  function grupoColores(nombre, leyenda, seleccionado, alCambiar) {
    var fs = el("fieldset", { clase: "colores" }, [el("legend", { texto: leyenda })]);
    COLORES.forEach(function (c) {
      var input = el("input", { type: "radio", name: nombre, value: c.id });
      if (c.id === seleccionado) input.checked = true;
      input.addEventListener("change", alCambiar);
      var muestra = el("i");
      muestra.style.background = c.hex;
      fs.appendChild(el("label", { clase: "color" }, [input, el("span", null, [muestra, c.nombre])]));
    });
    return fs;
  }
  function valorRadio(nombre) {
    var r = document.querySelector('input[name="' + nombre + '"]:checked');
    return r ? r.value : null;
  }
  function abrirFicha(id) {
    var p = producto(id);
    if (!p) return;
    fichaActual = p;
    $("ficha-titulo").textContent = p.nombre;
    $("ficha-precio").textContent = euros(p.precio);
    $("ficha-descripcion").textContent = p.descripcion;
    var det = $("ficha-detalles"); det.textContent = "";
    (p.detalles || []).forEach(function (d) { det.appendChild(el("li", { texto: d })); });
    $("ficha-cantidad").value = 1;
    $("ficha-aviso").textContent = "";
    $("ficha-plazo").textContent = CFG.plazo || "";
    var anadir = $("anadir");
    anadir.disabled = !!p.agotado;
    anadir.textContent = p.agotado ? "Agotado" : "Añadir a la cesta";

    var opciones = $("ficha-opciones"); opciones.textContent = "";
    var fotoSel = 0, fs = fotosDe(p);
    var ins = $("ficha-insignias");
    if (ins) { ins.textContent = ""; if (esNuevo(p)) ins.appendChild(el("span", { clase: "ins ins-new", texto: "NEW" })); ins.appendChild(el("span", { clase: "ins ins-cat", texto: nombreCategoria(p.categoria) })); if (p.texto) ins.appendChild(el("span", { clase: "ins", texto: "Personalizable" })); }
    var actualizar = function () {
      var img = $("ficha-imagen"); img.textContent = "";
      img.classList.toggle("ficha-imagen-dibujo", p.imagen !== "foto");
      img.appendChild(imagenProducto(p, $("campo-texto") && $("campo-texto").value, valorRadio("base"), valorRadio("relieve"), fotoSel));
      var mini = $("ficha-miniaturas");
      if (mini) {
        mini.textContent = ""; mini.hidden = fs.length < 2;
        if (fs.length > 1) fs.forEach(function (f, k) {
          mini.appendChild(el("button", { type: "button", clase: "mini" + (k === fotoSel ? " activa" : ""), "aria-label": "Foto " + (k + 1) + " de " + fs.length, "aria-pressed": String(k === fotoSel), onclick: function () { fotoSel = k; actualizar(); } }, [el("img", { src: f, alt: "" })]));
        });
      }
    };
    if (p.texto) {
      var input = el("input", { id: "campo-texto", type: "text", maxlength: p.texto.max, placeholder: p.texto.ejemplo, autocomplete: "off" });
      input.addEventListener("input", function () { $("ficha-aviso").textContent = ""; actualizar(); });
      opciones.appendChild(el("div", { clase: "campo" }, [
        el("label", { for: "campo-texto", texto: p.texto.etiqueta }),
        input,
        el("small", { texto: "Máximo " + p.texto.max + " caracteres. Respetamos mayúsculas y tildes." })
      ]));
    }
    if (p.variantes) {
      var sel = el("select", { id: "campo-variante" });
      p.variantes.opciones.forEach(function (o) { sel.appendChild(el("option", { value: o, texto: o })); });
      opciones.appendChild(el("div", { clase: "campo" }, [el("label", { for: "campo-variante", texto: p.variantes.etiqueta }), sel]));
    }
    if (p.colores) {
      opciones.appendChild(grupoColores("base", "Color de la base", "indigo", actualizar));
      opciones.appendChild(grupoColores("relieve", "Color del relieve", "mantequilla", actualizar));
    }
    if (directo(p)) $("ficha-plazo").textContent = "En stock (" + stockDe(p) + (stockDe(p) === 1 ? " disponible" : " disponibles") + "): pagas al momento con tarjeta o Bizum y lo enviamos en 24–48 h laborables.";
    var vinted = $("ficha-vinted");
    vinted.hidden = !(p.vinted && CFG.vinted);
    if (CFG.vinted) vinted.href = CFG.vinted;
    actualizar();
    $("ficha").showModal();
  }
  function anadirDesdeFicha() {
    var p = fichaActual;
    if (!p || p.agotado) return;
    var texto = $("campo-texto") ? $("campo-texto").value.trim() : "";
    if (p.texto && !texto) { $("ficha-aviso").textContent = "Escribe " + p.texto.etiqueta.toLowerCase() + " para continuar."; $("campo-texto").focus(); return; }
    if (p.id === "pack-nombres" && texto.split(",").filter(function (s) { return s.trim(); }).length !== 5) {
      $("ficha-aviso").textContent = "Escribe exactamente 5 nombres separados por comas."; $("campo-texto").focus(); return;
    }
    var cantidad = Math.min(50, Math.max(1, parseInt($("ficha-cantidad").value, 10) || 1));
    var variante = $("campo-variante") ? $("campo-variante").value : "";
    var linea = { id: p.id, texto: texto, variante: variante, base: p.colores ? valorRadio("base") : null, relieve: p.colores ? valorRadio("relieve") : null, cantidad: cantidad };
    var igual = cesta.find(function (l) { return l.id === linea.id && l.texto === linea.texto && (l.variante || "") === linea.variante && l.base === linea.base && l.relieve === linea.relieve; });
    if (igual) igual.cantidad = Math.min(50, igual.cantidad + cantidad); else cesta.push(linea);
    guardar();
    $("ficha").close();
    aviso("Añadido a la cesta: " + p.nombre);
  }

  // ---------- cesta: pasos ----------
  var paso = "lista";
  var datos = { nombre: "", contacto: "", entrega: "envio", direccion: "", notas: "" };
  var pedidoListo = null;

  function descripcionLinea(l) {
    var partes = [];
    if (l.variante) partes.push(l.variante);
    if (l.texto) partes.push("«" + l.texto + "»");
    if (l.base) partes.push("base " + color(l.base).nombre.toLowerCase() + ", relieve " + color(l.relieve).nombre.toLowerCase());
    return partes.join(" · ");
  }

  function pintarCesta() {
    var c = $("cesta-cuerpo");
    c.textContent = "";
    if (paso === "lista") pintarLista(c);
    else if (paso === "datos") pintarDatos(c);
    else pintarResumen(c);
  }

  function pintarLista(c) {
    $("cesta-titulo").textContent = "Tu cesta";
    if (!cesta.length) {
      var vacio = el("div", { clase: "vacia" });
      var ic = svg("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" });
      ic.appendChild(svg("path", { d: "M5 9h14l-1.2 10.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 9Z M9 9V7a3 3 0 0 1 6 0v2" }));
      vacio.appendChild(ic);
      vacio.appendChild(el("p", { texto: "Tu cesta está vacía. ¡Hay ideas esperando a ser impresas!" }));
      vacio.appendChild(el("a", { clase: "boton boton-principal", href: "#catalogo", texto: "Ver el catálogo", onclick: function () { $("cesta").close(); } }));
      c.appendChild(vacio);
      return;
    }
    cesta.forEach(function (l, i) {
      var p = producto(l.id);
      c.appendChild(el("div", { clase: "linea" }, [
        el("div", { clase: "linea-imagen" }, [imagenProducto(p, l.texto, l.base, l.relieve)]),
        el("div", null, [
          el("h3", { texto: p.nombre }),
          descripcionLinea(l) ? el("p", { texto: descripcionLinea(l) }) : null,
          el("div", { clase: "linea-acciones" }, [
            el("button", { clase: "mini", type: "button", "aria-label": "Una menos", texto: "−", onclick: function () { if (l.cantidad > 1) { l.cantidad--; } else { cesta.splice(i, 1); } guardar(); pintarCesta(); } }),
            el("span", { texto: String(l.cantidad) }),
            el("button", { clase: "mini", type: "button", "aria-label": "Una más", texto: "+", onclick: function () { l.cantidad = Math.min(50, l.cantidad + 1); guardar(); pintarCesta(); } }),
            el("button", { clase: "quitar", type: "button", texto: "Quitar", onclick: function () { cesta.splice(i, 1); guardar(); pintarCesta(); } })
          ])
        ]),
        el("strong", { texto: euros(p.precio * l.cantidad) })
      ]));
    });
    var e = envios();
    var falta = e.gratisDesde ? e.gratisDesde - subtotal() : 0;
    c.appendChild(el("div", { clase: "totales" }, [
      el("div", null, [el("span", { texto: "Subtotal" }), el("span", { texto: euros(subtotal()) })]),
      falta > 0 ? el("p", { clase: "nota-plazo", texto: "Te faltan " + euros(falta) + " para el envío gratis en península." }) : null
    ]));
    var pagoActivo = DIRECTO && DIRECTO.pago;
    var pagable = pagoActivo && cesta.every(function (l) { var p = producto(l.id); return directo(p) && !l.texto && l.cantidad <= stockDe(p); });
    if (pagable) {
      c.appendChild(bloquePago());
      c.appendChild(el("button", { clase: "boton-enlace", type: "button", texto: "Prefiero hacer el pedido por mensaje", onclick: function () { paso = "datos"; pintarCesta(); } }));
      return;
    }
    if (pagoActivo && cesta.some(function (l) { return directo(producto(l.id)); }))
      c.appendChild(el("p", { clase: "nota-stock", texto: "Los productos «En stock» se pueden pagar al momento con tarjeta o Bizum si los compras solos. Con productos personalizados, el pedido se hace por mensaje." }));
    c.appendChild(el("button", { clase: "boton boton-principal ancho", type: "button", texto: "Hacer el pedido", onclick: function () { paso = "datos"; pintarCesta(); } }));
  }

  function bloquePago() {
    var e = envios(), caja = el("div", { clase: "pago-directo" });
    caja.appendChild(el("h3", { clase: "pago-titulo", texto: "Envío y pago" }));
    var zona = el("select", { id: "pago-zona" });
    [["peninsula", "Península"], ["baleares", "Islas Baleares"], ["otra", "Canarias, Ceuta o Melilla"]].forEach(function (z) { zona.appendChild(el("option", { value: z[0], texto: z[1] })); });
    zona.value = pagoSel.zona;
    zona.addEventListener("change", function () { pagoSel.zona = zona.value; pintarCesta(); });
    caja.appendChild(el("div", { clase: "campo" }, [el("label", { for: "pago-zona", texto: "¿A dónde lo enviamos?" }), zona]));
    if (pagoSel.zona === "otra") {
      caja.appendChild(el("p", { clase: "nota-stock", texto: "Para Canarias, Ceuta y Melilla calculamos el envío a mano (hay aduana). Haz el pedido por mensaje y te decimos el precio." }));
      caja.appendChild(el("button", { clase: "boton boton-principal ancho", type: "button", texto: "Hacer el pedido por mensaje", onclick: function () { paso = "datos"; pintarCesta(); } }));
      return caja;
    }
    var opciones = (e.metodos || []).map(function (m) { return { id: m.id, nombre: m.nombre, coste: costeEnvio(m.id, pagoSel.zona) }; }).filter(function (o) { return o.coste != null; });
    if (e.recogida) opciones.push({ id: "recogida", nombre: "Recogida en mano", detalle: "Te escribimos para quedar", coste: 0 });
    if (!opciones.length) { caja.appendChild(el("p", { clase: "nota-stock", texto: "No hay envío disponible para este pedido. Haz el pedido por mensaje." })); return caja; }
    if (!opciones.some(function (o) { return o.id === pagoSel.metodo; })) pagoSel.metodo = opciones[0].id;
    var grupo = el("div", { clase: "opciones-entrega", role: "radiogroup", "aria-label": "Forma de envío" });
    opciones.forEach(function (o) {
      var input = el("input", { type: "radio", name: "pago-metodo", value: o.id });
      if (o.id === pagoSel.metodo) input.checked = true;
      input.addEventListener("change", function () { pagoSel.metodo = o.id; pintarCesta(); });
      grupo.appendChild(el("label", { clase: "opcion" }, [input, el("span", null, [el("strong", { texto: o.nombre }), el("br"), o.detalle ? o.detalle + " · " : "", o.coste === 0 ? "Gratis" : euros(o.coste)])]));
    });
    caja.appendChild(grupo);
    var envio = opciones.filter(function (o) { return o.id === pagoSel.metodo; })[0].coste, total = subtotal() + envio;
    caja.appendChild(el("div", { clase: "totales" }, [
      el("div", null, [el("span", { texto: "Envío" }), el("span", { texto: envio === 0 ? "Gratis" : euros(envio) })]),
      el("div", { clase: "total-final" }, [el("span", { texto: "Total" }), el("strong", { texto: euros(total) })])
    ]));
    var error = el("p", { clase: "aviso", role: "alert" });
    var boton = el("button", { clase: "boton boton-principal ancho boton-pagar", type: "button", texto: "Pagar " + euros(total) });
    boton.addEventListener("click", function () { pagar(boton, error); });
    caja.appendChild(error);
    caja.appendChild(boton);
    caja.appendChild(el("p", { clase: "pago-seguro", texto: "Tarjeta, Apple Pay, Google Pay o Bizum. Pago seguro con Stripe: nunca vemos los datos de tu tarjeta." }));
    return caja;
  }
  function pagar(boton, error) {
    if (!CFG.api) return;
    boton.disabled = true; var t = boton.textContent; boton.textContent = "Abriendo el pago seguro…"; error.textContent = "";
    var items = cesta.map(function (l) { var p = producto(l.id), f = fotosDe(p)[0]; return { id: l.id, cantidad: l.cantidad, nombre: p.nombre, foto: f ? new URL(f, location.href).href : "" }; });
    fetch(CFG.api, { method: "POST", body: JSON.stringify({ accion: "pagar", items: items, zona: pagoSel.zona, metodo: pagoSel.metodo }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j && j.url) { try { sessionStorage.setItem("labki-pago", "1"); } catch (e) { /* nada */ } location.href = j.url; return; }
        throw new Error((j && j.error) || "No se ha podido abrir el pago.");
      })
      .catch(function (e) { error.textContent = e.message || "No se ha podido abrir el pago. Inténtalo de nuevo."; boton.disabled = false; boton.textContent = t; cargarDirecto(); });
  }
  function cargarDirecto() {
    if (!CFG.api || !window.fetch) return;
    fetch(CFG.api + "?accion=tienda").then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.ok) return;
      DIRECTO = j;
      Object.keys(j.productos || {}).forEach(function (id) { var p = producto(id); if (p && directo(p)) p.precio = j.productos[id].precio; });
      pintarRejilla(); pintarFilas();
      if ($("cesta").open && paso === "lista") pintarCesta();
      if ($("ficha").open && fichaActual && directo(fichaActual)) abrirFicha(fichaActual.id);
      document.querySelectorAll("[data-cfg=envio-gratis]").forEach(function (n) { var g = envios().gratisDesde; n.textContent = g ? "Envío gratis desde " + euros(g) + " en península" : "Envío a toda España"; });
    }).catch(function () { /* sin conexión con el panel: la tienda funciona igual por mensaje */ });
  }

  function campo(id, etiqueta, tipo, valor, extra) {
    var input = tipo === "textarea" ? el("textarea", Object.assign({ id: id, rows: 3 }, extra || {})) : el("input", Object.assign({ id: id, type: tipo }, extra || {}));
    input.value = valor || "";
    return el("div", { clase: "campo" }, [el("label", { for: id, texto: etiqueta }), input]);
  }

  function pintarDatos(c) {
    $("cesta-titulo").textContent = "Tus datos";
    c.appendChild(el("button", { clase: "paso-atras", type: "button", texto: "‹ Volver a la cesta", onclick: function () { paso = "lista"; pintarCesta(); } }));
    var form = el("form", { novalidate: "" });
    form.style.display = "grid"; form.style.gap = "14px";
    form.appendChild(campo("d-nombre", "Nombre", "text", datos.nombre, { autocomplete: "name", required: "" }));
    form.appendChild(campo("d-contacto", "Teléfono o usuario de Instagram", "text", datos.contacto, { autocomplete: "tel", required: "" }));
    var e = CFG.envio || {}, r = CFG.recogida || {};
    var opciones = el("div", { clase: "opciones-entrega", role: "radiogroup", "aria-label": "Entrega" });
    var opcion = function (valor, titulo, detalle) {
      var input = el("input", { type: "radio", name: "entrega", value: valor });
      if (datos.entrega === valor) input.checked = true;
      input.addEventListener("change", function () { datos.entrega = valor; $("bloque-direccion").hidden = valor !== "envio"; });
      return el("label", { clase: "opcion" }, [input, el("span", null, [el("strong", { texto: titulo }), el("br"), detalle])]);
    };
    var ce = costeEnvio("correos", "peninsula");
    var textoEnvio = (e.texto || "Envío") + " · " + (ce === 0 ? "gratis" : ce == null ? "te decimos el precio" : euros(ce) + " en península") + (envios().gratisDesde ? " (gratis desde " + euros(envios().gratisDesde) + ")" : "") + ". A islas te confirmamos el precio.";
    opciones.appendChild(opcion("envio", "Envío a casa", textoEnvio));
    if (r.activa) opciones.appendChild(opcion("recogida", "Recogida en mano", r.texto || "Gratis"));
    form.appendChild(el("div", { clase: "campo" }, [el("span", { clase: "grupo-titulo", texto: "Entrega" }), opciones]));
    var dir = campo("d-direccion", "Dirección de envío (calle, número, código postal y ciudad)", "textarea", datos.direccion, { autocomplete: "street-address" });
    dir.id = "bloque-direccion"; dir.hidden = datos.entrega !== "envio";
    form.appendChild(dir);
    form.appendChild(campo("d-notas", "¿Algo que debamos saber? (opcional)", "textarea", datos.notas));
    var error = el("p", { clase: "aviso", role: "alert" });
    form.appendChild(error);
    form.appendChild(el("button", { clase: "boton boton-principal ancho", type: "submit", texto: "Preparar mi pedido" }));
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      datos.nombre = $("d-nombre").value.trim();
      datos.contacto = $("d-contacto").value.trim();
      datos.direccion = $("d-direccion").value.trim();
      datos.notas = $("d-notas").value.trim();
      if (!datos.nombre || !datos.contacto) { error.textContent = "Necesitamos tu nombre y un teléfono o usuario para hablar contigo."; return; }
      if (datos.entrega === "envio" && datos.direccion.length < 10) { error.textContent = "Escribe la dirección completa para el envío."; return; }
      pedidoListo = crearPedido();
      paso = "resumen"; pintarCesta();
    });
    c.appendChild(form);
  }

  function codigoPedido() {
    var d = new Date();
    var f = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
    var letras = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", r = "";
    var al = new Uint32Array(4); (window.crypto || window.msCrypto).getRandomValues(al);
    for (var i = 0; i < 4; i++) r += letras[al[i] % letras.length];
    return "LBK-" + f + "-" + r;
  }

  function crearPedido() {
    var envio = gastosEnvio(datos.entrega);
    var sub = subtotal();
    var codigo = codigoPedido();
    var lineas = cesta.map(function (l) {
      var p = producto(l.id);
      return { id: p.id, n: p.nombre, q: l.cantidad, p: p.precio, t: l.texto || "", v: l.variante || "", b: l.base ? color(l.base).nombre : "", r: l.relieve ? color(l.relieve).nombre : "" };
    });
    var datosPanel = { v: 1, c: codigo, f: new Date().toISOString(), n: datos.nombre, k: datos.contacto, e: datos.entrega, d: datos.entrega === "envio" ? datos.direccion : "", o: datos.notas, i: lineas, s: sub, x: envio, T: sub + envio };
    var texto = "¡Hola, Labki! Quiero hacer este pedido:\n\n";
    lineas.forEach(function (l) {
      texto += "• " + l.q + " × " + l.n + " — " + euros(l.p * l.q) + "\n";
      if (l.v) texto += "   Modelo: " + l.v + "\n";
      if (l.t) texto += "   Texto: " + l.t + "\n";
      if (l.b) texto += "   Colores: base " + l.b.toLowerCase() + ", relieve " + l.r.toLowerCase() + "\n";
    });
    texto += "\nSubtotal: " + euros(sub) + "\n";
    texto += datos.entrega === "envio" ? "Envío: " + (envio ? euros(envio) : "gratis") + "\n" : "Entrega: recogida en mano\n";
    texto += "TOTAL: " + euros(sub + envio) + "\n\n";
    texto += "Nombre: " + datos.nombre + "\nContacto: " + datos.contacto + "\n";
    if (datos.entrega === "envio") texto += "Dirección: " + datos.direccion + "\n";
    if (datos.notas) texto += "Notas: " + datos.notas + "\n";
    texto += "\nCódigo de pedido: " + codigo + "\n";
    // Línea para el panel de pedidos de Labki (no hace falta tocarla)
    texto += "#LABKI:" + btoa(unescape(encodeURIComponent(JSON.stringify(datosPanel)))) + "#";
    return { codigo: codigo, texto: texto, total: sub + envio };
  }

  function copiar(texto) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(texto);
    var ta = el("textarea"); ta.value = texto; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) { /* nada */ }
    ta.remove();
    return Promise.resolve();
  }

  function pintarResumen(c) {
    $("cesta-titulo").textContent = pedidoListo.tipo === "presupuesto" ? "Envía tu solicitud" : "Envía tu pedido";
    if (pedidoListo.tipo !== "presupuesto") c.appendChild(el("button", { clase: "paso-atras", type: "button", texto: "‹ Cambiar mis datos", onclick: function () { paso = "datos"; pintarCesta(); } }));
    c.appendChild(el("p", null, [pedidoListo.tipo === "presupuesto" ? "Tu código de solicitud es " : "Tu código de pedido es ", el("span", { clase: "codigo", texto: pedidoListo.codigo }), ". Elige cómo enviárnoslo y te responderemos para confirmar."]));
    var visible = pedidoListo.texto.replace(/\n#LABKI:[^#]*#$/, "");
    c.appendChild(el("div", { clase: "resumen-pedido", texto: visible }));
    if (CFG.pago) c.appendChild(el("p", { clase: "nota-plazo", texto: "Pago: " + CFG.pago + "." }));
    var botones = el("div", { clase: "enviar" });
    if (CFG.whatsapp) {
      botones.appendChild(el("a", { clase: "boton boton-principal", href: "https://wa.me/" + encodeURIComponent(CFG.whatsapp) + "?text=" + encodeURIComponent(pedidoListo.texto), target: "_blank", rel: "noopener noreferrer", texto: "Enviar por WhatsApp" }));
    }
    botones.appendChild(el("button", {
      clase: "boton " + (CFG.whatsapp ? "boton-secundario" : "boton-principal"), type: "button", texto: "Copiar y abrir Instagram",
      onclick: function () {
        copiar(pedidoListo.texto).then(function () {
          aviso("Pedido copiado: pégalo en el chat de Instagram");
          window.open("https://ig.me/m/" + encodeURIComponent(CFG.instagram || "labki_3d"), "_blank", "noopener");
        });
      }
    }));
    if (CFG.email) {
      botones.appendChild(el("a", { clase: "boton boton-secundario", href: "mailto:" + CFG.email + "?subject=" + encodeURIComponent("Pedido " + pedidoListo.codigo) + "&body=" + encodeURIComponent(pedidoListo.texto), texto: "Enviar por email" }));
    }
    botones.appendChild(el("button", { clase: "paso-atras", type: "button", texto: "Solo copiar el pedido", onclick: function () { copiar(pedidoListo.texto).then(function () { aviso("Pedido copiado"); }); } }));
    c.appendChild(botones);
    var esPresupuesto = pedidoListo.tipo === "presupuesto";
    c.appendChild(el("button", {
      clase: "boton boton-secundario ancho", type: "button", texto: esPresupuesto ? "Ya la he enviado" : "Ya lo he enviado, vaciar la cesta",
      onclick: function () {
        if (esPresupuesto) { $("f-presupuesto").reset(); } else { cesta = []; guardar(); }
        paso = "lista"; pedidoListo = null; $("cesta").close(); aviso("¡Gracias! Te respondemos muy pronto.");
      }
    }));
  }

  // ---------- presupuesto a medida ----------
  function enviarPresupuesto(ev) {
    ev.preventDefault();
    var v = function (id) { return ($(id).value || "").trim(); };
    var err = $("pr-error"); err.textContent = "";
    if (v("pr-desc").length < 10) { err.textContent = "Cuéntanos un poco más qué necesitas (al menos una frase)."; $("pr-desc").focus(); return; }
    if (!v("pr-nombre") || !v("pr-contacto")) { err.textContent = "Necesitamos tu nombre y un teléfono o usuario para responderte."; return; }
    var enlace = v("pr-enlace");
    if (enlace && !/^https?:\/\//i.test(enlace)) enlace = "https://" + enlace;
    var cantidad = Math.max(1, Math.min(500, parseInt(v("pr-cantidad"), 10) || 1));
    var codigo = codigoPedido();
    var detalle = [v("pr-desc"), v("pr-medidas") ? "Medidas: " + v("pr-medidas") : "", v("pr-colores") ? "Colores: " + v("pr-colores") : "", enlace ? "Referencia: " + enlace : ""].filter(Boolean).join(" · ");
    var datosPanel = { v: 1, t: "presupuesto", c: codigo, f: new Date().toISOString(), n: v("pr-nombre"), k: v("pr-contacto"), e: "envio", d: "", o: (v("pr-fecha") ? "Lo quiere para el " + v("pr-fecha") + ". " : "") + "Presupuesto a medida: falta poner precio.", lim: v("pr-fecha"),
      i: [{ id: "a-medida", n: "A medida: " + v("pr-tipo"), q: cantidad, p: 0, t: detalle, v: "", b: "", r: "" }], s: 0, x: 0, T: 0 };
    var texto = "¡Hola, Labki! Quiero pedir un presupuesto:\n\n";
    texto += "• Qué: " + v("pr-tipo") + "\n• Descripción: " + v("pr-desc") + "\n";
    if (v("pr-medidas")) texto += "• Medidas: " + v("pr-medidas") + "\n";
    texto += "• Cantidad: " + cantidad + "\n";
    if (v("pr-colores")) texto += "• Colores: " + v("pr-colores") + "\n";
    if (v("pr-fecha")) texto += "• Para el: " + new Date(v("pr-fecha") + "T12:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long" }) + "\n";
    if (enlace) texto += "• Referencia: " + enlace + "\n";
    texto += "\nNombre: " + v("pr-nombre") + "\nContacto: " + v("pr-contacto") + "\n\nCódigo de solicitud: " + codigo + "\n";
    texto += "#LABKI:" + btoa(unescape(encodeURIComponent(JSON.stringify(datosPanel)))) + "#";
    pedidoListo = { codigo: codigo, texto: texto, total: 0, tipo: "presupuesto" };
    paso = "resumen"; pintarCesta(); $("cesta").showModal();
  }

  // ---------- inicio ----------
  function iniciar() {
    if ($("anio")) $("anio").textContent = new Date().getFullYear();
    if (CFG.pago && $("paso-pago")) $("paso-pago").textContent = "Te respondemos para confirmar. Pago: " + CFG.pago + ".";
    if (CFG.plazo && $("paso-plazo")) $("paso-plazo").textContent = CFG.plazo + ", revisando cada pieza a mano.";
    if (CFG.plazo && $("faq-plazo")) $("faq-plazo").textContent = CFG.plazo + ". Si lo necesitas para una fecha, dínoslo en las notas.";
    document.querySelectorAll("[data-cfg]").forEach(function (n) {
      var k = n.getAttribute("data-cfg"), e = CFG.envio || {};
      if (k === "envio-gratis") n.textContent = e.gratisDesde ? "Envío gratis desde " + euros(e.gratisDesde) + " en península" : "Envío a toda España";
      if (k === "plazo") n.textContent = CFG.plazo || "";
      if (k === "pago") n.textContent = CFG.pago ? "Pago: " + CFG.pago.split(" cuando")[0] : "";
    });
    var m = location.hash.match(/^#c=([\w-]+)/);
    if (m && CATEGORIAS.some(function (c) { return c.id === m[1]; })) filtroActual = m[1];
    var q = (location.search.match(/[?&]q=([^&]+)/) || [])[1];
    if (q) { busqueda = decodeURIComponent(q.replace(/\+/g, " ")); if ($("buscar")) $("buscar").value = busqueda; }
    pintarFiltros();
    pintarRejilla();
    pintarCategorias();
    pintarFilas();
    if (PAGINA === "navidad" && $("fuera-temporada")) $("fuera-temporada").hidden = EN_TEMP;
    var buscar = $("buscar");
    if (buscar) {
      buscar.addEventListener("input", function () {
        busqueda = buscar.value;
        if (PAGINA !== "inicio" && PAGINA !== "navidad") return;
        if (busqueda && filtroActual !== "todos" && PAGINA === "inicio") { filtroActual = "todos"; pintarFiltros(); }
        pintarRejilla();
        var cat = $("catalogo");
        if (cat && busqueda && cat.getBoundingClientRect().top > window.innerHeight * 0.6) cat.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      buscar.closest("form") && buscar.closest("form").addEventListener("submit", function (ev) { ev.preventDefault(); var cat = $("catalogo"); if (cat) cat.scrollIntoView({ behavior: "smooth", block: "start" }); });
    }
    document.querySelectorAll("[data-cat]").forEach(function (a) {
      if (PAGINA !== "inicio") return;
      a.addEventListener("click", function (ev) { ev.preventDefault(); irACategoria(a.getAttribute("data-cat")); history.replaceState(null, "", "#c=" + a.getAttribute("data-cat")); var men = document.querySelector(".menu-movil"); if (men) men.open = false; });
    });
    if ($("ordenar")) $("ordenar").addEventListener("change", function () { orden = $("ordenar").value; pintarRejilla(); });
    if ($("f-presupuesto")) $("f-presupuesto").addEventListener("submit", enviarPresupuesto);
    guardar();
    $("anadir").addEventListener("click", anadirDesdeFicha);
    $("menos").addEventListener("click", function () { var i = $("ficha-cantidad"); i.value = Math.max(1, (parseInt(i.value, 10) || 1) - 1); });
    $("mas").addEventListener("click", function () { var i = $("ficha-cantidad"); i.value = Math.min(50, (parseInt(i.value, 10) || 1) + 1); });
    $("abrir-cesta").addEventListener("click", function () { if (paso === "resumen" && !pedidoListo) paso = "lista"; pintarCesta(); $("cesta").showModal(); });
    // Cerrar los diálogos al pulsar fuera
    ["ficha", "cesta"].forEach(function (id) {
      $(id).addEventListener("click", function (ev) { if (ev.target === $(id)) $(id).close(); });
    });
    // Enlace directo a un producto: tienda/#p=llavero-nombre
    var mp = location.hash.match(/^#p=([\w-]+)/);
    if (mp && producto(mp[1])) abrirFicha(mp[1]);
    if (location.hash === "#cesta") { pintarCesta(); $("cesta").showModal(); }
    window.addEventListener("hashchange", function () { var h = location.hash.match(/^#p=([\w-]+)/); if (h && producto(h[1])) abrirFicha(h[1]); });
    cargarDirecto();
    if (m && PAGINA === "inicio") setTimeout(function () { var cat = $("catalogo"); if (cat) cat.scrollIntoView({ block: "start" }); }, 50);
  }
  iniciar();
})();
