# Cómo cambiar la tienda de Labki

Todo se hace desde **github.com/labki3d/labki**, en el navegador del ordenador o del móvil. Cada cambio que guardes se publica solo en **labki3d.com** en 1 o 2 minutos.

## Editar un archivo (lo básico)
1. Entra en el repositorio y abre el archivo (por ejemplo `tienda` → `productos.js`).
2. Pulsa el **lápiz** ✏️ («Edit this file»), arriba a la derecha.
3. Cambia lo que necesites.
4. Pulsa **Commit changes…** → **Commit changes**.
5. Espera 1 o 2 minutos y recarga labki3d.com/tienda.

Si algo se rompe (la tienda sale en blanco), casi siempre es una coma o unas comillas que faltan. En GitHub, abre **History** del archivo y vuelve a la versión anterior, o pídeselo a Claude.

## Cambiar un precio o un texto
Archivo: `tienda/productos.js`. Busca el producto y cambia `precio: 6.5` (usa **punto**, no coma) o el texto entre comillas de `nombre`, `descripcion` o `detalles`.

## Añadir un producto nuevo
Copia un producto entero, desde `{ id:` hasta su `},` y pégalo debajo. Luego cambia:
- `id`: nombre corto sin espacios ni tildes, por ejemplo `"llavero-gato"`. No lo repitas.
- `nombre`, `precio`, `descripcion`, `detalles`.
- `categoria`: `"navidad"`, `"personalizados"`, `"joyeros"` o `"llaveros"`.
- `imagen: "foto"` para usar su foto (ver abajo).
- Opcional: `texto` (para personalizar con nombre), `variantes` (modelos a elegir), `colores: true` (elegir colores), `vinted: true` (botón «También en Vinted»), `destacado: true` (sale primero), `agotado: true` (se ve pero no se puede comprar).

## Poner fotos a los productos
1. Prepara la foto en **.jpg**, cuadrada (por ejemplo 1200 × 1200) y de menos de 300 KB.
2. Llámala igual que el `id` del producto: `belen-iluminado.jpg`.
3. En GitHub entra en `tienda/img/fotos/` → **Add file** → **Upload files** → arrastra la foto → **Commit changes**.

Mientras un producto no tenga foto, sale un dibujo de Labki.

## Ajustes generales
Archivo: `tienda/config.js`.
- `whatsapp`: vuestro número con prefijo y sin espacios (`"34600111222"`) para que salga el botón de WhatsApp.
- `email`: para que salga «Enviar por email».
- `envio`: precio del envío y a partir de cuánto es gratis.
- `pago` y `plazo`: los textos que ven los clientes.

## Condiciones de venta
Archivo: `tienda/condiciones.html`. Rellena lo que está en amarillo: nombre o empresa, NIF, dirección y email. Revisadlo con vuestro gestor si sois autónomos.

## Pedidos y panel
Los pedidos de la web y las solicitudes de presupuesto llegan por mensaje con un código `LBK-…`. Pegad el mensaje entero en **Importar pedido** del panel y se rellena solo. Las ventas de Vinted entran solas desde Gmail cada hora (de 8:00 a 23:00).
