/**
 * Gustos de la persona. Para añadir uno nuevo, copia un objeto de `interests`
 * y apunta `zone` a una de las zonas del mapa.
 * No inventes gustos: añade solo los confirmados.
 */
export type CardSize = "small" | "medium" | "large" | "tall" | "wide";

export interface Zone {
  id: string;
  /** Nombre fantástico de la isla. */
  name: string;
  category: string;
  /** Texto que se muestra mientras la zona no tenga gustos. */
  hint: string;
  /** Posición en el mapa de escritorio, en % del lienzo. */
  x: number;
  y: number;
  color: string;
  icon: "crest" | "gamepad" | "scroll" | "reel" | "note" | "mask" | "compass" | "potion" | "tower" | "star";
}

export interface Interest {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  /** Texto alternativo de la imagen. */
  alt: string;
  size: CardSize;
  zone: string;
  featured?: boolean;
  /** Marca el contenido de ejemplo que hay que sustituir. */
  placeholder?: boolean;
}

export const zones: Zone[] = [
  { id: "juegos", name: "Reino de los Mandos", category: "Videojuegos", hint: "Otras partidas inolvidables.", x: 17, y: 25, color: "#5fb376", icon: "gamepad" },
  { id: "series", name: "Archipiélago de los Capítulos", category: "Anime y series", hint: "Las historias que se ven del tirón.", x: 42, y: 13, color: "#6aa9d8", icon: "scroll" },
  { id: "pelis", name: "Cueva de las Luces", category: "Películas", hint: "Las que se pueden ver mil veces.", x: 71, y: 19, color: "#c98bd6", icon: "reel" },
  { id: "musica", name: "Bosque de las Melodías", category: "Música", hint: "La banda sonora del viaje.", x: 86, y: 45, color: "#e59a5b", icon: "note" },
  { id: "personajes", name: "Salón de los Héroes", category: "Personajes favoritos", hint: "Compañeros de aventura.", x: 70, y: 74, color: "#d96c6c", icon: "mask" },
  { id: "aficiones", name: "Taller del Viajero", category: "Aficiones", hint: "En qué se le van las horas.", x: 45, y: 85, color: "#d9b44a", icon: "compass" },
  { id: "comida", name: "Posada del Caldero", category: "Comida y bebida", hint: "Lo que recupera todos los corazones.", x: 18, y: 76, color: "#b98a5a", icon: "potion" },
  { id: "lugares", name: "Torres del Horizonte", category: "Lugares especiales", hint: "Sitios a los que siempre volver.", x: 8, y: 51, color: "#7fc4b8", icon: "tower" },
  { id: "bromas", name: "Santuario de los Secretos", category: "Recuerdos y bromas internas", hint: "Solo para iniciados.", x: 62, y: 46, color: "#e3d27a", icon: "star" },
  { id: "hyrule", name: "Hyrule", category: "The Legend of Zelda", hint: "El corazón del mapa.", x: 34, y: 49, color: "#f2c94c", icon: "crest" },
];

export const interests: Interest[] = [
  {
    id: "zelda",
    title: "The Legend of Zelda",
    category: "Videojuegos",
    description: "Una de sus sagas favoritas.",
    image: "/images/zelda.svg",
    alt: "Espada clavada en una roca bajo un cielo dorado",
    size: "large",
    zone: "hyrule",
    featured: true,
  },
  { id: "vegana", title: "Comida vegana", category: "Comida y bebida", description: "La recompensa perfecta tras cada mazmorra.", image: "/images/comida-vegana.svg", alt: "Cuenco de verduras de colores", size: "medium", zone: "comida" },
  { id: "marina", title: "Marina and the Diamonds", category: "Música", description: "La banda sonora de la aventura.", image: "/images/marina.svg", alt: "Diamantes brillantes y notas musicales", size: "wide", zone: "musica" },
  { id: "sacaleches", title: "El saca leches 3mil", category: "Bromas internas", description: "Quien lo sabe, lo sabe.", image: "/images/saca-leches-3mil.svg", alt: "Artefacto legendario inventado con el número 3000", size: "small", zone: "bromas" },
  { id: "calamardo", title: "Calamardo wapo", category: "Bromas internas", description: "Belleza certificada. No se admiten reclamaciones.", image: "/images/calamardo-wapo.jpeg", alt: "Calamardo en su versión guapa", size: "tall", zone: "bromas" },
  // ── Ejemplos: sustitúyelos o bórralos cuando conozcas más gustos ──
  { id: "ej-juego", title: "Otro videojuego", category: "Videojuegos", description: "Añade aquí otra de sus partidas favoritas.", image: "/images/misterio-bosque.svg", alt: "", size: "tall", zone: "juegos", placeholder: true },
  { id: "ej-serie", title: "Una serie", category: "Anime y series", description: "¿Cuál recomienda a todo el mundo?", image: "/images/misterio-cielo.svg", alt: "", size: "wide", zone: "series", placeholder: true },
  { id: "ej-peli", title: "Una película", category: "Películas", description: "Esa que se sabe de memoria.", image: "/images/misterio-noche.svg", alt: "", size: "small", zone: "pelis", placeholder: true },
  { id: "ej-aficion", title: "Una afición", category: "Aficiones", description: "Lo que hace cuando nadie mira el reloj.", image: "/images/misterio-bosque.svg", alt: "", size: "wide", zone: "aficiones", placeholder: true },
  { id: "ej-lugar", title: "Un lugar", category: "Lugares especiales", description: "Ese rincón con historia propia.", image: "/images/misterio-cielo.svg", alt: "", size: "medium", zone: "lugares", placeholder: true },
];

/** Objetos del inventario de la sección Hyrule (referencias generales a la aventura). */
export interface Relic {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const relics: Relic[] = [
  { id: "mapa", title: "El mapa", description: "Cada rincón sin explorar es una promesa.", image: "/images/reliquia-mapa.svg", alt: "Mapa de pergamino con una ruta marcada" },
  { id: "llave", title: "La llave de la mazmorra", description: "Siempre está en el último cofre que abres.", image: "/images/reliquia-llave.svg", alt: "Llave dorada antigua" },
  { id: "farol", title: "El farol", description: "Para las cuevas donde no llega el sol.", image: "/images/reliquia-farol.svg", alt: "Farol encendido" },
  { id: "pocion", title: "La poción", description: "Recupera corazones y ánimos.", image: "/images/reliquia-pocion.svg", alt: "Frasco con una poción roja" },
];
