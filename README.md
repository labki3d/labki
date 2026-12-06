# Labki · página de enlaces

Dominio: **labki3d.com** (comprado en Cloudflare; DNS apuntando a GitHub Pages, sin proxy). La dirección antigua labki3d.github.io/labki/ redirige sola.

Página que abre el QR de los llaveros: https://labki3d.com/

## Archivos
- `index.html` — la página (el logo va dibujado dentro, no depende de imágenes)
- `styles.css` — colores y letras del manual de marca
- `script.js` — activa el botón de la tienda
- `assets/` — icono, logotipo en SVG y Kifu

## Poner el enlace de la tienda
En `index.html`, busca `id="enlace-tienda"` y escribe la dirección en `data-url`:

    data-url="https://tu-tienda.com"

Mientras esté vacío, el botón muestra «Abrimos muy pronto».

## Enlaces
- Instagram: https://www.instagram.com/labki_3d/
- TikTok: https://www.tiktok.com/@labki_3d
- Vinted: https://www.vinted.es/brand/16168733-labki
- Encargos (mensaje directo de Instagram): https://ig.me/m/labki_3d

# Tienda (`/tienda`)

https://labki3d.com/tienda/

- `tienda/productos.js` — productos y precios (Navidad y joyeros: los de Vinted; llaveros: precios de **ejemplo**)
- `tienda/img/fotos/` — fotos de los productos: `<id>.jpg` (sin foto sale un dibujo de Labki)
- `tienda/config.js` — WhatsApp, email, precio de envío, forma de pago y plazo
- El cliente elige, personaliza y envía el pedido por mensaje (Instagram, y WhatsApp o email si los rellenáis). Cada pedido lleva un código `LBK-…` y una línea final `#LABKI:…#`.
- Esa línea es la que lee el **panel de pedidos**: pegad el mensaje entero en «Importar pedido» y se rellena solo.
