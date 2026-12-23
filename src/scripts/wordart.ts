// 메인 히어로 3D 워드아트. 실제 3D 글자(돌출+둥근 모서리)를 조명·그림자와 함께 그립니다.
// 화면에 보이는 정지 이미지(public/wordart.webp)는 이 장면을 그대로 캡처한 것이라, 글자·색을 바꾸면 다시 만들어야 합니다(README 참고).
import {
  Color, DirectionalLight, ExtrudeGeometry, Group, Mesh, MeshPhysicalMaterial, NeutralToneMapping,
  PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene, ShadowMaterial, WebGLRenderer,
} from 'three';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import fontData from '../data/wordart-font.json';

export const ASPECT = 4.2;
const BASE = '#f4f6f8'; // From, to — 무광 흰색
// 한 글자 단어의 강조색: E 네이비, F 퍼플
const ACCENT: Record<string, string> = { E: '#0d3a66', F: '#5b2bb5' };

export function createWordart(canvas: HTMLCanvasElement, text: string) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: false });
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.5;

  const font = new FontLoader().parse(fontData as any);
  const mat = (c: string) =>
    new MeshPhysicalMaterial({ color: new Color(c), roughness: 0.5, metalness: 0, clearcoat: 0.25, clearcoatRoughness: 0.4 });
  const base = mat(BASE);
  const accents = Object.fromEntries(Object.entries(ACCENT).map(([k, c]) => [k, mat(c)]));

  // 한 글자 단어(E, F)만 강조색. 바닥선에 나란히 세웁니다.
  const word = new Group();
  let x = 0;
  for (const w of text.split(' ')) {
    const big = w.length === 1;
    const size = 1.2;
    const depth = 0.42;
    const bevel = 0.022;
    for (const ch of w) {
      const g = new ExtrudeGeometry(font.generateShapes(ch, size), {
        depth, curveSegments: 20, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.7, bevelOffset: -bevel * 0.35, bevelSegments: 5,
      });
      const m = new Mesh(g, big ? (accents[ch] ?? base) : base);
      m.position.set(x, 0, -depth / 2);
      m.castShadow = m.receiveShadow = true;
      word.add(m);
      x += ((fontData.glyphs as any)[ch].ha / fontData.resolution) * size * 1.01;
    }
    x += 0.3;
  }
  const width = x - 0.3;
  word.children.forEach((m) => (m.position.x -= width / 2));
  scene.add(word);

  const floor = new Mesh(new PlaneGeometry(40, 40), new ShadowMaterial({ color: '#1b2a3d', opacity: 0.2 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.03;
  floor.receiveShadow = true;
  scene.add(floor);

  const key = new DirectionalLight('#ffffff', 2.4);
  key.position.set(-3.4, 5, 5.2);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 12;
  key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 4, bottom: -4, near: 1, far: 16 });
  scene.add(key);

  const cam = new PerspectiveCamera(9, ASPECT, 1, 120);
  const target = 0.4;
  const dist = (width * 1.12) / (2 * Math.tan((cam.fov * Math.PI) / 360) * ASPECT);

  /** nx, ny: -0.5 ~ 0.5 (마우스 위치) */
  function render(nx = 0, ny = 0) {
    const yaw = -0.17 + nx * 0.55;
    const pitch = 0.27 + ny * 0.24;
    cam.position.set(Math.sin(yaw) * Math.cos(pitch) * dist, target + Math.sin(pitch) * dist, Math.cos(yaw) * Math.cos(pitch) * dist);
    cam.lookAt(0, target, 0);
    renderer.render(scene, cam);
  }
  function resize() {
    const w = canvas.clientWidth;
    if (!w) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, w / ASPECT, false);
  }
  return { render, resize };
}
