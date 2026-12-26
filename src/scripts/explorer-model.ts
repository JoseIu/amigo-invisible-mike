/** Aventurero original construido con formas básicas de Three.js. */
import {
  AdditiveBlending,
  BoxGeometry,
  CapsuleGeometry,
  CircleGeometry,
  ConeGeometry,
  CylinderGeometry,
  DataTexture,
  DirectionalLight,
  DoubleSide,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshToonMaterial,
  NearestFilter,
  PerspectiveCamera,
  RedFormat,
  Scene,
  SphereGeometry,
  TorusGeometry,
  WebGLRenderer,
  type BufferGeometry,
  type Material,
  type Object3D,
} from "three";

export interface ExplorerInput {
  x: number;
  y: number;
  hasPointer: boolean;
  /** Velocidad del paseo en píxeles por segundo. */
  vx: number;
  vy: number;
  /** Está aplaudiendo. */
  clap: boolean;
}

// Sombreado en tres tonos, estilo dibujo animado.
const ramp = new DataTexture(new Uint8Array([110, 190, 255]), 3, 1, RedFormat);
ramp.minFilter = ramp.magFilter = NearestFilter;
ramp.needsUpdate = true;

export const toon = (color: number) => new MeshToonMaterial({ color, gradientMap: ramp });
export const glow = (color: number, opacity = 1) =>
  new MeshBasicMaterial({ color, transparent: opacity < 1, opacity, blending: AdditiveBlending, depthWrite: false, side: DoubleSide });

const colors = {
  skin: toon(0xf4c29a),
  hair: toon(0xc4532f),
  cloak: toon(0x7b3f8c),
  cloakDark: toon(0x55296a),
  trousers: toon(0x3d3552),
  leather: toon(0x6b4428),
  bag: toon(0xa9773f),
  gold: toon(0xf2c94c),
  eye: toon(0x241a12),
};

