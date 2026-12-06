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
};
