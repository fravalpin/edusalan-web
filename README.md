# Edu Salán — La voz del deporte

Web profesional de Edu Salán, construida como una página única con **Vite + JavaScript vanilla**, HTML semántico y CSS moderno.

## Desarrollo

```bash
npm install
npm run dev
```

## Verificación

```bash
npm test
npm run build
npm run preview
```

- Las pruebas usan el runner nativo de Node.js.
- El build de producción se genera en `dist/`.

## Estado actual

Prototipo funcional de **Presentación + Narrador** basado en la dirección visual **01 Editorial**:

- Reel y videobook con reproducción bajo demanda.
- Franja de medios desplazable en pantallas pequeñas.
- Continuación visible hacia Narrador.
- Galería horizontal con cuatro vídeos reales.
- Controles por botones, gesto y teclado.
- Reproductor en `<dialog>` usando `youtube-nocookie.com`; el iframe se elimina al cerrar.
- **Documentales y reportajes** sobre fondo claro, con Carlos Alcaraz destacado y una retícula editorial de ocho piezas.
- **Televisión** sobre fondo oscuro, con Presentador destacado y Análisis, Entrevistas y Reportero en tres filas iguales.
- **Edición y locución** sobre papel claro, con las cinco piezas en un mosaico editorial 2 + 3.
- **Docencia** como pausa tipográfica: pizarra con marco de madera y tipografía dibujada (Cabin Sketch) para «Contar el deporte también se enseña.», y tres bloques editoriales.
- **In the Zone by Edu Salán** sobre naranja pleno, con texto y enlace externo al canal de YouTube.
- Portada con texto de presentación de cuatro párrafos, logos DAZN y Premier Padel, y enlace «Contacto» en la cabecera.
- Diseño responsive y sin overflow horizontal de página entre 320 y 1440 px.

Las capturas están en `design/prototipo-01/`.

## Estructura

```text
src/
  data/videos.js       Contenido estructurado de los vídeos
  lib/youtube.js       URLs seguras de YouTube
  main.js              Galería y reproductor
  styles.css           Sistema visual y responsive
public/assets/         Recursos optimizados y miniaturas locales
tests/                 Pruebas de datos y YouTube
design/                Exploraciones y capturas del prototipo
doc/                   Especificaciones y recursos originales
TODO.md                Seguimiento del desarrollo
```

## Pendientes principales

- Añadir el logo de DAZN cuando esté disponible.
- Elegir/preparar el favicon.
- Construir las secciones restantes del documento de especificaciones.
- Preparar el despliegue y publicar la rama principal en GitHub.

El detalle completo está en [`TODO.md`](TODO.md).
