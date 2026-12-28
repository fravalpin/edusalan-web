# Seguimiento del desarrollo — Edu Salán, La voz del deporte

Portfolio one-page para **www.edusalan.com**.

- **Fuente funcional:** `doc/specifications.docx`.
- **Recursos disponibles:** `doc/LOGOS/`, `doc/FOTOS/` y `doc/specifications.docx`.
- **Estado actual:** Presentación, Narrador, Documentales, Televisión, Edición y locución, Docencia e In the Zone completados con la dirección 01 Editorial.
- **Próximo hito:** retoques de página, accesibilidad/SEO y comprobaciones de publicación.
- **Responsables y fechas:** pendientes de asignar.

## Cómo actualizar este archivo

- `[ ]`: tarea pendiente.
- `[x]`: tarea completada y verificada.
- Añadir `(bloqueada: motivo)` a las tareas que no se puedan continuar.
- Al cerrar una tarea, registrar abajo la fecha y el commit, PR o enlace relevante.
- No marcar como completada una tarea que sólo esté implementada: falta comprobar su criterio de aceptación.

## Stack acordado

- Vite + JavaScript vanilla con módulos ES.
- HTML5 semántico y CSS moderno, mobile-first.
- Scroll Snap para galerías; JavaScript para reproductor y mejoras progresivas.
- YouTube cargado bajo demanda, evitando iframes iniciales.
- GitHub Pages + GitHub Actions para el despliegue.
- Sin React, Tailwind, router, backend ni base de datos en esta versión.

## 1. Contenido, recursos y decisiones

- [x] Preparar tres direcciones visuales para Presentación usando D1, A1 y el retrato B3; propuestas verificadas en `design/propuestas/`.
- [x] Seleccionar la dirección visual **01 Editorial** como base del desarrollo.
- [x] Elegir el logotipo **D1** como marca principal de la propuesta Editorial.
- [ ] Elegir o preparar el favicon.
- [x] Conseguir e incorporar los logos de **DAZN** y **Premier Padel** (optimizados en `public/assets/media-dazn.png` y `media-premier-padel.png`).
- [x] Revisar la calidad, transparencias y fondos de los logos aportados.
- [x] Optimizar los recursos utilizados en el prototipo y copiarlos a `public/assets/`.
- [x] Optimizar los recursos de todas las secciones incorporadas hasta ahora.
- [x] Catalogar el reel, los vídeos de Narrador, los nueve documentales, los cuatro de Televisión y los cinco de Edición y locución con título, categoría e identificador de YouTube.
- [x] Revisar los recursos de Docencia: la sección no requiere fotos ni vídeos.
- [x] Revisar los recursos de In the Zone: texto y enlace al canal; sin vídeo incrustado.
- [x] Descargar y revisar las miniaturas del reel, Narrador, Documentales, Televisión y Edición y locución.
- [x] Comprobar la disponibilidad de los vídeos de Edición y locución.
- [ ] Confirmar la dirección pública de contacto; provisionalmente se usa `hola@edusalan.com` como redirección al correo actual.
- [x] Decidido: sin formulario; el contacto será email y redes.
- [ ] Decidir si se añaden anclas discretas de navegación o sólo navegación por scroll.

**Criterio de cierre:** contenido y recursos de la primera versión identificados, decisiones abiertas anotadas y bloqueos externos visibles.

## 2. Base del proyecto

- [x] Inicializar el proyecto Vite con JavaScript vanilla en la raíz del repositorio.
- [x] Configurar Git y `.gitignore` para `node_modules/`, `dist/` y archivos locales.
- [x] Comprobar los scripts `dev`, `build`, `preview` y `test`.
- [x] Crear la estructura de módulos para estilos, contenido, galerías y reproductor.
- [x] Definir las variables CSS de colores, tipografía, espaciado, anchuras y transiciones.
- [x] Añadir reset/base CSS, selección tipográfica y estilos de foco visibles.
- [x] Incorporar los metadatos iniciales y los recursos estáticos del prototipo.
- [x] Ejecutar `npm run build` y comprobar que la base compila sin errores.

**Criterio de cierre:** la web arranca en desarrollo y genera correctamente una versión de producción.

## 3. Prototipo visual: Presentación + Narrador

### Presentación

- [x] Maquetar la presencia de marca «Edu Salán – La voz del deporte».
- [x] Integrar el reel/videobook con una miniatura y carga del reproductor bajo demanda.
- [x] Añadir la biografía respetando el texto del documento de especificaciones.
- [x] Crear la tira con todos los logos disponibles, incluidos DAZN y Premier Padel.
- [x] Revisar la composición y legibilidad en móvil y escritorio.

