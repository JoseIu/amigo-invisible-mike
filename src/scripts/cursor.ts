/** Cursor de espada: solo con ratón (puntero fino) y sin movimiento reducido. */
const root = document.getElementById("sword-cursor");
const query = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

function init(root: HTMLElement): () => void {
  const pointer = root.querySelector<HTMLElement>(".pointer")!;
  const tilt = root.querySelector<HTMLElement>(".tilt")!;
  const trail = root.querySelector<HTMLElement>(".trail")!;
  const controller = new AbortController();
  const { signal } = controller;

  const sparks = Array.from({ length: 14 }, () => trail.appendChild(document.createElement("span")));
  let next = 0;
  let x = 0;
  let y = 0;
  let lastX = 0;
  let lastSpark = 0;
  let angle = 0;
  let frame = 0;

  // El popover vive en la "top layer", así la espada se ve también sobre los diálogos.
  const raise = () => {
    if (root.matches(":popover-open")) root.hidePopover();
    root.showPopover();
  };
  raise();
  document.addEventListener("dialog:open", raise, { signal });

  const render = () => {
    const target = Math.max(-22, Math.min(22, (x - lastX) * 1.2));
    angle += (target - angle) * 0.18;
    lastX = x;
    pointer.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    tilt.style.transform = `rotate(${angle}deg)`;
    // El bucle se detiene cuando la espada ya está quieta.
    frame = Math.abs(angle) > 0.2 || target !== 0 ? requestAnimationFrame(render) : 0;
  };

  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse") return;
      if (!root.classList.contains("is-active")) lastX = event.clientX;
      x = event.clientX;
      y = event.clientY;
      root.classList.add("is-active");
      document.documentElement.classList.add("has-sword");
      frame ||= requestAnimationFrame(render);

      if (event.timeStamp - lastSpark > 45) {
        lastSpark = event.timeStamp;
        sparks[next++ % sparks.length]!.animate(
          [
            { transform: `translate(${x}px, ${y}px) scale(1)`, opacity: 0.9 },
            { transform: `translate(${x + (Math.random() - 0.5) * 18}px, ${y + 22}px) scale(0.2)`, opacity: 0 },
          ],
          { duration: 500, easing: "ease-out" },
        );
      }
    },
    { passive: true, signal },
  );

  window.addEventListener(
    "pointerover",
    (event) => {
      const interactive = (event.target as Element).closest?.("a, button, [tabindex]");
      root.classList.toggle("is-over", Boolean(interactive));
    },
    { signal },
  );

  window.addEventListener(
    "pointerdown",
    () => {
      root.classList.remove("is-hit");
      void root.offsetWidth; // reinicia la animación
      root.classList.add("is-hit");
    },
    { signal },
  );

  document.documentElement.addEventListener("pointerleave", () => root.classList.remove("is-active"), { signal });

  return () => {
    controller.abort();
    cancelAnimationFrame(frame);
    sparks.forEach((spark) => spark.remove());
    if (root.matches(":popover-open")) root.hidePopover();
    root.classList.remove("is-active");
    document.documentElement.classList.remove("has-sword");
  };
}

if (root && "showPopover" in root) {
  let destroy: (() => void) | undefined;
  const sync = () => {
    destroy?.();
    destroy = query.matches ? init(root) : undefined;
  };
  query.addEventListener("change", sync);
  sync();
}

export {};
