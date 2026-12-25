# Brief de desarrollo --- Web collage inspirada en Zelda

## 1. Objetivo

Crear una página web personal, inmersiva y muy visual, dedicada a
recopilar en un **collage interactivo** las cosas que le gustan a un
amigo. La experiencia debe sentirse como explorar un pequeño mundo de
fantasía inspirado en **The Legend of Zelda**: mágica, aventurera,
cuidada y llena de detalles.

No debe parecer una plantilla genérica ni una página corporativa. Tiene
que transmitir personalidad, sorpresa y cariño. La referencia estética
principal es Zelda, pero el resultado debe ser original: no copiar
directamente pantallas, mapas, logotipos ni ilustraciones oficiales.

> **Información conocida:** a la persona le gusta The Legend of Zelda.\
> **Pendiente de personalizar:** añadir sus otros videojuegos,
> personajes, películas, series, música, aficiones, comida, lugares,
> memes, colores y cualquier detalle personal que se quiera incluir. No
> inventar gustos que no se hayan confirmado.

------------------------------------------------------------------------

## 2. Stack tecnológico

### Base

-   **Astro.js** como framework principal.
-   **TypeScript** para componentes y lógica.
-   **Astro Components** para estructurar la página.
-   **CSS moderno** (variables, `clamp()`, Grid, Flexbox, `transform`,
    `filter` y animaciones).
-   JavaScript/TypeScript en el cliente solo donde sea necesario.

### Animaciones y efectos

-   **GSAP** para animaciones complejas y coreografiadas.
-   **GSAP ScrollTrigger** para animaciones vinculadas al scroll y
    efectos parallax.
-   **Lenis** (opcional) para un desplazamiento suave, siempre que no
    perjudique la accesibilidad ni el rendimiento.
-   **CSS animations** para efectos sencillos que no necesiten
    JavaScript.
-   **Lottie** (opcional) para animaciones vectoriales concretas si
    aportan valor.

No convertir todo el proyecto en React. La web debe ser principalmente
Astro. Si alguna pieza interactiva justifica React, se puede implementar
como una isla con `@astrojs/react`, pero debe ser una excepción y no la
arquitectura por defecto.

### Instalación orientativa

``` bash
npm create astro@latest
npx astro add react
npm install gsap lenis
```

Instalar React únicamente si finalmente se necesita alguna isla React.

------------------------------------------------------------------------

## 3. Dirección artística

### Concepto visual

Imaginar una mezcla de:

-   Un diario de aventuras de fantasía.
-   Un mapa antiguo de Hyrule.
-   Un inventario de objetos mágicos.
-   Un tablero de recuerdos y gustos personales.
-   Una pequeña galería interactiva llena de easter eggs.

### Estética

-   Fondos con tonos verdes, crema, dorados y azules profundos.
-   Texturas sutiles de papel, pergamino, piedra y vegetación.
-   Iluminación ambiental, brillos mágicos y partículas.
-   Marcos decorativos inspirados en interfaces de fantasía.
-   Tipografía de fantasía para títulos y una tipografía muy legible
    para textos.
-   Elementos flotantes distribuidos con cierta libertad, como si fueran
    piezas de un collage.
-   Capas con profundidad: fondo, paisaje, objetos, tarjetas y detalles
    en primer plano.

El diseño debe ser moderno y espectacular, pero sin saturar la pantalla.
Las animaciones deben reforzar la experiencia, no dificultar la lectura.

------------------------------------------------------------------------

## 4. Estructura de la página

La web será una **single page** con varias escenas o secciones
conectadas mediante scroll.

### 4.1. Escena inicial --- El portal de entrada

Crear una primera pantalla a pantalla completa:

-   Un paisaje fantástico con varias capas de profundidad.
-   Montañas, cielo, nubes, vegetación y elementos flotantes.
-   Un título personalizado, por ejemplo: «El universo de \[NOMBRE\]».
-   Un subtítulo corto y emotivo.
-   Un botón o indicación para comenzar la aventura.
-   Una animación inicial de aparición progresiva.
-   Partículas de luz o pequeñas motas que se muevan lentamente.

Al hacer scroll o pulsar el botón, la cámara debe dar la sensación de
adentrarse en el mundo.

### 4.2. El mapa de sus gustos

Una sección central que funcione como un mapa interactivo.

