// =====================================================================
//  AJUSTES DE LA TIENDA LABKI — cambia aquí los datos sin tocar el resto
// =====================================================================
window.LABKI_CONFIG = {
  // Dónde recibís los pedidos. Rellenad al menos uno.
  // WhatsApp: número con prefijo y sin espacios, p. ej. "34600111222".
  whatsapp: "",
  // Email: si lo ponéis, aparece el botón «Enviar por email».
  email: "",
  // Instagram (siempre activo): el pedido se copia y se abre el chat.
  instagram: "labki_3d",
  // Vuestra tienda de Vinted (botón «También en Vinted» en los productos que lo tienen)
  vinted: "https://www.vinted.es/brand/16168733-labki",

  // Envío (EJEMPLO, poned vuestro precio real)
  envio: {
    precio: 4.5,          // € por pedido
    gratisDesde: 30,      // € — pon 0 para no ofrecer envío gratis
    texto: "Envío por correo certificado",
  },
  recogida: {
    activa: true,
    texto: "Recogida en mano (os ponéis de acuerdo con nosotros)",
  },

  // Cómo se paga (se muestra en el resumen del pedido)
  pago: "Bizum o transferencia cuando confirmemos el pedido",

  // Plazo orientativo (EJEMPLO; se muestra en la ficha y en el pedido)
  plazo: "Preparamos cada pedido en 3–7 días",

  // Temporada: los productos con temporada "navidad" salen en la página de
  // Navidad, con la marca NEW y el banner de portada, SOLO entre estas fechas
  // (mes-día, ambas incluidas). Fuera de ellas desaparecen solos.
  temporada: { id: "navidad", nombre: "Navidad", desde: "11-01", hasta: "01-06" },
};

// ¿Estamos en temporada? (se puede probar con ?temporada=si o ?temporada=no)
(function () {
  var t = window.LABKI_CONFIG.temporada, h = new Date(), md = ("0" + (h.getMonth() + 1)).slice(-2) + "-" + ("0" + h.getDate()).slice(-2);
  var dentro = !!t && (t.desde <= t.hasta ? md >= t.desde && md <= t.hasta : md >= t.desde || md <= t.hasta);
  var q = (location.search.match(/[?&]temporada=(si|no)/) || [])[1];
  if (q) dentro = q === "si";
  window.LABKI_EN_TEMPORADA = dentro;
  document.documentElement.classList.toggle("en-temporada", dentro);
})();
