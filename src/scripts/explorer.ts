/**
 * El personaje: su altura sigue al scroll, camina mientras te mueves
 * y se gira hacia el ratón. Con movimiento reducido solo cambia de altura.
 */
const explorer = document.querySelector<HTMLElement>("[data-explorer]");
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

if (explorer) {
  const TOP = 72; // deja libre el marcador de arriba
  const BOTTOM = 12;
  let restTimer = 0;

  const place = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    const travel = innerHeight - TOP - BOTTOM - explorer.offsetHeight;
    explorer.style.transform = `translateY(${TOP + travel * progress}px)`;
  };

  // Se gira hacia el lado del ratón y el hada vuela un poco hacia él.
  const look = (x: number, y: number) => {
    const box = explorer.getBoundingClientRect();
    const dx = x - (box.left + box.width / 2);
    const dy = y - (box.top + box.height / 3);
    const length = Math.hypot(dx, dy) || 1;
    explorer.style.setProperty("--face", dx < 0 ? "-1" : "1");
    explorer.style.setProperty("--fly-x", `${(dx / length) * 26}px`);
    explorer.style.setProperty("--fly-y", `${(dy / length) * 26}px`);
  };

  addEventListener(
    "scroll",
    () => {
      place();
      if (calm.matches) return;
      explorer.classList.add("is-walking");
      clearTimeout(restTimer);
      restTimer = window.setTimeout(() => explorer.classList.remove("is-walking"), 180);
    },
    { passive: true },
  );

  addEventListener(
    "pointermove",
    (event) => {
      if (!calm.matches) look(event.clientX, event.clientY);
    },
    { passive: true },
  );

  addEventListener("resize", place, { passive: true });
  // La altura de la página cambia al cargar fuentes e imágenes.
  new ResizeObserver(place).observe(document.body);
  place();
}

export {};