### Narrador

- [x] Añadir el texto de la sección.
- [x] Crear las tarjetas de NBA, Tenis, Pádel, y Radio y Redes Sociales.
- [x] Implementar el scroll horizontal con Scroll Snap y desplazamiento táctil natural.
- [x] Añadir controles anterior/siguiente utilizables con ratón y teclado.
- [x] Evitar que la galería bloquee el scroll vertical o provoque overflow en la página.
- [x] Implementar el reproductor en `<dialog>` con cierre visible, tecla Escape y gestión del foco.
- [x] Cargar `youtube-nocookie.com` sólo cuando el usuario inicie la reproducción.
- [x] Detener/descargar el vídeo al cerrar el reproductor.

**Criterio de cierre:** el prototipo funciona en móvil y escritorio, todos sus vídeos se abren correctamente y la dirección visual está validada antes de continuar.

## 4. Página completa

- [x] Crear **Documentales y reportajes** con su texto, pieza destacada y los nueve vídeos del documento sobre fondo claro.
- [x] Crear **Televisión** con Presentador destacado y Análisis, Entrevistas y Reportero en tres filas horizontales de igual altura, sobre fondo oscuro.
- [x] Crear **Edición y locución** con las cinco piezas en mosaico editorial 2 + 3 sobre fondo claro.
- [x] Crear **Docencia** sin vídeos, con bloque pizarra y tres bloques editoriales, respetando el texto facilitado.
- [x] Crear **In the Zone by Edu Salán** en naranja pleno, con titular, texto del documento, líneas de pista y enlace al canal de YouTube.
- [x] Crear **Contacto** al final con email provisional y enlaces a redes.
- [ ] Añadir iconos gráficos a los enlaces de Instagram, X, LinkedIn y YouTube (ahora son enlaces de texto).
- [x] Asegurar que los enlaces externos actuales usan `target="_blank"` y `rel="noopener noreferrer"`.
- [x] Crear el cierre con logotipo y copyright.
- [ ] Añadir apariciones y transiciones discretas con CSS e IntersectionObserver.
- [x] Respetar `prefers-reduced-motion` y evitar animaciones imprescindibles para acceder al contenido (regla CSS aplicada; falta comprobación final).
- [ ] Repasar cómo introducir fotos de Edu Salán más allá de la portada (ahora casi solo se le ve en el reel inicial); valorar `doc/FOTOS` sin recargar la página.
- [ ] Revisar el orden, los textos y todos los enlaces contra `doc/specifications.docx`.

**Criterio de cierre:** todas las secciones de la primera versión están completas y no queda contenido provisional salvo los bloqueos registrados.

## 5. Accesibilidad, SEO y rendimiento

- [ ] Revisar encabezados, landmarks, listas y estructura semántica.
- [ ] Añadir textos alternativos adecuados y marcar imágenes decorativas cuando corresponda.
- [ ] Comprobar contraste, foco visible y navegación completa con teclado.
- [ ] Probar el diálogo de vídeo con teclado y lector de pantalla.
- [ ] Comprobar `prefers-reduced-motion` y zoom del navegador.
- [ ] Añadir title, description, canonical y metadatos Open Graph.
- [ ] Añadir datos estructurados de tipo `Person` con los perfiles profesionales correspondientes.
- [ ] Añadir `robots.txt` y sitemap si resulta necesario para el dominio final.
- [x] Aplicar carga diferida a imágenes no visibles y definir dimensiones para evitar saltos de layout.
- [ ] Ejecutar Lighthouse en móvil y corregir los problemas detectados; objetivo: puntuaciones ≥ 90.
- [ ] Probar Chrome, Firefox y Safari, además de tamaños móvil, tablet y escritorio.
- [ ] Verificar que no hay errores de consola, enlaces rotos, vídeos incorrectos ni overflow horizontal.
- [x] Ejecutar `npm run build` y revisar el resultado con `npm run preview`.

**Criterio de cierre:** build correcto, recorridos principales verificados y problemas críticos de accesibilidad o rendimiento resueltos.

## 6. Repositorio y publicación

