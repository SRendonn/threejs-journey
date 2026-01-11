import * as THREE from 'three';
import GUI from 'lil-gui';
import { OrbitControls } from 'three/addons/controls/Orbitcontrols.js';
import { HDRLoader } from 'three/examples/jsm/Addons.js';
import colorSrc from '/textures/door/color.jpg';
import alphaSrc from '/textures/door/alpha.jpg';
import heightSrc from '/textures/door/height.png';
import normalSrc from '/textures/door/normal.jpg';
import metalSrc from '/textures/door/metallic.jpg';
import roughSrc from '/textures/door/roughness.jpg';
import aoSrc from '/textures/door/ambientOcclusion.jpg';
import matcapSrc from '/textures/matcaps/1.png';
import gradientSrc from '/textures/gradients/3.jpg';

// ? Setup
const canvas = document.getElementById('three')!;

const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};

const clock = new THREE.Clock();

// ?Scene
const scene = new THREE.Scene();

// ? Textures
const loadingManager = new THREE.LoadingManager();
const textureLoader = new THREE.TextureLoader(loadingManager);

const doorTextures = {
  color: textureLoader.load(colorSrc),
  alpha: textureLoader.load(alphaSrc),
  height: textureLoader.load(heightSrc),
  normal: textureLoader.load(normalSrc), // ? should be png
  metal: textureLoader.load(metalSrc),
  rough: textureLoader.load(roughSrc),
  ao: textureLoader.load(aoSrc),
  matcap: textureLoader.load(matcapSrc),
  gradient: textureLoader.load(gradientSrc),
};

doorTextures.color.colorSpace = THREE.SRGBColorSpace;

doorTextures.matcap.colorSpace = THREE.SRGBColorSpace;

doorTextures.gradient.generateMipmaps = false;
doorTextures.gradient.magFilter = THREE.NearestFilter;

// ? Objects
const group = new THREE.Group();

// ? MeshBasicMaterial

const basicMaterial = new THREE.MeshBasicMaterial({
  map: doorTextures.color,
  alphaMap: doorTextures.alpha,
  transparent: true,
  color: 0xffffff,
  side: THREE.DoubleSide,
});

// ? MeshNormalMaterial: for normal maps (surface direction for fake depth)
const normalMaterial = new THREE.MeshNormalMaterial({
  flatShading: true,
  normalMap: doorTextures.normal,
});

// ? MeshMatcapMaterial: for fake, static lighting
const matcapMaterial = new THREE.MeshMatcapMaterial({
  matcap: doorTextures.matcap,
});

// ? MeshDepthMaterial: used mainly by Three.js internally
const depthMaterial = new THREE.MeshDepthMaterial({});

// ? MeshLambertMaterial: performant, needs light, matte.
const lambertMaterial = new THREE.MeshLambertMaterial();

// ? MeshPhongMaterial: adds specular highlights, glossy
const phongMaterial = new THREE.MeshPhongMaterial({
  shininess: 100,
  specular: 0x1188ff,
});

// ? MeshToonMaterial: similar to MeshLambertMaterial, but cartoonish
const toonMaterial = new THREE.MeshToonMaterial({
  gradientMap: doorTextures.gradient,
});

// ? MeshStandardMaterial: uses PBR (physics-based rendering). Supports roughness, metalness, etc.
const standardMaterial = new THREE.MeshStandardMaterial({
  map: doorTextures.color,
  alphaMap: doorTextures.alpha,
  aoMap: doorTextures.ao,
  displacementMap: doorTextures.height,
  normalMap: doorTextures.normal,
  metalnessMap: doorTextures.metal,
  roughnessMap: doorTextures.rough,
  transparent: true,
  displacementScale: 0.1,
  roughness: 1,
  metalness: 1,
  normalScale: new THREE.Vector2(1, 1),
});

// ? MeshPhysicalMaterial extends on MeshStandardMaterial and adds more properties like clearcoat, transmission, ior, etc.
const physicalMaterial = new THREE.MeshPhysicalMaterial({
  map: doorTextures.color,
  alphaMap: doorTextures.alpha,
  aoMap: doorTextures.ao,
  displacementMap: doorTextures.height,
  normalMap: doorTextures.normal,
  metalnessMap: doorTextures.metal,
  roughnessMap: doorTextures.rough,
  transparent: true,
  displacementScale: 0.1,
  roughness: 1,
  metalness: 1,
  normalScale: new THREE.Vector2(1, 1),
  clearcoat: 0,
  clearcoatRoughness: 0,
  sheen: 0,
  sheenRoughness: 1,
  sheenColor: 0x000000,
  iridescence: 0,
  iridescenceIOR: 1.3,
  iridescenceThicknessRange: [100, 400],
  transmission: 1,
  ior: 1.5,
  thickness: 0.5,
});

// ? Other Materials
// THREE.PointsMaterial, THREE.ShaderMaterial, THREE.RawShaderMaterial;

const currentMaterial = physicalMaterial;

// sphere, plane, torus
const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(0.5, 64, 64),
  currentMaterial
);
const plane = new THREE.Mesh(
  new THREE.PlaneGeometry(1, 1, 100, 100),
  currentMaterial
);
const torus = new THREE.Mesh(
  new THREE.TorusGeometry(0.3, 0.2, 64, 128),
  currentMaterial
);

