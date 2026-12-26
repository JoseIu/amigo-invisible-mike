/** Bailarín de reguetón construido con formas básicas de Three.js. */
import {
  BoxGeometry,
  CapsuleGeometry,
  CircleGeometry,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  MeshBasicMaterial,
  PerspectiveCamera,
  PointLight,
  Scene,
  SphereGeometry,
  TorusGeometry,
  WebGLRenderer,
} from "three";
import { glow, part, pivot, toon } from "./explorer-model";

const BPM = 126;

function buildDancer() {
  const colors = {
    skin: toon(0xb97a50),
    shirt: toon(0xf2f2f2),
    trousers: toon(0x2f4f8f),
    cap: toon(0xd7414e),
    shoes: toon(0xffffff),
    sole: toon(0x22222a),
    gold: toon(0xf2c94c),
    dark: toon(0x14141c),
  };
  const root = new Group();
  const hips = pivot(root, 0, 1.05);
  part(hips, new CylinderGeometry(0.34, 0.3, 0.3, 18), colors.trousers);
  part(hips, new TorusGeometry(0.33, 0.04, 8, 24), colors.dark, 0, 0.13).rotation.x = Math.PI / 2;

  // Piernas en dos tramos para poder doblar las rodillas.
  const legs = [-1, 1].map((side) => {
    const hip = pivot(hips, side * 0.18, -0.05);
    part(hip, new CapsuleGeometry(0.17, 0.22, 4, 12), colors.trousers, 0, -0.22);
    const knee = pivot(hip, 0, -0.45);
    part(knee, new CapsuleGeometry(0.15, 0.24, 4, 12), colors.trousers, 0, -0.2);
    part(knee, new BoxGeometry(0.3, 0.16, 0.46), colors.shoes, 0, -0.44, 0.08);
    part(knee, new BoxGeometry(0.32, 0.06, 0.48), colors.sole, 0, -0.53, 0.08);
    return { hip, knee };
  });

  // Torso con camiseta ancha y cadena.
  const chest = pivot(hips, 0, 0.1);
  part(chest, new CylinderGeometry(0.42, 0.33, 0.75, 20), colors.shirt, 0, 0.4);
  part(chest, new TorusGeometry(0.24, 0.035, 8, 24), colors.gold, 0, 0.66, 0.2).rotation.x = 1.05;
  part(chest, new CircleGeometry(0.1, 8), colors.gold, 0, 0.45, 0.42);

  const arms = [-1, 1].map((side) => {
    const shoulder = pivot(chest, side * 0.44, 0.68);
    part(shoulder, new CapsuleGeometry(0.13, 0.14, 4, 10), colors.shirt, 0, -0.13);
    part(shoulder, new CapsuleGeometry(0.09, 0.14, 4, 10), colors.skin, 0, -0.34);
    const elbow = pivot(shoulder, 0, -0.45);
    part(elbow, new CapsuleGeometry(0.085, 0.24, 4, 10), colors.skin, 0, -0.18);
    part(elbow, new SphereGeometry(0.12, 12, 10), colors.skin, 0, -0.4);
    return { shoulder, elbow };
  });

  // Cabeza con gorra hacia atrás y gafas de sol.
  const head = pivot(chest, 0, 1.2);
  part(head, new SphereGeometry(0.43, 24, 18), colors.skin);
  part(head, new SphereGeometry(0.46, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.42), colors.cap, 0, 0.04);
  part(head, new BoxGeometry(0.4, 0.06, 0.34), colors.cap, 0, 0.17, -0.5);
  [-0.17, 0.17].forEach((x) => part(head, new BoxGeometry(0.25, 0.15, 0.07), colors.dark, x, 0.03, 0.41));
  part(head, new BoxGeometry(0.12, 0.035, 0.05), colors.dark, 0, 0.07, 0.43);
  part(head, new TorusGeometry(0.1, 0.02, 6, 16, Math.PI), colors.dark, 0, -0.14, 0.4).rotation.z = Math.PI;
  [-0.45, 0.45].forEach((x) => part(head, new SphereGeometry(0.05, 8, 8), colors.gold, x, -0.1));

  return { root, hips, chest, head, legs, arms };
}