export function part(parent: Object3D, geometry: BufferGeometry, material: Material, x = 0, y = 0, z = 0) {
  const mesh = new Mesh(geometry, material);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

export function pivot(parent: Object3D, x: number, y: number, z = 0) {
  const group = new Group();
  group.position.set(x, y, z);
  parent.add(group);
  return group;
}

function buildAdventurer() {
  const root = new Group();
  const torso = pivot(root, 0, 0);

  // Piernas: giran desde la cadera.
  const legs = [-0.2, 0.2].map((x) => {
    const hip = pivot(root, x, 0.95);
    part(hip, new CapsuleGeometry(0.13, 0.42, 4, 12), colors.trousers, 0, -0.34);
    part(hip, new CylinderGeometry(0.17, 0.15, 0.34, 14), colors.leather, 0, -0.68);
    part(hip, new SphereGeometry(0.17, 14, 10), colors.leather, 0, -0.83, 0.08).scale.set(1, 0.7, 1.45);
    return hip;
  });

  // Túnica, cinturón y mochila.
  part(torso, new CylinderGeometry(0.27, 0.55, 0.95, 20), colors.cloak, 0, 1.28);
  part(torso, new TorusGeometry(0.4, 0.055, 8, 28), colors.gold, 0, 1.19).rotation.x = Math.PI / 2;
  part(torso, new BoxGeometry(0.15, 0.15, 0.06), colors.gold, 0, 1.19, 0.45);
  part(torso, new BoxGeometry(0.55, 0.55, 0.3), colors.bag, 0, 1.38, -0.48);
  part(torso, new CylinderGeometry(0.12, 0.12, 0.68, 12), colors.leather, 0, 1.72, -0.48).rotation.z = Math.PI / 2;

  // Brazos: giran desde el hombro.
  const arms = [-1, 1].map((side) => {
    const shoulder = pivot(torso, side * 0.34, 1.62);
    shoulder.rotation.z = side * 0.32;
    part(shoulder, new CapsuleGeometry(0.1, 0.4, 4, 10), colors.cloakDark, 0, -0.28);
    part(shoulder, new SphereGeometry(0.11, 12, 10), colors.skin, 0, -0.6);
    return shoulder;
  });

  // Farol en la mano derecha del personaje.
  const lantern = pivot(arms[1]!, 0, -0.68);
  part(lantern, new ConeGeometry(0.14, 0.12, 8), colors.leather, 0, -0.04);
  part(lantern, new CylinderGeometry(0.1, 0.1, 0.2, 8), new MeshBasicMaterial({ color: 0xffd97a }), 0, -0.2);
  part(lantern, new CylinderGeometry(0.12, 0.12, 0.05, 8), colors.leather, 0, -0.32);
  part(lantern, new SphereGeometry(0.24, 12, 10), glow(0xffb347, 0.3), 0, -0.2);

  // Cabeza con capucha.
  const head = pivot(torso, 0, 2.18);
  part(head, new SphereGeometry(0.44, 24, 18), colors.skin);
  // La capucha es una esfera abierta por delante.
  const hood = part(head, new SphereGeometry(0.54, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.7), colors.cloak, 0, 0.02, -0.03);
  hood.rotation.x = -Math.PI / 2 + 0.25;
  hood.material = colors.cloak.clone();
  (hood.material as MeshToonMaterial).side = DoubleSide;
  part(head, new ConeGeometry(0.24, 0.5, 14), colors.cloak, 0, 0.3, -0.5).rotation.x = -1.2;
  // Flequillo.
  [-0.22, 0, 0.22].forEach((x, i) => {
    const tuft = part(head, new SphereGeometry(0.17, 14, 10), colors.hair, x, 0.29 - Math.abs(x) * 0.2, 0.3);
    tuft.scale.set(1.1, 0.65, 0.8);
    tuft.rotation.z = (i - 1) * -0.45 + 0.15;
  });

  const eyes = [-0.15, 0.15].map((x) => {
    const eye = part(head, new SphereGeometry(0.065, 12, 10), colors.eye, x, 0.02, 0.41);
    eye.scale.set(1, 1.35, 0.6);
    part(eye, new SphereGeometry(0.022, 8, 8), new MeshBasicMaterial({ color: 0xffffff }), 0.02, 0.025, 0.06);
    return eye;
  });
  [-0.26, 0.26].forEach((x) => part(head, new CircleGeometry(0.055, 14), toon(0xe88a7a), x, -0.11, 0.39).rotation.set(0, x * 1.8, 0));
  const smile = part(head, new TorusGeometry(0.07, 0.014, 6, 16, Math.PI), colors.eye, 0, -0.13, 0.42);
  smile.rotation.z = Math.PI;

  return { root, torso, head, legs, arms, eyes, lantern };
}

function buildFairy() {
  const fairy = new Group();
  part(fairy, new SphereGeometry(0.08, 12, 10), new MeshBasicMaterial({ color: 0xffffff }));
  part(fairy, new SphereGeometry(0.19, 14, 12), glow(0x8fd8ff, 0.45));
  const wings = [-1, 1].map((side) => {
    const wing = pivot(fairy, 0, 0.02, -0.02);
    const blade = part(wing, new CircleGeometry(0.17, 18), glow(0xd4f2ff, 0.7), side * 0.19, 0.08);
    blade.scale.set(1, 0.5, 1);
    blade.rotation.z = side * 0.5;
    return wing;
  });
  return { fairy, wings };
}

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

export function mountExplorer(host: HTMLElement, input: ExplorerInput, calm: MediaQueryList) {
  const canvas = host.querySelector("canvas")!;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const scene = new Scene();
  const camera = new PerspectiveCamera(28, 1, 0.1, 30);
  camera.position.set(0, 2.2, 7.2);
  camera.lookAt(0, 1.55, 0);

  scene.add(new HemisphereLight(0xdfefff, 0x35254a, 1.7));
  const sun = new DirectionalLight(0xffe2b0, 1.8);
  sun.position.set(-3, 5, 4);
  scene.add(sun);

  const hero = buildAdventurer();
  scene.add(hero.root);
  const shadow = part(scene, new CircleGeometry(0.62, 28), new MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28 }), 0, 0.02);
  shadow.rotation.x = -Math.PI / 2;
  const { fairy, wings } = buildFairy();
  scene.add(fairy);

  let last = performance.now();
  let stride = 0; // 0 quieto, 1 andando (se mezcla suavemente)
  let phase = 0;

  const draw = (now: number) => {
    const delta = Math.min((now - last) / 1000, 0.05);
    last = now;
    const still = calm.matches;
    const time = still ? 0 : now / 1000;
    const ease = still ? 1 : 1 - Math.exp(-delta * 7);

    const speed = Math.hypot(input.vx, input.vy);
    stride += ((!still && speed > 8 ? 1 : 0) - stride) * ease;
    phase += delta * clamp(speed / 30, 12) * stride;

    // Dirección del ratón respecto al personaje.
    let dx = -260;
    let dy = 0;
    if (input.hasPointer && !still) {
      const box = host.getBoundingClientRect();
      dx = input.x - (box.left + box.width / 2);
      dy = input.y - (box.top + box.height * 0.3);
    }

    // Parado se gira hacia el ratón; andando mira hacia donde va
    // (hacia abajo, de frente; hacia arriba, de espaldas).
    const lookYaw = clamp(Math.atan(dx / 320), 1);
    const walking = stride > 0.5 && speed > 8;
    const bodyYaw = walking ? Math.atan2(input.vx, input.vy) : input.clap ? 0 : lookYaw * 0.55;
    const turn = bodyYaw - hero.root.rotation.y;
    hero.root.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * ease; // por el camino corto
    hero.head.rotation.y += (clamp((lookYaw - hero.root.rotation.y) * (1 - stride), 0.8) - hero.head.rotation.y) * ease;
    hero.head.rotation.x += (clamp(Math.atan(dy / 600), 0.35) - hero.head.rotation.x) * ease;

    const swing = Math.sin(phase) * 0.7 * stride;
    hero.legs[0]!.rotation.x = swing;
    hero.legs[1]!.rotation.x = -swing;
    hero.arms[0]!.rotation.x = -swing * 0.8;
    hero.arms[1]!.rotation.x = swing * 0.4 - 0.25;
    hero.root.position.y = Math.abs(Math.cos(phase)) * 0.09 * stride;

    // Aplausos: brazos al frente que se juntan y se separan, con saltitos.
    const clapping = input.clap && !walking;
    hero.lantern.visible = !clapping;
    hero.arms.forEach((arm, i) => {
      const side = i ? 1 : -1;
      const open = still ? 0 : Math.abs(Math.sin(time * 9));
      if (clapping) {
        arm.rotation.x = -1.45;
        arm.rotation.z = side * (-0.58 + open * 0.75);
      } else {
        arm.rotation.z = side * 0.32;
      }
    });
    if (clapping && !still) hero.root.position.y = Math.abs(Math.sin(time * 4.5)) * 0.08;
    hero.torso.scale.y = 1 + Math.sin(time * 2) * 0.012 * (1 - stride); // respiración

    const blink = !still && time % 4 < 0.12 ? 0.15 : 1.35;
    hero.eyes.forEach((eye) => (eye.scale.y = blink));

    // El hada revolotea y se asoma hacia donde está el ratón.
    const flyX = -0.58 + clamp(dx / 600, 1) * 0.18 + Math.sin(time * 1.7) * 0.07;
    const flyY = 2.86 - clamp(dy / 600, 1) * 0.18 + Math.sin(time * 2.6) * 0.07;
    fairy.position.x += (flyX - fairy.position.x) * ease;
    fairy.position.y += (flyY - fairy.position.y) * ease;
    fairy.position.z = 0.3;
    wings.forEach((wing, i) => (wing.rotation.y = (i ? -1 : 1) * Math.sin(time * 22) * 0.8));

    renderer.render(scene, camera);
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = host;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    draw(performance.now());
  };
  new ResizeObserver(resize).observe(host);

  // Con movimiento reducido queda como una figura quieta, sin bucle.
  const sync = () => {
    renderer.setAnimationLoop(calm.matches ? null : draw);
    if (calm.matches) draw(performance.now());
  };
  calm.addEventListener("change", sync);
  sync();
}
