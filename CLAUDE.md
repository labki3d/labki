# Labki · notas para Claude

## Panel (`panel/`)
Cada vez que se publique un cambio del panel, avisar a Nico y Sofía dentro de la app:
1. En `panel/index.html`, subir `VERSION_PANEL` (formato `AAAA-MM-DD.n`) y poner arriba en `NOVEDADES` un bloque con el título y los puntos nuevos (en español, sencillo).
2. Copiar la misma versión y el título en `panel/version.json`.
3. Subir la versión de la caché en `panel/sw.js` (`labki-panel-vN`).
Con eso el panel abierto muestra «Hay una versión nueva · Actualizar», y al abrirlo sale el cuadro de novedades, una notificación y un aviso en la campana.
