import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/Orbitcontrols.js';
import imgSrc from '/textures/door/color.jpg';

// ? Textures
const doorColorImg = new Image();
let doorColorTexture = new THREE.Texture(doorColorImg);
doorColorTexture.colorSpace = THREE.SRGBColorSpace;

doorColorImg.onload = () => {
  doorColorTexture.needsUpdate = true;
};

doorColorImg.src = imgSrc;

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

const cube = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1, 5, 5, 5),
  new THREE.MeshBasicMaterial({ map: doorColorTexture })
);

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
