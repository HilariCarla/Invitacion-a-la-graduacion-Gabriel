# 🎓 Invitación web de graduación · Juan Gabriel Hilari Pacosillo

Página estática (HTML + CSS + JavaScript puro). No necesita instalar nada.

## Estructura
```
index.html          → estructura de la página
css/style.css       → diseño y colores (variables al inicio del archivo)
js/config.js        → TODOS los datos (nombres, fecha, padrinos, ubicación, WhatsApp)
js/main.js          → sobre animado, cuenta regresiva, música, confirmación por WhatsApp
assets/img/         → foto1.jpg, foto2.jpg, foto3.jpg  (reemplaza por las fotos reales)
assets/audio/       → musica.mp3  (opcional; si no está, el reproductor se oculta)
```

## Qué editar
1. **Datos:** abre `js/config.js` y cambia horas, nombre del salón, programa del día, nombres de los padrinos de torta y número de WhatsApp (con código de país, ej. `59170000000`).
2. **Fotos:** reemplaza `assets/img/foto1.jpg`, `foto2.jpg`, `foto3.jpg` (mejor formato vertical 4:5, menos de 400 KB cada una).
3. **Música:** agrega `assets/audio/musica.mp3` (menos de 5 MB).
4. **Colores:** abre `css/style.css`, bloque `:root` al inicio. Cambia `--navy` (azul) y `--gold` (dorado).

## Publicar gratis en GitHub Pages
1. Crea una cuenta en github.com y un repositorio nuevo (público), por ejemplo `invitacion-graduacion`.
2. Sube **todos** los archivos y carpetas (botón *Add file → Upload files*; en computadora puedes arrastrar la carpeta completa).
3. Ve a *Settings → Pages*. En *Branch* elige `main` y carpeta `/ (root)`. Guarda.
4. En 1–2 minutos tendrás el enlace: `https://TU-USUARIO.github.io/invitacion-graduacion/`
5. Comparte ese enlace por WhatsApp.

## Herramientas usadas
HTML5 · CSS3 (variables, grid/flex, animaciones) · JavaScript (sin librerías) · Google Fonts (Great Vibes, Cinzel, Cormorant Garamond) · WhatsApp (wa.me) · Google Maps (enlace) · GitHub Pages.
