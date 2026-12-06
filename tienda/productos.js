// =====================================================================
//  CATÁLOGO LABKI
// ---------------------------------------------------------------------
//  Los productos de Navidad y joyeros son los de Vinted (precios de Vinted,
//  sin la protección al comprador). Los llaveros son NUEVOS: sus precios
//  son de ejemplo, cambiadlos antes de publicar.
//
//  id          identificador sin espacios (no lo cambies si ya hay pedidos)
//  nombre      nombre que ve el cliente
//  categoria   "navidad" | "joyeros" | "personalizados" | "llaveros"
//  precio      en euros (usa punto para decimales: 6.5)
//  imagen      "foto" → busca tienda/img/fotos/<id>.jpg (si no está, sale un
//              dibujo de Labki); "nombre" → vista previa en vivo; o una ruta
//  texto       campo personalizable: { etiqueta, max, ejemplo } o null
//  variantes   { etiqueta, opciones: [...] } o null
//  colores     true si el cliente elige color de base y de relieve
//  vinted      true si también está a la venta en Vinted
//  fotos       lista de fotos en img/fotos (la primera es la principal)
//  temporada   "navidad": sale en la página de Navidad y con la marca NEW
//              mientras dure la temporada (ver config.js)
//  destacado   sale primero
//  agotado     true para mostrarlo sin poder comprarlo
// =====================================================================
window.LABKI_PRODUCTOS = [
  // ---------- Navidad (Vinted) ----------
  { id: "belen-iluminado", fotos: ["belen-iluminado.jpg"], temporada: "navidad", nombre: "Belén decorativo iluminado", categoria: "navidad", precio: 20, imagen: "foto",
    descripcion: "Un belén completo que se ilumina por dentro. La pieza central de la Navidad en casa.",
    detalles: ["Impreso en 3D y terminado a mano"], vinted: true, destacado: true },
  { id: "reyes-magos", fotos: ["reyes-magos.jpg"], temporada: "navidad", nombre: "Figuras de los Reyes Magos", categoria: "navidad", precio: 14.99, imagen: "foto",
    descripcion: "Melchor, Gaspar y Baltasar para completar el belén.",
    detalles: ["Impreso en 3D y terminado a mano"], vinted: true, destacado: true },
  { id: "belen-portal-led", fotos: ["belen-portal-led.jpg"], temporada: "navidad", nombre: "Belén con portal para luz LED", categoria: "navidad", precio: 7.99, imagen: "foto",
    descripcion: "Belén con portal preparado para poner una luz LED dentro.",
    detalles: ["Impreso en 3D", "Hueco para luz LED"], vinted: true, destacado: true },
  { id: "belen-decorativo", fotos: ["belen-iluminado.jpg"], temporada: "navidad", nombre: "Belén decorativo", categoria: "navidad", precio: 5.99, imagen: "foto",
    descripcion: "Un belén sencillo y bonito para cualquier rincón.",
    detalles: ["Impreso en 3D"], vinted: true },
  { id: "figura-vela", fotos: ["figura-vela.jpg", "reno-portavelas.jpg"], temporada: "navidad", nombre: "Figura navideña con base para vela o LED", categoria: "navidad", precio: 5, imagen: "foto",
    descripcion: "Figura de Navidad con base para poner una vela o una luz LED.",
    detalles: ["Impreso en 3D", "Usa preferiblemente vela LED"], vinted: true },
  { id: "reno-portavelas", fotos: ["reno-portavelas.jpg", "figura-vela.jpg"], temporada: "navidad", nombre: "Reno porta velas", categoria: "navidad", precio: 3.99, imagen: "foto",
    descripcion: "Figura navideña de reno con hueco para vela.",
    detalles: ["Impreso en 3D", "Usa preferiblemente vela LED"], vinted: true },
  { id: "cascanueces", fotos: ["cascanueces.jpg"], temporada: "navidad", nombre: "Cascanueces navideño", categoria: "navidad", precio: 3.99, imagen: "foto",
    descripcion: "Cascanueces decorativo, un clásico de la Navidad.",
    detalles: ["Impreso en 3D", "Decorativo"], vinted: true },
  { id: "bandeja-pueblito", fotos: ["bandeja-pueblito.jpg"], temporada: "navidad", nombre: "Bandeja navideña de pueblito", categoria: "navidad", precio: 2.99, imagen: "foto",
    descripcion: "Bandeja decorativa con forma de pueblito navideño.",
    detalles: ["Impreso en 3D"], vinted: true },
  { id: "mini-arbol", fotos: ["mini-arbol.jpg"], temporada: "navidad", nombre: "Mini árbol de Navidad con estrella", categoria: "navidad", precio: 2.99, imagen: "foto",
    descripcion: "Un arbolito con su estrella para la mesa, una estantería o un escritorio.",
    detalles: ["Impreso en 3D"], vinted: true },
  { id: "angel-calado", fotos: ["angel-calado.jpg"], temporada: "navidad", nombre: "Ángel navideño calado", categoria: "navidad", precio: 1.5, imagen: "foto",
    descripcion: "Ángel con diseño calado, para colgar o para regalar.",
    detalles: ["Impreso en 3D"], vinted: true },
  { id: "angel-blanco", fotos: ["angel-calado.jpg"], temporada: "navidad", nombre: "Ángel blanco calado", categoria: "navidad", precio: 1, imagen: "foto",
    descripcion: "Figura de ángel blanco con diseño calado.",
    detalles: ["Impreso en 3D"], vinted: true },

  // ---------- Personalizados (Vinted) ----------
  { id: "adorno-infantil", fotos: ["adorno-infantil.jpg", "adorno-infantil-2.jpg", "adorno-infantil-3.jpg"], nombre: "Adorno infantil personalizable", categoria: "personalizados", precio: 8.99, imagen: "foto",
    descripcion: "Adorno para la habitación de los peques, con su nombre.",
    detalles: ["Impreso en 3D", "Personalizado con nombre"],
    texto: { etiqueta: "Nombre", max: 14, ejemplo: "Martina" }, vinted: true, destacado: true },
  { id: "adorno-nombre", fotos: ["adorno-nombre.jpg", "adorno-nombre-2.jpg"], temporada: "navidad", nombre: "Adorno de árbol con nombre", categoria: "personalizados", precio: 2.99, imagen: "foto",
    descripcion: "Adorno para el árbol de Navidad con el nombre que quieras.",
    detalles: ["Impreso en 3D", "Personalizado con nombre"],
    texto: { etiqueta: "Nombre", max: 14, ejemplo: "Hugo" }, vinted: true, destacado: true },

  // ---------- Joyeros (Vinted) ----------
  { id: "porta-anillos", fotos: ["porta-anillos.jpg"], nombre: "Porta anillos y joyero", categoria: "joyeros", precio: 6, imagen: "foto",
    descripcion: "Para guardar anillos, cadenas y pulseras cuando vas al gym, o llevarlos en el bolso, la cartera o la mochila.",
    detalles: ["Impreso en 3D", "Para anillos, cadenas y pulseras"],
    variantes: { etiqueta: "Modelo", opciones: ["Clásico", "Para gym, bolso o mochila", "Para gym, bolso, cartera y mochila", "Kettlebell"] },
    vinted: true, destacado: true },

  // ---------- Llaveros (NUEVOS · precios de ejemplo) ----------
  { id: "llavero-nombre", nombre: "Llavero con tu nombre", categoria: "llaveros", precio: 6.5, imagen: "nombre",
    descripcion: "Tu nombre (o el de quien quieras) en relieve, a dos colores. Para las llaves o la mochila.",
    detalles: ["Unos 6 cm de ancho", "Dos colores", "Anilla metálica incluida"],
    texto: { etiqueta: "Nombre o palabra", max: 12, ejemplo: "Lucía" }, colores: true },
  { id: "llavero-qr", nombre: "Llavero QR con tu enlace", categoria: "llaveros", precio: 8.9, imagen: "img/llavero-qr.svg",
    descripcion: "Un QR impreso en relieve que abre tu Instagram, tu web o lo que quieras.",
    detalles: ["4 × 6,5 cm", "Base clara y QR oscuro, para que se lea bien", "Anilla metálica incluida"],
    texto: { etiqueta: "Enlace del QR", max: 120, ejemplo: "instagram.com/tu_usuario" } },
  { id: "pack-nombres", nombre: "Pack de 5 llaveros con nombre", categoria: "llaveros", precio: 27, imagen: "nombre",
    descripcion: "Para bodas, cumpleaños, equipos o clases. Cinco nombres distintos, mismos colores.",
    detalles: ["Escribe los 5 nombres separados por comas", "Dos colores", "Anillas incluidas"],
    texto: { etiqueta: "Los 5 nombres, separados por comas", max: 80, ejemplo: "Ana, Leo, Marta, Pablo, Sara" }, colores: true },
  { id: "llavero-sello", nombre: "Llavero sello Labki", categoria: "llaveros", precio: 5, imagen: "img/llavero-sello.svg",
    descripcion: "Nuestro sello ondulado en versión llavero.", detalles: ["5 cm de diámetro", "Dos colores", "Anilla metálica incluida"], colores: true },
  { id: "llavero-labki", nombre: "Llavero Labki", categoria: "llaveros", precio: 5, imagen: "img/llavero-labki.svg",
    descripcion: "La palabra Labki recortada, con su destello sobre la «i».", detalles: ["6,7 × 2,8 cm", "Dos colores", "Anilla metálica incluida"], colores: true },
  { id: "llavero-i", nombre: "Llavero «i» mini", categoria: "llaveros", precio: 3.5, imagen: "img/llavero-isotipo.svg",
    descripcion: "La «i» de idea con su chispa. Pequeño y resistente.", detalles: ["3,2 × 3,2 cm", "Dos colores", "Anilla metálica incluida"], colores: true },
];

