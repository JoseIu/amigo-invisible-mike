/** Animaciones ligadas al scroll y al ratón. Nada se ejecuta con movimiento reducido. */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

// Barra de progreso: es informativa, así que funciona siempre.
const progress = document.querySelector<HTMLElement>("[data-progress]");
if (progress) {
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  };
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update, { passive: true });
  update();
}

const mm = gsap.matchMedia();

mm.add(
  {
    motion: "(prefers-reduced-motion: no-preference)",
    wide: "(min-width: 800px)",
    fine: "(hover: hover) and (pointer: fine)",
  },
  (context) => {
    const { motion, wide, fine } = context.conditions as Record<"motion" | "wide" | "fine", boolean>;
    if (!motion) return;

    // Scroll suave
    const lenis = new Lenis({ anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const stop = () => lenis.stop();
    const start = () => lenis.start();
    document.addEventListener("dialog:open", stop);
    document.addEventListener("dialog:close", start);

    // Portal: la cámara se adentra en el mundo
    const hero = document.querySelector<HTMLElement>(".hero");
    if (hero) {
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: wide ? "+=90%" : "bottom top",
          pin: wide,
          scrub: true,
        },
      });
      hero.querySelectorAll<HTMLElement>("[data-zoom]").forEach((layer) => {
        const depth = Number(layer.dataset.zoom) * (wide ? 1 : 0.4);
        timeline.to(layer, { scale: 1 + depth, yPercent: depth * 14 }, 0);
      });
      timeline.to("[data-hero-content]", { scale: 1.15, yPercent: -18, autoAlpha: 0, duration: 0.6 }, 0);
    }

    // Parallax vertical y horizontal
    const amount = wide ? 1 : 0.45;
    gsap.utils.toArray<HTMLElement>("[data-speed], [data-x]").forEach((element) => {
      const speed = Number(element.dataset.speed ?? 0) * 40 * amount;
      const x = Number(element.dataset.x ?? 0) * amount;
      gsap.fromTo(
        element,
        { yPercent: -speed, xPercent: -x },
        {
          yPercent: speed,
          xPercent: x,
          ease: "none",
          scrollTrigger: {
            trigger: element.closest("[data-scene]"),
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });

    // Aparición de elementos al entrar en pantalla
    const reveals = gsap.utils
      .toArray<HTMLElement>("[data-reveal]")
      .filter((element) => element.getBoundingClientRect().top > innerHeight * 0.9);
    gsap.set(reveals, { opacity: 0, y: 48, scale: 0.94 });
    const show = (targets: Element[]) =>
      gsap.to(targets, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out", stagger: 0.09, overwrite: true });
    ScrollTrigger.batch(reveals, { start: "top 90%", once: true, onEnter: show });
    // Con teclado, lo enfocado nunca puede quedar invisible.
    const onFocus = (event: FocusEvent) => {
      const hidden = (event.target as Element).closest("[data-reveal]");
      if (hidden) show([hidden]);
    };
    document.addEventListener("focusin", onFocus);

    // Reacción al ratón
    let onMove: ((event: PointerEvent) => void) | undefined;
    if (fine) {
      const layers = gsap.utils.toArray<HTMLElement>("[data-mouse]").map((element) => ({
        depth: Number(element.dataset.mouse),
        x: gsap.quickTo(element, "x", { duration: 0.9, ease: "power2.out" }),
        y: gsap.quickTo(element, "y", { duration: 0.9, ease: "power2.out" }),
      }));
      onMove = (event) => {
        if (scrollY > innerHeight * 2) return;
        const dx = event.clientX / innerWidth - 0.5;
        const dy = event.clientY / innerHeight - 0.5;
        layers.forEach((layer) => {
          layer.x(-dx * layer.depth * 2);
          layer.y(-dy * layer.depth);
        });
      };
      addEventListener("pointermove", onMove, { passive: true });
    }

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      document.removeEventListener("dialog:open", stop);
      document.removeEventListener("dialog:close", start);
      document.removeEventListener("focusin", onFocus);
      if (onMove) removeEventListener("pointermove", onMove);
    };
  },
);

// Las fuentes cambian alturas: recalcula las posiciones.
document.fonts.ready.then(() => ScrollTrigger.refresh());
