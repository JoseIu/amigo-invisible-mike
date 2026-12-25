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
  placeholder?: boolean;
}

export const memories: Memory[] = [
  { id: "m1", title: "Joselu", text: "Tu Power Ranger favorito ⚡😎", image: "/images/joselu-power.jpg", alt: "Joselu haciéndose una foto frente al espejo", tilt: -5 },
  { id: "m2", title: "[Foto 2]", text: "[PERSONALIZAR] La frase que siempre repite.", image: "/images/foto-ejemplo.svg", alt: "Hueco para una fotografía", tilt: 3, placeholder: true },
  { id: "m3", title: "[Foto 3]", text: "[PERSONALIZAR] Una broma interna.", image: "/images/foto-ejemplo.svg", alt: "Hueco para una fotografía", tilt: -2, placeholder: true },
  { id: "m4", title: "[Foto 4]", text: "[PERSONALIZAR] Ese viaje o esa tarde.", image: "/images/foto-ejemplo.svg", alt: "Hueco para una fotografía", tilt: 6, placeholder: true },
  { id: "m5", title: "[Foto 5]", text: "[PERSONALIZAR] La última aventura juntos.", image: "/images/foto-ejemplo.svg", alt: "Hueco para una fotografía", tilt: -4, placeholder: true },
];