-   Mostrar diferentes zonas o islas, cada una dedicada a un gusto.
-   Cada zona debe tener un nombre, una ilustración y una composición
    visual propia.
-   Al pasar el ratón, los elementos reaccionan suavemente.
-   Al pulsar una zona, se abre una tarjeta, panel o modal con más
    información.
-   Las zonas pueden estar conectadas por caminos luminosos o rutas
    dibujadas.

Ejemplos de categorías que se podrán rellenar cuando se conozcan sus
gustos:

-   Videojuegos.
-   Anime y series.
-   Películas.
-   Música.
-   Personajes favoritos.
-   Aficiones.
-   Comida y bebida.
-   Lugares especiales.
-   Recuerdos y bromas internas.

### 4.3. Zona Zelda --- El reino de Hyrule

Esta debe ser una de las secciones más trabajadas, porque Zelda es un
gusto confirmado.

Ideas visuales:

-   Paisaje inspirado en Hyrule, con montañas, praderas, ruinas y un
    castillo a lo lejos.
-   Una espada legendaria como elemento visual protagonista.
-   Trifuerza representada como un símbolo luminoso original.
-   Cofres que se abren al interactuar.
-   Monedas, rupias o partículas que aparecen al descubrir elementos.
-   Pequeñas referencias a aventuras, exploración y mazmorras.
-   Una tarjeta especial dedicada a la saga, con texto personalizado.

La sección puede incluir varias tarjetas flotantes, como si fueran
objetos de un inventario. Cada tarjeta debe poder mostrar una imagen, un
título y una pequeña descripción.

**Importante:** utilizar recursos propios, libres de licencia o imágenes
aportadas expresamente para el proyecto. No extraer ilustraciones
protegidas de cualquier web ni presentar la página como oficial de
Nintendo.

### 4.4. El inventario de cosas favoritas

Crear una cuadrícula irregular de tarjetas, con aspecto de inventario o
colección.

Cada tarjeta puede contener:

-   Imagen o ilustración.
-   Nombre del gusto.
-   Categoría.
-   Una descripción breve.
-   Un efecto al pasar el ratón.
-   Una animación de entrada al aparecer en pantalla.

El diseño debe permitir combinar tarjetas grandes, pequeñas, verticales
y horizontales para que parezca un collage real y no una cuadrícula
rígida.

### 4.5. Galería de recuerdos

Una sección más emocional y personal:

-   Fotografías o imágenes aportadas para el proyecto.
-   Frases, recuerdos y bromas internas.
-   Tarjetas inclinadas ligeramente, como fotografías colocadas sobre
    una mesa.
-   Efecto de profundidad al mover el ratón.
-   Posibilidad de ampliar una imagen al pulsarla.

No inventar recuerdos ni datos personales. Dejar contenido de ejemplo
claramente marcado para sustituirlo.

### 4.6. Cierre --- Fin de la aventura

Terminar con una escena visual potente:

-   Un paisaje al atardecer o un cielo estrellado.
-   Un mensaje final personalizado.
-   Una animación de aparición del texto.
-   Un último detalle interactivo, como un cofre que revela un mensaje.

------------------------------------------------------------------------

## 5. Cursor personalizado: una espada

El cursor debe convertirse en una espada de fantasía.

### Comportamiento

-   Sustituir el cursor normal por un SVG de espada.
-   La punta debe seguir la posición del ratón.
-   La espada puede inclinarse ligeramente según la dirección del
    movimiento.
-   Añadir una estela de partículas o pequeños destellos al moverse.
-   Al hacer clic, reproducir un pequeño efecto de golpe o destello.
-   En botones y elementos interactivos, cambiar ligeramente su estado
    visual.

### Requisitos técnicos

-   Usar SVG o CSS para dibujar la espada; evitar imágenes grandes.
-   Mantener el cursor real en dispositivos táctiles.
-   No bloquear clics ni interacciones.
-   Respetar `prefers-reduced-motion`.
-   Evitar efectos que consuman muchos recursos.

La espada debe tener un diseño elegante y reconocible, no tapar el
contenido ni dificultar la navegación.

------------------------------------------------------------------------

## 6. Parallax y profundidad

El parallax debe ser uno de los elementos protagonistas.

### Efectos deseados

