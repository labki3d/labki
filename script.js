// Botón de la tienda: si todavía no hay dirección, se muestra como «Muy pronto».
(function () {
  var enlace = document.getElementById('enlace-tienda');
  if (!enlace) return;
  var url = (enlace.getAttribute('data-url') || '').trim();
  if (url && url.indexOf('__') !== 0) {
    enlace.href = url;
  } else {
    enlace.classList.add('pronto');
    enlace.removeAttribute('href');
    enlace.setAttribute('aria-disabled', 'true');
    document.getElementById('tienda-estado').textContent = 'Abrimos muy pronto';
  }
})();
