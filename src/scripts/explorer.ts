/**
 * El aventurero pasea por la pantalla: cambia de lado en cada escena, avanza
 * con el scroll y, si no pasa nada, da un paseo corto. Nunca sale del viewport.
 * Con movimiento reducido se queda a la derecha y solo sube o baja.
 * El modelo 3D se carga aparte para no frenar la entrada a la web.
 */
const explorer = document.querySelector<HTMLElement>("[data-explorer]");
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
const narrow = window.matchMedia("(max-width: 900px)");

if (explorer) {
  const TOP = 64; // deja libre el marcador de arriba
  const MARGIN = 4;
  const IDLE_BEFORE_STROLL = 3500;
  const scenes = [...document.querySelectorAll<HTMLElement>("[data-scene]")];
  const input = { x: 0, y: 0, hasPointer: false, vx: 0, vy: 0, clap: false };

  // El último cofre: el aventurero se acerca a animar y aplaude cuando suena la canción.
  const chest = document.querySelector<HTMLElement>('[aria-controls="chest-final"]');
  const stage = document.querySelector<HTMLElement>("#chest-final canvas");
  let party = false;
  let cheering = false;

  /** Junto a qué hay que ponerse: la pista de baile si está sonando, o el cofre. */
  const cheerSpot = () => {
    for (const element of party ? [stage, chest] : [chest]) {
      const box = element?.getBoundingClientRect();
      if (!box?.height) continue;
      const centre = box.top + box.height / 2;
      if (centre < TOP || centre > innerHeight) continue;
      // Con el baile se aparta más, para dejar sitio al bailarín.
      const overlap = element === stage ? -explorer.offsetWidth * 0.6 : -8;
      return { x: box.left - explorer.offsetWidth + overlap, y: box.bottom - explorer.offsetHeight };
    }
    return undefined;
  };

  const position = { x: innerWidth, y: TOP };
  const target = { x: innerWidth, y: TOP };
  let lastScroll = performance.now();
  let nextStroll = 0;
  let previous = performance.now();

  const bounds = () => ({
    maxX: document.documentElement.clientWidth - explorer.offsetWidth - MARGIN,
    maxY: innerHeight - explorer.offsetHeight - MARGIN,
  });
  const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

  /** Punto del recorrido que corresponde al scroll actual. */
  const route = () => {
    const { maxX, maxY } = bounds();
    const spot = cheerSpot();
    cheering = Boolean(spot);
    if (spot) return { x: clamp(spot.x, MARGIN, maxX), y: clamp(spot.y, TOP, maxY) };
    if (calm.matches || narrow.matches) {
      // Sin sitio a los lados (o sin animaciones): siempre a la derecha.
      const max = document.documentElement.scrollHeight - innerHeight;
      const progress = max > 0 ? clamp(scrollY / max, 0, 1) : 0;
      return { x: maxX, y: TOP + (maxY - TOP) * progress };
    }
    const middle = innerHeight / 2;
    const index = Math.max(0, scenes.findLastIndex((scene) => scene.getBoundingClientRect().top <= middle));
    const box = scenes[index]?.getBoundingClientRect();
    const progress = box ? clamp((middle - box.top) / box.height, 0, 1) : 0;
    return {
      x: index % 2 === 0 ? maxX : MARGIN, // derecha, izquierda, derecha...
      y: TOP + (maxY - TOP) * (0.25 + progress * 0.75),
    };
  };

  const goToRoute = () => Object.assign(target, route());

  /** Un paseo corto sin alejarse del borde en el que está. */
  const stroll = () => {
    const { maxX, maxY } = bounds();
    const home = route();
    const inwards = home.x > maxX / 2 ? -1 : 1;
    target.x = clamp(home.x + inwards * Math.random() * 90, MARGIN, maxX);
    target.y = clamp(position.y + (Math.random() - 0.5) * 260, TOP, maxY);
  };

  const step = (now: number) => {
    const delta = Math.min((now - previous) / 1000, 0.05);
    previous = now;

    // Con el scroll suave el cofre sigue moviéndose: se vuelve a medir.
    if (cheering || party) goToRoute();

    if (!cheering && !calm.matches && !narrow.matches && now - lastScroll > IDLE_BEFORE_STROLL && now > nextStroll) {
      if (nextStroll) stroll();
      nextStroll = now + 3000 + Math.random() * 4000;
    }

    const dx = target.x - position.x;
    const dy = target.y - position.y;
    const distance = Math.hypot(dx, dy);
    // Cuanto más lejos, más deprisa, para no quedarse fuera de la escena.
    const speed = distance < 1 ? 0 : clamp(distance * 2.2, 60, 900);
    const move = calm.matches ? distance : Math.min(distance, speed * delta);
    const ratio = distance ? move / distance : 0;
    position.x += dx * ratio;
    position.y += dy * ratio;
    input.vx = delta ? (dx * ratio) / delta : 0;
    input.vy = delta ? (dy * ratio) / delta : 0;

    const { maxX, maxY } = bounds();
    position.x = clamp(position.x, MARGIN, maxX);
    position.y = clamp(position.y, TOP, maxY);
    explorer.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
    const arrived = cheering && Math.hypot(target.x - position.x, target.y - position.y) < 24;
    explorer.classList.toggle("is-cheering", arrived);
    input.clap = party && arrived;
    requestAnimationFrame(step);
  };

  addEventListener(
    "scroll",
    () => {
      lastScroll = performance.now();
      nextStroll = 0;
      goToRoute();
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
  document.addEventListener("party:toggle", (event) => {
    party = (event as CustomEvent<boolean>).detail;
    goToRoute();
  });
  addEventListener("resize", goToRoute, { passive: true });
  // La altura de la página cambia al cargar fuentes e imágenes.
  new ResizeObserver(goToRoute).observe(document.body);

  goToRoute();
  Object.assign(position, target);
  requestAnimationFrame(step);

  import("./explorer-model")
    .then(({ mountExplorer }) => mountExplorer(explorer, input, calm))
    .catch((error) => console.warn("No se ha podido mostrar el aventurero 3D:", error));
}

export {};
