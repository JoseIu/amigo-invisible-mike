# CLAUDE.md

Web-regalo de una sola página para un amigo del usuario: un collage interactivo de sus gustos con estética de fantasía inspirada en Zelda. El encargo completo está en [brief_web_collage_zelda.md](brief_web_collage_zelda.md). La interfaz, los textos y los comentarios van en **español**; el usuario escribe en español.

## Reglas que no se pueden romper

- **No inventar gustos, recuerdos ni datos personales.** Se llama Miguel y prefiere **Mike**. Confirmado: *The Legend of Zelda*, comida vegana, Marina and the Diamonds y las bromas internas "el saca leches 3mil" y "Calamardo wapo" (no inventar su historia; la imagen de Calamardo la aportó el usuario). Lo demás se marca con `placeholder: true` (se ve como "Ejemplo") o con el prefijo `[PERSONALIZAR]`.
- **Arte original** (excepción pedida por el usuario: las imágenes que aporta él, como Calamardo; el recorte de Link que seguía el scroll está en el commit `5b2cb2e`). Nada de logotipos, personajes, mapas, ilustraciones ni música de Nintendo. El emblema de "tres luces" sustituye a propósito a la Trifuerza. Mantener el aviso de proyecto de fan no oficial.
- **Astro primero.** No hay React ni ninguna isla; no añadirlo sin una necesidad real.
- **Sonido activado por defecto** (lo pidió el usuario) y la web debe funcionar entera sin él. Los audios (`public/audio/`, aportados por el usuario) suenan al pulsar, o al pasar el ratón con el sonido activado (el navegador lo bloquea hasta el primer clic). El último cofre reproduce `temperatura.m4a` con un bailarín 3D (`DanceParty.astro` + `dancer-model.ts`).
- **Guardar en git antes de cada cambio** que pida el usuario.

## Comandos

Se usa **pnpm** (`pnpm add ...`); `package-lock.json` está desactualizado.

```bash
npm run dev       # desarrollo (http://localhost:4321)
npm run build     # astro check + build estático en dist/
npm run preview   # servir dist/
```

Astro 7, TypeScript 6 (no subir a 7 sin comprobar que `@astrojs/check` lo admite), GSAP + ScrollTrigger, Lenis, fuentes Cinzel y Nunito autoalojadas (`@fontsource`).

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Nombre, subtítulo, tarjeta de la saga, mensajes finales | `src/data/site.ts` |
| Zonas del mapa, gustos (`interests`) y objetos de Hyrule (`relics`) | `src/data/interests.ts` |
| Fotos y recuerdos | `src/data/memories.ts` |
| Orden de las escenas | `src/pages/index.astro` |
| Escenas (hero, mapa, Hyrule, inventario, recuerdos, cierre) | `src/components/sections/` |
| Parallax, scroll suave y apariciones | `src/scripts/parallax.ts` |
| Aventurero 3D original (Three.js) que pasea por el viewport (recorrido en `explorer.ts`; en el último cofre dice "¡Dale, dale!" y aplaude) | `src/components/effects/Explorer.astro` + `src/scripts/explorer.ts` + `explorer-model.ts` |
| Cursor de espada | `src/scripts/cursor.ts` + `src/components/cursor/SwordCursor.astro` |
| Diálogos, cofres, rupias, sonido, inclinación | `src/scripts/interactions.ts` |
| Colores, tipografías, espaciado | `src/styles/tokens.css` |

Añadir un gusto = un objeto nuevo en `interests` con su `zone`. Aparece solo en el inventario y en el diálogo de esa isla; la isla deja de decir "Por descubrir". No hay que tocar componentes. Las imágenes van en `public/images/`; las fotos, en WebP o AVIF, y los audios en `.m4a` (AAC). Los archivos sin optimizar están en `originales/`, que no se publica.

## Convenciones y trampas conocidas

- **Atributos de animación** (dentro de un `ParallaxScene`): `data-speed` (vertical), `data-x` (lateral), `data-mouse` (ratón), `data-zoom` (solo hero), `data-reveal` (aparición), `data-tilt` (inclinación), `data-discover` (destello).
- **Un efecto de transformación por elemento.** GSAP, las animaciones CSS (`.float`, `.rise`) y `data-tilt` chocan si comparten nodo: usar envoltorios anidados.
- **La portada queda fijada (pin) en pantallas de 800 px o más** y su contenido se desvanece. Un enlace a `#portal` puede caer al final del pin, con el título invisible: para volver arriba usar `href="#top"`.
- **La espada usa `popover="manual"`** para quedar por encima de los `<dialog>`. Quien abra un diálogo debe emitir `dialog:open` (lo hace `openDialog`), que además pausa Lenis.
- **Movimiento reducido:** sin Lenis, parallax, apariciones, espada ni destellos. Cualquier efecto nuevo debe respetarlo.
- **Táctil:** cursor normal. Nada puede depender solo del hover.
- Los caminos del mapa se calculan con las coordenadas `x`/`y` de cada zona y solo se ven a partir de 1000 px de ancho; en pantallas menores es una rejilla.
- Hay 5 rupias escondidas (`HiddenRupee`); el contador las cuenta solo.

## Estado (25-12-2026)

Las seis escenas, el parallax, el cursor y las interacciones están hechos. Comprobado en Chrome: compilación sin errores, consola limpia, sin desbordamiento horizontal en 1366×800 y en móvil emulado de 390×780, y movimiento reducido.

**Pendiente**

1. Fotos y recuerdos (el usuario los pasará), (la tarjeta de la saga ya está hecha: `SagaCard.astro`, textos en `site.ts`). El nombre y el mensaje final ya están puestos.
2. Borrar las fotos de muestra que sobren. El inventario tiene solo las cinco tarjetas que pidió el usuario.
3. Probar en Firefox, Safari y un móvil real; medir rendimiento en un equipo de gama media.
4. Recorrido completo con teclado y lector de pantalla (solo se han probado las rupias con teclado).
5. Decidir dónde publicarlo (es estático; la página ya lleva `noindex`, pero eso no la hace privada).

`npm audit` avisa de fallos en dependencias de `svgo` (compilación, solo procesa archivos propios). No usar `npm audit fix --force`: baja Astro a la versión 5.

Repositorio git local (rama `main`, sin remoto). Las capas de paisaje de la portada usan `preserveAspectRatio="none"`: con `slice` las cumbres se cortan en pantallas anchas.
