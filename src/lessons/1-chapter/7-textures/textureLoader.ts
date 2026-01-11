import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/Orbitcontrols.js';
import colorSrc from '/textures/door/color.jpg';
import alphaSrc from '/textures/door/alpha.jpg';
import heightSrc from '/textures/door/height.png';
import normalSrc from '/textures/door/normal.jpg';
import metalSrc from '/textures/door/metallic.jpg';
import roughSrc from '/textures/door/roughness.jpg';
import ambientOcclusionSrc from '/textures/door/ambientOcclusion.jpg';
import minFilterSrc from '/textures/minFilter/checkerboard-1024x1024.png';
import magFilterSrc from '/textures/minFilter/checkerboard-8x8.png';
import minecraftSrc from '/textures/magFilter/minecraft.png';

// ? Textures
const loadingManager = new THREE.LoadingManager();

loadingManager.onLoad = () => {
  console.log('loaded');
};

loadingManager.onProgress = (url: string, loaded: number, total: number) => {
  console.log(`${loaded}/${total} : ${url}`);
};

loadingManager.onError = (url: string) => {
  console.log('failed to load', url);
};

const textureLoader = new THREE.TextureLoader(loadingManager);

const cubeTextures = {
  color: textureLoader.load(colorSrc),
  alpha: textureLoader.load(alphaSrc),
  height: textureLoader.load(heightSrc),
  normal: textureLoader.load(normalSrc), // ? Usage is different and should be png
  metal: textureLoader.load(metalSrc),
  rough: textureLoader.load(roughSrc),
  ambientOcclusion: textureLoader.load(ambientOcclusionSrc),
};

cubeTextures.color.colorSpace = THREE.SRGBColorSpace;

// cubeTextures.color.repeat.set(2, 3);
// cubeTextures.color.wrapS = THREE.MirroredRepeatWrapping;
// cubeTextures.color.wrapT = THREE.RepeatWrapping;
// cubeTextures.color.offset.x = 0.5;
// cubeTextures.color.offset.y = 0.5;
// cubeTextures.color.rotation = Math.PI * 0.25;

// cubeTextures.color.minFilter = THREE.NearestFilter; // Moiré Effect
cubeTextures.color.magFilter = THREE.NearestFilter;

// ? Setup
const canvas = document.getElementById('three')!;
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};

// ?Scene
const scene = new THREE.Scene();

// ? Objects
const group = new THREE.Group();

const cubeGeometry = new THREE.BoxGeometry(1, 1, 1, 5, 5, 5);
// console.log(cubeGeometry.getAttribute('uv'));
const cubeMaterial = new THREE.MeshBasicMaterial({
  map: cubeTextures.color,
  alphaMap: cubeTextures.alpha,
});
const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);

group.add(cube);

const axesHelper = new THREE.AxesHelper();

// ? Camera
const camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.height,
  0.1,
  100
);
camera.position.set(0, 0, 3);
camera.lookAt(group.position);

scene.add(group);
scene.add(camera);
scene.add(axesHelper);

// ? Renderer
const renderer = new THREE.WebGLRenderer({
  canvas,
  //antialias: true,
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// ? Controls
const orbitControls = new OrbitControls(camera, canvas);
orbitControls.enableDamping = true;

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

// ? Animate
const tick = () => {
  // ? Render
  renderer.render(scene, camera);
  orbitControls.update();

  window.requestAnimationFrame(tick);
};

tick();