export function mountDancer(canvas: HTMLCanvasElement, calm: MediaQueryList) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 5 / 6, 0.1, 30);
  camera.position.set(0, 2.3, 7.4);
  camera.lookAt(0, 1.45, 0);
  scene.add(new HemisphereLight(0xfff0e0, 0x2a1a44, 1.6));
  const sun = new DirectionalLight(0xffffff, 1.6);
  sun.position.set(2, 5, 4);
  scene.add(sun);

  // Focos de discoteca que giran.
  const spots = [0xff3fa4, 0x3fd2ff].map((color) => {
    const light = new PointLight(color, 14, 8);
    scene.add(light);
    return light;
  });

  const tiles = [0xff3fa4, 0xf2c94c, 0x3fd2ff, 0x6fdc6f, 0xb06cff];
  const floor = Array.from({ length: 25 }, (_, i) => {
    const material = new MeshBasicMaterial({ color: tiles[i % 5], transparent: true, opacity: 0.4 });
    return part(scene, new BoxGeometry(0.46, 0.04, 0.46), material, ((i % 5) - 2) * 0.5, -0.04, (Math.floor(i / 5) - 2) * 0.5);
  });
  part(scene, new CircleGeometry(0.6, 24), glow(0xffffff, 0.15), 0, 0.01).rotation.x = -Math.PI / 2;

  const dancer = buildDancer();
  scene.add(dancer.root);

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return; // cofre cerrado
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  };
  new ResizeObserver(resize).observe(canvas);

  let started = 0;
  const draw = (now: number) => {
    const beats = calm.matches ? 0 : ((now - started) / 60000) * BPM;
    const bounce = Math.abs(Math.sin(beats * Math.PI)); // una vez por pulso
    const sway = Math.sin(beats * Math.PI); // un lado por pulso
    // Cada 8 pulsos cambia el paso de brazos; cada 32 da una vuelta.
    const move = Math.floor(beats / 8) % 3;
    const spin = beats % 32 > 28 ? ((beats % 32) - 28) / 4 : 0;

    dancer.root.rotation.y = Math.sin((beats * Math.PI) / 8) * 0.5 + spin * Math.PI * 2;
    dancer.hips.position.set(sway * 0.16, 1.05 - bounce * 0.12, 0);
    dancer.hips.rotation.set(0, sway * 0.3, sway * 0.16);
    dancer.chest.rotation.set(0.12 + bounce * 0.14, -sway * 0.25, -sway * 0.2);
    dancer.head.rotation.set(bounce * 0.18, 0, sway * 0.1);

    dancer.legs.forEach(({ hip, knee }, i) => {
      const side = i ? 1 : -1;
      const bend = 0.25 + bounce * 0.35;
      hip.rotation.set(-bend, 0, side * 0.12 - sway * 0.16);
      knee.rotation.x = bend * 1.6;
    });

    dancer.arms.forEach(({ shoulder, elbow }, i) => {
      const side = i ? 1 : -1;
      const wave = sway * side;
      if (move === 0) {
        // Puños marcando el ritmo delante del pecho.
        shoulder.rotation.set(-0.5 - wave * 0.4, 0, side * 0.35);
        elbow.rotation.set(-1.5 + wave * 0.3, 0, 0);
      } else if (move === 1) {
        // Un brazo arriba, alternando.
        const up = wave > 0 ? wave : 0;
        shoulder.rotation.set(-0.2, 0, side * (0.4 + up * 2.3));
        elbow.rotation.set(-0.8, 0, side * up * 0.3);
      } else {
        // Las dos manos al aire.
        shoulder.rotation.set(0, 0, side * (2.5 + bounce * 0.3));
        elbow.rotation.set(-0.3, 0, side * (0.2 + bounce * 0.3));
      }
    });

    spots.forEach((light, i) => {
      const angle = beats * 0.8 + i * Math.PI;
      light.position.set(Math.cos(angle) * 2, 2.5, Math.sin(angle) * 2 + 1);
    });
    floor.forEach((tile, i) => {
      (tile.material as MeshBasicMaterial).color.setHex(tiles[(i + Math.floor(beats)) % 5]!);
    });

    renderer.render(scene, camera);
  };

  return {
    setDancing(on: boolean) {
      started = performance.now();
      renderer.setAnimationLoop(on && !calm.matches ? draw : null);
      if (on) {
        resize();
        draw(started);
      }
    },
  };
}