1.  **Parallax vertical:** las capas del fondo se desplazan a
    velocidades diferentes durante el scroll.
2.  **Parallax horizontal:** algunos elementos se mueven lateralmente
    para crear profundidad.
3.  **Movimiento por ratón:** elementos decorativos reaccionan
    suavemente a la posición del cursor.
4.  **Profundidad en tarjetas:** las tarjetas pueden inclinarse unos
    grados al mover el ratón sobre ellas.
5.  **Transiciones entre escenas:** al entrar en una sección, los
    elementos aparecen con desplazamientos, escala y opacidad.
6.  **Elementos flotantes:** nubes, hojas, partículas y objetos se
    mueven lentamente.

### Implementación recomendada

Usar **GSAP + ScrollTrigger** para controlar las animaciones vinculadas
al scroll. Es una opción sólida para crear escenas complejas sin tener
que introducir React.

Ejemplo conceptual:

``` ts
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

gsap.to(".parallax-layer--back", {
  yPercent: -20,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true,
  },
});
```

El código es orientativo: adaptar selectores, distancias y tiempos al
diseño final.

------------------------------------------------------------------------

## 7. Interacciones y pequeños detalles

Añadir detalles que hagan que la página se sienta viva:

-   Cofres que se abren.
-   Elementos que brillan al pasar el ratón.
-   Rupias o partículas que aparecen al descubrir una tarjeta.
-   Botones con respuesta visual y sonora opcional.
-   Tooltips personalizados.
-   Transiciones suaves entre estados.
-   Elementos ocultos que funcionen como easter eggs.
-   Un indicador de progreso de aventura o scroll.
-   Pequeñas animaciones de entrada al cargar cada sección.

Los sonidos deben estar desactivados por defecto o activarse mediante
una acción explícita del usuario. La web debe funcionar perfectamente
sin audio.

------------------------------------------------------------------------

## 8. Arquitectura y organización

Mantener una estructura sencilla, escalable y basada en componentes
Astro.

``` text
src/
├── components/
│   ├── layout/
│   │   ├── SiteLayout.astro
│   │   └── SceneTransition.astro
│   ├── cursor/
│   │   └── SwordCursor.astro
│   ├── effects/
│   │   ├── ParallaxScene.astro
│   │   ├── FloatingParticles.astro
│   │   └── ScrollProgress.astro
│   ├── sections/
│   │   ├── HeroSection.astro
│   │   ├── InterestsMap.astro
│   │   ├── ZeldaSection.astro
│   │   ├── FavoritesCollage.astro
│   │   ├── MemoriesGallery.astro
│   │   └── FinalSection.astro
│   └── ui/
│       ├── InterestCard.astro
│       ├── TreasureChest.astro
│       └── SectionHeading.astro
├── data/
│   ├── interests.ts
│   └── memories.ts
├── scripts/
│   ├── cursor.ts
│   ├── parallax.ts
│   └── interactions.ts
├── styles/
│   ├── global.css
│   ├── tokens.css
│   └── animations.css
├── layouts/
│   └── MainLayout.astro
└── pages/
    └── index.astro

public/
├── images/
├── textures/
├── icons/
└── fonts/
```

Los gustos y recuerdos deben estar separados del marcado, dentro de
`src/data/`, para que sea fácil añadir, quitar o modificar contenido sin
tocar los componentes.

------------------------------------------------------------------------

## 9. Responsive y accesibilidad

La experiencia debe funcionar en:

-   Escritorio.
-   Portátiles.
-   Tablets.
-   Móviles.

### Requisitos

-   En escritorio, activar el cursor de espada y los efectos completos.
-   En móvil, desactivar el cursor personalizado y adaptar el parallax a
    interacciones táctiles o al scroll.
-   Evitar depender exclusivamente del hover.
-   Mantener contraste suficiente entre texto y fondo.
-   Usar HTML semántico.
-   Añadir textos alternativos a las imágenes relevantes.
-   Permitir navegar con teclado.
-   Mostrar estados de foco visibles.
-   Respetar `prefers-reduced-motion` y ofrecer una experiencia reducida
    sin animaciones intensas.
-   No usar animaciones que provoquen mareo o dificulten la lectura.

------------------------------------------------------------------------

## 10. Rendimiento

Aunque la web tenga muchos efectos, debe ser fluida.

