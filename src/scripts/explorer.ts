/**
 * El aventurero: su altura sigue al scroll, camina mientras te mueves y mira
 * hacia el ratón. Con movimiento reducido solo cambia de altura.
 * El modelo 3D se carga aparte para no frenar la entrada a la web.
 */
const explorer = document.querySelector<HTMLElement>("[data-explorer]");
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

if (explorer) {
  const TOP = 64; // deja libre el marcador de arriba
  const BOTTOM = 4;
  const input = { x: 0, y: 0, hasPointer: false, walkingUntil: 0 };

  const place = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    const travel = innerHeight - TOP - BOTTOM - explorer.offsetHeight;
    explorer.style.transform = `translateY(${TOP + travel * progress}px)`;
  };

  addEventListener(
    "scroll",
    () => {
      place();
      input.walkingUntil = performance.now() + 220;
    },
    { passive: true },
  );
  addEventListener(
    "pointermove",
    (event) => {
      input.x = event.clientX;
      input.y = event.clientY;
      input.hasPointer = true;
    },
    { passive: true },
  );
  addEventListener("resize", place, { passive: true });
  // La altura de la página cambia al cargar fuentes e imágenes.
  new ResizeObserver(place).observe(document.body);
  place();

  import("./explorer-model")
    .then(({ mountExplorer }) => mountExplorer(explorer, input, calm))
    .catch((error) => console.warn("No se ha podido mostrar el aventurero 3D:", error));
}

export {};
