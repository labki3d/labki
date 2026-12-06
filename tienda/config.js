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

  // Servidor del panel: stock, precios de envío y pago con tarjeta/Bizum (Stripe)
  api: "https://script.google.com/macros/s/AKfycbzPKzp_tQbaAZLV3tVxoNOFmYxNv1-4RpSIu1TtaPxBgo9kqBdOw-kB8va0i2HlgxZW/exec",

  // Envío. Las tarifas de verdad se cambian en el panel (Ajustes → Envíos de la tienda);
  // estas solo se usan si el panel no responde. Precios de Correos 2026 con IVA.
  envio: {
    gratisDesde: 40,      // € — envío gratis en península a partir de este importe
    texto: "Correos a domicilio",
  },
  envios: {
    gratisDesde: 40, gratisZonas: ["peninsula"], embalaje: 80, pesoDefecto: 200, recogida: true,
    metodos: [
      { id: "correos", nombre: "Correos a domicilio", zonas: {
        peninsula: [[250, 6.06], [500, 7.56], [1000, 10.61], [2000, 12.64], [5000, 17.10], [10000, 22.95]],
        baleares: [[250, 7.72], [500, 10.29], [1000, 14.19], [2000, 16.24], [5000, 21.80], [10000, 34.90]] } },
      { id: "inpost", nombre: "InPost, recogida en locker", locker: true, zonas: { peninsula: [[1000, 5.28]] } },
    ],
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
