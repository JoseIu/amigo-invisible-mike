/** Diálogos, cofres, rupias, sonido e inclinación de tarjetas. */
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

// ── Sonido (activado por defecto; los efectos son sintetizados) ──
let audio: AudioContext | undefined;
let soundOn = true;

function chime(notes: number[]) {
  if (!soundOn) return;
  // Se crea al primer uso, que siempre llega tras un clic o una tecla.
  audio ??= new AudioContext();
  void audio.resume();
  notes.forEach((frequency, i) => {
    const start = audio!.currentTime + i * 0.09;
    const osc = audio!.createOscillator();
    const gain = audio!.createGain();
    osc.type = "triangle";
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0.12, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);
    osc.connect(gain).connect(audio!.destination);
    osc.start(start);
    osc.stop(start + 0.4);
  });
}

const soundToggle = document.querySelector<HTMLButtonElement>("[data-sound-toggle]");
soundToggle?.addEventListener("click", () => {
  soundOn = !soundOn;
  audio ??= new AudioContext();
  void audio.resume();
  soundToggle.setAttribute("aria-pressed", String(soundOn));
  soundToggle.querySelector("[data-sound-label]")!.textContent = soundOn ? "sí" : "no";
  if (!soundOn) stopClip();
  chime([523, 784]);
});

// ── Audios de las tarjetas ──
let clip: HTMLAudioElement | undefined;

function stopClip() {
  clip?.pause();
  clip = undefined;
}

function playClip(src: string) {
  // Si ya está sonando ese mismo, no lo reinicia.
  if (clip && !clip.paused && clip.getAttribute("src") === src) return;
  stopClip();
  clip = new Audio(src);
  // El navegador puede bloquearlo si aún no se ha hecho ningún clic.
  clip.play().catch(() => {});
}

document.querySelectorAll<HTMLElement>("[data-audio]").forEach((card) => {
  const src = card.dataset.audio!;
  // Al pasar el ratón solo suena con el sonido activado; al pulsar, siempre.
  card.addEventListener("pointerenter", (event) => {
    if (soundOn && event.pointerType === "mouse") playClip(src);
  });
  card.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") stopClip();
  });
  card.addEventListener("click", () => playClip(src));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter") playClip(src);
  });
  card.addEventListener("blur", stopClip);
});

// ── Destellos al descubrir algo ──
function burst(target: Element) {
  if (calm.matches) return;
  const box = target.getBoundingClientRect();
  const host = target.closest("dialog") ?? document.body;
  for (let i = 0; i < 10; i++) {
    const gem = document.createElement("span");
    gem.setAttribute("aria-hidden", "true");
    gem.style.cssText = `position:fixed;left:${box.left + box.width / 2}px;top:${box.top + box.height / 3}px;width:8px;height:13px;z-index:70;pointer-events:none;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);background:${["#4fd08a", "#f2c94c", "#6ab4f0", "#e8606c"][i % 4]}`;
    host.appendChild(gem);
    const angle = (Math.PI * 2 * i) / 10;
    const distance = 50 + Math.random() * 50;
    gem
      .animate(
        [
          { transform: "translate(0, 0) scale(1)", opacity: 1 },
          { transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance - 30}px) scale(0.4)`, opacity: 0 },
        ],
        { duration: 750, easing: "cubic-bezier(0.2, 0.7, 0.4, 1)" },
      )
      .finished.finally(() => gem.remove());
  }
}

const discovered = new WeakSet<Element>();
document.querySelectorAll("[data-discover]").forEach((card) => {
  const discover = () => {
    const hasAudio = card.hasAttribute("data-audio");
    if (discovered.has(card)) return;
    discovered.add(card);
    burst(card);
    if (!hasAudio) chime([880, 1175]);
  };
  card.addEventListener("click", discover);
  card.addEventListener("keydown", (event) => {
    if ((event as KeyboardEvent).key === "Enter") discover();
  });
});

// ── Tarjeta de la saga: elegir juego favorito ──
const sagaText = document.querySelector("[data-saga-text]");
const choices = document.querySelectorAll<HTMLButtonElement>("[data-saga-choice]");
choices.forEach((button) => {
  button.addEventListener("click", () => {
    choices.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
    if (sagaText) sagaText.textContent = button.dataset.reply!;
    burst(button);
    chime([659, 784, 1047]);
  });
});

// ── Cofres ──
document.querySelectorAll<HTMLButtonElement>("[data-chest]").forEach((button) => {
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    const content = document.getElementById(button.getAttribute("aria-controls")!)!;
    content.hidden = !open;
    content.dispatchEvent(new CustomEvent("chest:toggle", { detail: open }));
    if (open) stopClip();
    if (open) {
      burst(button);
      if (!content.hasAttribute("data-party")) chime([523, 659, 784, 1047]);
    }
  });
});

// ── Rupias escondidas (easter egg) ──
const rupees = document.querySelectorAll<HTMLButtonElement>("[data-hidden-rupee]");
const counter = document.querySelector("[data-rupee-count]");
const toast = document.getElementById("toast");
let found = 0;
let toastTimer = 0;

function notify(message: string) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3500);
}

if (counter) counter.textContent = `0/${rupees.length}`;
rupees.forEach((rupee) => {
  rupee.addEventListener("click", () => {
    burst(rupee);
    chime([988, 1319]);
    rupee.classList.add("is-found");
    found++;
    if (counter) counter.textContent = `${found}/${rupees.length}`;
    notify(found === rupees.length ? "¡Has encontrado todas las rupias! Eres leyenda." : "¡Rupia escondida encontrada!");
  });
});

// ── Diálogos (mapa y fotos) ──
function openDialog(dialog: HTMLDialogElement) {
  dialog.showModal();
  document.dispatchEvent(new CustomEvent("dialog:open"));
}

document.querySelectorAll<HTMLElement>("[data-open]").forEach((button) => {
  button.addEventListener("click", () => {
    const dialog = document.getElementById(button.dataset.open!) as HTMLDialogElement;
    openDialog(dialog);
    chime([659, 880]);
  });
});

const photoDialog = document.getElementById("photo-dialog") as HTMLDialogElement | null;
document.querySelectorAll<HTMLElement>("[data-photo]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!photoDialog) return;
    const { src, alt, title, text } = button.dataset;
    const image = photoDialog.querySelector<HTMLImageElement>("#photo-image")!;
    image.src = src!;
    image.alt = alt!;
    photoDialog.querySelector("#photo-title")!.textContent = title!;
    photoDialog.querySelector("#photo-text")!.textContent = text!;
    openDialog(photoDialog);
  });
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("close", () => document.dispatchEvent(new CustomEvent("dialog:close")));
  // Clic en el fondo: cierra.
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    const outside = event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
    if (outside) dialog.close();
  });
  // Enlaces internos: cierra antes para que el scroll esté activo.
  dialog.querySelectorAll("[data-close-dialog]").forEach((link) => {
    link.addEventListener("click", () => {
      dialog.close();
      document.dispatchEvent(new CustomEvent("dialog:close"));
    });
  });
});

// ── Inclinación 3D de tarjetas ──
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (calm.matches) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--ry", `${((event.clientX - box.left) / box.width - 0.5) * 10}deg`);
      card.style.setProperty("--rx", `${(0.5 - (event.clientY - box.top) / box.height) * 10}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
    });
  });
}

export {};