-   Priorizar `transform` y `opacity` para animar.
-   Evitar animar propiedades que provoquen recalcular el layout
    continuamente.
-   Usar `requestAnimationFrame` cuando se gestione el movimiento del
    cursor manualmente.
-   Limitar la cantidad de partículas.
-   Cargar imágenes en formatos modernos como WebP o AVIF.
-   Aplicar lazy loading a imágenes fuera de pantalla.
-   Evitar cargar librerías completas si solo se necesita una parte.
-   Limpiar listeners, timelines y animaciones cuando corresponda.
-   Comprobar el rendimiento en dispositivos de gama media.
-   Evitar vídeos pesados como fondos si no son imprescindibles.

------------------------------------------------------------------------

## 11. Contenido personalizable

Crear los datos en TypeScript para que el contenido se pueda editar
fácilmente.

Ejemplo:

``` ts
export interface Interest {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  size: "small" | "medium" | "large";
  featured?: boolean;
}

export const interests: Interest[] = [
  {
    id: "zelda",
    title: "The Legend of Zelda",
    category: "Videojuegos",
    description: "Una de sus sagas favoritas.",
    image: "/images/zelda.webp",
    size: "large",
    featured: true,
  },
];
```

Añadir el resto de intereses únicamente cuando se conozcan. El contenido
debe poder crecer sin necesidad de rediseñar toda la página.

------------------------------------------------------------------------

## 12. Plan de implementación

Desarrollar por fases, comprobando el resultado visual en cada una:

1.  **Preparación:** crear el proyecto Astro, configurar TypeScript,
    estilos globales y estructura.
2.  **Diseño base:** definir paleta, tipografías, texturas, composición
    y responsive.
3.  **Escenas:** implementar hero, mapa, sección Zelda, collage,
    recuerdos y cierre.
4.  **Animaciones:** añadir GSAP, ScrollTrigger, parallax y
    transiciones.
5.  **Cursor:** implementar la espada personalizada, estela y respuesta
    al clic.
6.  **Interacciones:** cofres, tarjetas, tooltips y easter eggs.
7.  **Contenido:** sustituir los datos provisionales por los gustos
    reales del amigo.
8.  **Optimización:** revisar carga, rendimiento, accesibilidad y
    experiencia móvil.

No implementar todos los efectos de golpe. Primero construir una página
visualmente sólida y después añadir animaciones de forma progresiva.

------------------------------------------------------------------------

## 13. Criterios de aceptación

El proyecto estará terminado cuando:

-   La página transmita una identidad visual propia inspirada en Zelda.
-   Zelda tenga una sección destacada y cuidada.
-   Los demás gustos se puedan añadir desde los archivos de datos.
-   El collage tenga composiciones variadas y no parezca una cuadrícula
    genérica.
-   El parallax funcione de forma fluida.
-   El cursor de espada funcione en escritorio sin romper interacciones.
-   Las tarjetas y elementos interactivos respondan correctamente.
-   La web sea responsive y accesible.
-   Las animaciones respeten la preferencia de movimiento reducido.
-   No existan errores de consola ni problemas importantes de
    rendimiento.

------------------------------------------------------------------------

## 14. Instrucción principal para la IA de desarrollo

Actúa como un **desarrollador frontend senior especializado en Astro,
TypeScript, animación web e interacción visual**.

Construye esta experiencia con un nivel de acabado visual alto. No te
limites a crear una landing page con tarjetas: diseña un pequeño mundo
explorable, con escenas conectadas, profundidad, composición artística y
animaciones cuidadas.

Prioriza:

1.  Una dirección artística coherente y memorable.
2.  Una experiencia de scroll con parallax realmente trabajado.
3.  Una sección de Zelda especialmente elaborada.
4.  Un cursor de espada que se sienta natural.
5.  Un collage personal que pueda ampliarse fácilmente.
6.  Rendimiento, responsive y accesibilidad.

Antes de implementar, define la estructura visual y los componentes.
Después desarrolla por fases y comprueba el resultado en navegador. No
inventes gustos, recuerdos ni datos personales del destinatario: deja
los espacios preparados para incorporar información real.

**Resultado esperado:** una web-regalo que parezca un pequeño universo
de fantasía creado expresamente para esa persona, con Zelda como
inspiración principal y sus gustos como contenido del collage.