- [x] Crear el repositorio público `fravalpin/edusalan-web` y conectarlo con la carpeta local.
- [x] Preparar el primer commit y subir la rama `main`.
- [x] Configurar GitHub Actions para generar y publicar `dist/` en GitHub Pages.
- [ ] Configurar Vite para el dominio personalizado y conservar el archivo `CNAME` en la publicación (de momento `base: '/edusalan-web/'` para la URL temporal de GitHub).
- [ ] Configurar los DNS de `www.edusalan.com` y el dominio raíz según la configuración elegida.
- [ ] Activar HTTPS y comprobar la redirección a la URL canónica.
- [ ] Revisar en producción vídeos, formularios o email, redes, metadatos y recursos estáticos.
- [ ] Hacer una comprobación final desde móvil y escritorio con la URL pública.

**Criterio de cierre:** `www.edusalan.com` carga por HTTPS, muestra la versión correcta y todos los recorridos principales funcionan en producción.

## 7. Black Mamba Studios — segunda iteración

**Estado:** bloqueada hasta disponer de contenido definitivo; el documento indica que todavía está por terminar.

- [ ] Recibir la galería de fotografías y confirmar los derechos de uso.
- [ ] Optimizar las imágenes y preparar variantes responsive.
- [ ] Maquetar la sección entre Docencia e In the Zone.
- [ ] Añadir el texto facilitado en las especificaciones.
- [ ] Revisar accesibilidad, comportamiento móvil y rendimiento.
- [ ] Publicar y verificar la actualización en producción.

## Bloqueos y decisiones abiertas

- Contenido y fotografías de Black Mamba Studios pendientes.
- Email público pendiente de confirmación (contacto por email y redes, sin formulario).
- Navegación mediante anclas pendiente de decidir en el prototipo.

## Registro de cambios

- [2026-12-15] Dirección 01 Editorial + prototipo funcional de Presentación y Narrador — build de producción, cinco vídeos, galería, modal y responsive verificados; sin commit todavía.
- [2026-12-15] Primer commit a `main` (`1d12a6c`) + despliegue automático por GitHub Actions. Live en https://fravalpin.github.io/edusalan-web/ (URL temporal; dominio `www.edusalan.com` pendiente).
- [2026-12-16] Sección **Documentales y reportajes** sobre fondo claro: pieza destacada de Carlos Alcaraz + retícula de ocho piezas, nueve reproductores verificados y responsive 320–1440 px sin overflow; cambios aún sin commit.
- [2026-12-17] Revisión de la pantalla de inicio: texto de presentación de cuatro párrafos, sin «Reel/Videobook» ni pie del vídeo, logos DAZN y Premier Padel añadidos y reordenados, cabecera con enlace a Contacto y sección de contacto al final; verificados y sin overflow; cambios aún sin commit.
- [2026-12-19] Commit `a90a158` desplegado en GitHub Pages; live verificado en https://fravalpin.github.io/edusalan-web/ (nuevo texto, logos DAZN/Premier Padel y contacto presentes).
- [2026-12-21] Squash de los refinamientos de portada y documentales: texto justificado y columna más ancha, scroll horizontal de documentales en móvil, titular a todo el ancho con standfirst «y mucho más.» (fuera del grid para no separarse en pantallas grandes) y margen del titular a 5px; desplegado y verificado.
- [2026-12-21] Sección **Televisión** sobre fondo oscuro: Presentador destacado centrado verticalmente y columna izquierda más ancha + Análisis, Entrevistas y Reportero en tres filas horizontales de igual altura; cuatro reproductores verificados y responsive sin overflow; desplegado y verificado.
- [2026-12-25] Sección **Edición y locución** sobre papel claro: mosaico 2 + 3 (dos piezas anchas y tres iguales), cinco reproductores verificados y responsive sin overflow; desplegado y verificado.
- [2026-12-25] Sección **Docencia** sin fotos ni vídeos: pizarra con marco de madera, textura de tiza y tipografía dibujada (Cabin Sketch) para «Contar el deporte también se enseña.», y tres bloques editoriales; responsive sin overflow; desplegado y verificado.
- [2026-12-25] Sección **In the Zone by Edu Salán** sobre naranja pleno: titular, texto del documento, líneas de pista de fondo y enlace externo al canal de YouTube; responsive sin overflow; desplegado y verificado.
- [2026-12-25] Pasada de copy a **primera persona** en presentación, descripciones de secciones, Docencia e In the Zone; metadatos, `alt` y copyright se mantienen en tercera persona; responsive verificado.

Usar esta plantilla al completar hitos:

```text
- [AAAA-MM-DD] Hito o tarea — resultado verificado — commit/PR/enlace.
```
