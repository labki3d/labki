// =====================================================================
//  CATÁLOGO LABKI — productos y precios DE EJEMPLO: cambiadlos por los reales
// ---------------------------------------------------------------------
//  id          identificador sin espacios (no lo cambies si ya hay pedidos)
//  nombre      nombre que ve el cliente
//  categoria   "personalizados" | "labki" | "packs"
//  precio      en euros (usa punto para decimales: 6.5)
//  imagen      ruta de la imagen, o "nombre" para la vista previa en vivo
//  texto       campo personalizable: { etiqueta, max, ejemplo } o null
//  colores     true si el cliente elige color de base y de relieve
//  destacado   sale primero en la portada
//  agotado     true para mostrarlo sin poder comprarlo
// =====================================================================
window.LABKI_PRODUCTOS = [
  {
    id: "llavero-nombre",
    nombre: "Llavero con tu nombre",
    categoria: "personalizados",
    precio: 6.5,
    imagen: "nombre",
    descripcion: "Tu nombre (o el de quien quieras) en relieve, a dos colores. Perfecto para regalar, para las llaves o la mochila.",
    detalles: ["Unos 6 cm de ancho", "PLA en dos colores", "Anilla metálica incluida"],
    texto: { etiqueta: "Nombre o palabra", max: 12, ejemplo: "Lucía" },
    colores: true,
    destacado: true,
  },
  {
    id: "llavero-qr",
    nombre: "Llavero QR con tu enlace",
    categoria: "personalizados",
    precio: 8.9,
    imagen: "img/llavero-qr.svg",
    descripcion: "Un QR impreso en relieve que abre tu Instagram, tu web o lo que tú quieras. Cada cuadradito mide lo justo para que el móvil lo lea a la primera.",
    detalles: ["4 × 6,5 cm", "Base clara y QR oscuro, para que se lea bien", "Anilla metálica incluida"],
    texto: { etiqueta: "Enlace del QR", max: 120, ejemplo: "instagram.com/tu_usuario" },
    colores: false,
    destacado: true,
  },
  {
    id: "pack-nombres",
    nombre: "Pack de 5 llaveros con nombre",
    categoria: "packs",
    precio: 27,
    imagen: "nombre",
    descripcion: "Para bodas, cumpleaños, equipos o clases. Cinco llaveros con nombres distintos, mismos colores.",
    detalles: ["Escribe los 5 nombres separados por comas", "PLA en dos colores", "Anillas incluidas"],
    texto: { etiqueta: "Los 5 nombres, separados por comas", max: 80, ejemplo: "Ana, Leo, Marta, Pablo, Sara" },
    colores: true,
    destacado: true,
  },
  {
    id: "llavero-sello",
    nombre: "Llavero sello Labki",
    categoria: "labki",
    precio: 5,
    imagen: "img/llavero-sello.svg",
    descripcion: "Nuestro sello ondulado en versión llavero, con las capas de la impresión en las letras.",
    detalles: ["5 cm de diámetro", "PLA en dos colores", "Anilla metálica incluida"],
    texto: null,
    colores: true,
    destacado: false,
  },
  {
    id: "llavero-labki",
    nombre: "Llavero Labki",
    categoria: "labki",
    precio: 5,
    imagen: "img/llavero-labki.svg",
    descripcion: "La palabra Labki recortada, con su destello sobre la «i».",
    detalles: ["6,7 × 2,8 cm", "PLA en dos colores", "Anilla metálica incluida"],
    texto: null,
    colores: true,
    destacado: false,
  },
  {
    id: "llavero-i",
    nombre: "Llavero «i» mini",
    categoria: "labki",
    precio: 3.5,
    imagen: "img/llavero-isotipo.svg",
    descripcion: "Pequeño y resistente: la «i» de idea con su chispa. Ideal como detalle.",
    detalles: ["3,2 × 3,2 cm", "PLA en dos colores", "Anilla metálica incluida"],
    texto: null,
    colores: true,
    destacado: false,
  },
];

// Colores de filamento que puede elegir el cliente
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
  { id: "personalizados", nombre: "Personalizados" },
  { id: "packs", nombre: "Packs" },
  { id: "labki", nombre: "Colección Labki" },
];