sphere.position.setX(-1.5);
torus.position.setX(1.5);

group.add(sphere);
group.add(plane);
group.add(torus);

// ? Environment Map

const hdrLoader = new HDRLoader();
hdrLoader.load('/textures/environmentMap/2k.hdr', (envMap) => {
  envMap.mapping = THREE.EquirectangularReflectionMapping;

  scene.background = envMap;
  scene.environment = envMap;
});

// ? Lights
const ambientLight = new THREE.AmbientLight(0xffffff, 1);

const pointLight = new THREE.PointLight(0xffffff, 30);
pointLight.position.set(2, 3, 4);

// ? Helpers
const axesHelper = new THREE.AxesHelper();
const pointLightHelper = new THREE.PointLightHelper(pointLight);

// ? Camera
const camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.height,
  0.1,
  100
);
camera.position.set(0, 0, 3);
camera.lookAt(group.position);

// ? Controls
const orbitControls = new OrbitControls(camera, canvas);
orbitControls.enableDamping = true;

scene.add(group);
scene.add(camera);
scene.add(ambientLight);
// scene.add(pointLight);
scene.add(axesHelper);
scene.add(pointLightHelper);

// ? Debugging
const gui = new GUI();

const debugObj = {
  colorMap: true,
  alphaMap: true,
  aoMap: true,
  normalMap: true,
  heightMap: true,
  metalnessMap: true,
  roughnessMap: true,
  metalness: currentMaterial.metalness,
  roughness: currentMaterial.roughness,
  rotation: true,
};

const mapsTweaks = gui.addFolder('Maps');

mapsTweaks.add(debugObj, 'colorMap').onChange((value: boolean) => {
  if (value) {
    currentMaterial.map = doorTextures.color;
  } else {
    currentMaterial.map = null;
  }
  currentMaterial.needsUpdate = true;
});

mapsTweaks.add(debugObj, 'alphaMap').onChange((value: boolean) => {
  if (value) {
    currentMaterial.alphaMap = doorTextures.alpha;
  } else {
    currentMaterial.alphaMap = null;
  }
  currentMaterial.needsUpdate = true;
});

mapsTweaks.add(debugObj, 'aoMap').onChange((value: boolean) => {
  if (value) {
    currentMaterial.aoMap = doorTextures.ao;
  } else {
    currentMaterial.aoMap = null;
  }
  currentMaterial.needsUpdate = true;
});

mapsTweaks.add(debugObj, 'normalMap').onChange((value: boolean) => {
  if (value) {
    currentMaterial.normalMap = doorTextures.normal;
  } else {
    currentMaterial.normalMap = null;
  }
  currentMaterial.needsUpdate = true;
});

mapsTweaks.add(debugObj, 'heightMap').onChange((value: boolean) => {
  if (value) {
    currentMaterial.displacementMap = doorTextures.height;
  } else {
    currentMaterial.displacementMap = null;
  }
  currentMaterial.needsUpdate = true;
});

mapsTweaks.add(debugObj, 'metalnessMap').onChange((value: boolean) => {
  if (value) {
    currentMaterial.metalnessMap = doorTextures.metal;
  } else {
    currentMaterial.metalnessMap = null;
  }
  currentMaterial.needsUpdate = true;
});

mapsTweaks.add(debugObj, 'roughnessMap').onChange((value: boolean) => {
  if (value) {
    currentMaterial.roughnessMap = doorTextures.rough;
  } else {
    currentMaterial.roughnessMap = null;
  }
  currentMaterial.needsUpdate = true;
});

gui
  .add(debugObj, 'metalness')
  .min(0)
  .max(1)
  .step(0.001)
  .onChange((value: number) => {
    currentMaterial.metalness = value;
  });
gui
  .add(debugObj, 'roughness')
  .min(0)
  .max(1)
  .step(0.001)
  .onChange((value: number) => {
    currentMaterial.roughness = value;
  });

gui.add(debugObj, 'rotation').onChange((value: boolean) => {
  if (value) clock.start();
  else {
    clock.stop();

    sphere.rotation.set(0, 0, 0);
    plane.rotation.set(0, 0, 0);
    torus.rotation.set(0, 0, 0);
  }
});

// ? Renderer
const renderer = new THREE.WebGLRenderer({
  canvas,
  //antialias: true,
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// ? Window resize and fullscreen
window.addEventListener('resize', () => {
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

canvas.addEventListener('dblclick', () => {
  if (!document.fullscreenElement) {
    canvas.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
});

function rotation() {
  if (!debugObj.rotation) {
    return;
  }

  const elapsedTime = clock.getElapsedTime();

  sphere.rotation.set(-0.15 * elapsedTime, 0.1 * elapsedTime, 0);
  plane.rotation.set(-0.15 * elapsedTime, 0.1 * elapsedTime, 0);
  torus.rotation.set(-0.15 * elapsedTime, 0.1 * elapsedTime, 0);
}

// ? Animate
const tick = () => {
  rotation();
  // ? Render
  renderer.render(scene, camera);
  orbitControls.update();

  window.requestAnimationFrame(tick);
};

tick();
