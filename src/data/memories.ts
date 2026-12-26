/**
 * Galería de recuerdos. Guarda las fotos (mejor en .webp o .avif) en
 * `public/images/` y cambia `image`, `alt`, `title` y `text`.
 * No inventes recuerdos: lo de abajo es contenido de ejemplo.
 */
export interface Memory {
  id: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  /** Inclinación de la foto en grados. */
  tilt: number;
  /** Parte de la foto que se ve en la miniatura (object-position). */
  focus?: string;
  placeholder?: boolean;
}

export const memories: Memory[] = [
  {
    id: "m1",
    title: "Joselu",
    text: "Tu Power Ranger favorito ⚡😎",
    image: "/images/joselu-power.webp",
    alt: "Joselu haciéndose una foto frente al espejo",
    tilt: -5,
  },
  {
    id: "m2",
    title: "Hunter",
    text: "Se te junta lo necesitada con lo puta que eres 💅",
    image: "/images/hunter.webp",
    alt: "Hunter haciéndose una foto frente al espejo",
    tilt: 3,
    focus: "50% 30%",
  },
  {
    id: "m3",
    title: "Nury",
    text: "No nos conocemos mucho, pero espero que el año que viene nos conozcamos más ✨",
    image: "/images/nury.webp",
    alt: "Autofoto de Nury al sol, con gafas redondas",
    tilt: -2,
    focus: "50% 15%",
  },
  {
    id: "m4",
    title: "Kiya",
    text: "Ya aprenderé a amarte\nDe actor de doblaje a payaso\nMi sexy chambelán",
    image: "/images/kiya.webp",
    alt: "Kiya haciéndose una foto frente al espejo, con capucha de pelo",
    tilt: 6,
    focus: "50% 0%",
  },
  {
    id: "m5",
    title: "[Foto 5]",
    text: "[PERSONALIZAR] La última aventura juntos.",
    image: "/images/foto-ejemplo.svg",
    alt: "Hueco para una fotografía",
    tilt: -4,
    placeholder: true,
  },
];
