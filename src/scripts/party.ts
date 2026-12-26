/** Arranca y para la música y el baile cuando se abre o se cierra el cofre. */
const box = document.querySelector<HTMLElement>("[data-party]");
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

if (box) {
  const canvas = box.querySelector("canvas")!;
  let song: HTMLAudioElement | undefined;
  let dancer: Promise<{ setDancing: (on: boolean) => void }> | undefined;

  box.addEventListener("chest:toggle", (event) => {
    const open = (event as CustomEvent<boolean>).detail;
    document.dispatchEvent(new CustomEvent("party:toggle", { detail: open }));
    if (open) {
      // Abrir el cofre es una acción explícita: la canción suena siempre.
      song ??= Object.assign(new Audio("/audio/temperatura.m4a"), { loop: true });
      song.currentTime = 0;
      song.play().catch((error) => console.warn("No se ha podido reproducir la canción:", error));
      dancer ??= import("./dancer-model").then(({ mountDancer }) => mountDancer(canvas, calm));
    } else {
      song?.pause();
    }
    dancer
      ?.then((d) => d.setDancing(open))
      .catch((error) => console.warn("No se ha podido mostrar el bailarín:", error));
  });
}

export {};