// Colores de filamento que puede elegir el cliente (solo en productos con colores: true)
window.LABKI_COLORES = [
  { id: "indigo", nombre: "Índigo", hex: "#45357F" },
  { id: "azul", nombre: "Azul", hex: "#4F84CB" },
  { id: "mantequilla", nombre: "Mantequilla", hex: "#F6E59B" },
  { id: "crema", nombre: "Crema", hex: "#FBF3D2" },
  { id: "blanco", nombre: "Blanco", hex: "#FFFFFF" },
  { id: "negro", nombre: "Negro", hex: "#1F1A33" },
];

window.LABKI_CATEGORIAS = [
  { id: "todos", nombre: "Todo" },
  { id: "navidad", nombre: "Navidad", foto: "img/fotos/angel-calado.jpg", texto: "Belenes, ángeles, árboles y figuras con luz" },
  { id: "personalizados", nombre: "Personalizados", foto: "img/fotos/adorno-infantil.jpg", texto: "Con el nombre que tú quieras" },
  { id: "joyeros", nombre: "Joyeros", foto: "img/fotos/porta-anillos.jpg", texto: "Para anillos, cadenas y pulseras" },
  { id: "llaveros", nombre: "Llaveros", foto: "img/llavero-labki.svg", texto: "Con tu nombre, QR o el sello Labki" },
];
