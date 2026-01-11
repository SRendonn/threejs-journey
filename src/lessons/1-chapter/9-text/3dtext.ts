import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/Orbitcontrols.js';
import { FontLoader, TextGeometry } from 'three/addons';
import fontSrc from '/fonts/helvetiker_regular.typeface.json?url';
import matcapSrc from '/textures/matcaps/3.png';

// ? Loader
const textureLoader = new THREE.TextureLoader();
const fontLoader = new FontLoader();

const matcapTexture = textureLoader.load(matcapSrc, (t: THREE.Texture) => {
  t.colorSpace = THREE.SRGBColorSpace;
});

fontLoader.load(fontSrc, (font) => {
  const textGeometry = new TextGeometry('Hello Three.js', {
    font,
    size: 0.5,
    depth: 0.2,
    curveSegments: 5,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.02,
    bevelOffset: 0,
    bevelSegments: 5,
  });

  textGeometry.computeBoundingBox();
  // ! moving geometry, not mesh
  // const {
  //   min: { x: minX, y: minY, z: minZ },
  //   max: { x: maxX, y: maxY, z: maxZ },
  // } = textGeometry.boundingBox!;
  // textGeometry.translate(
  //   (maxX + minX) * -0.5,
  //   (maxY + minY) * -0.5,
  //   (maxZ + minZ) * -0.5
  // );
  textGeometry.center();

  const matcapMaterial = new THREE.MeshMatcapMaterial({
    matcap: matcapTexture,
  });
  const text = new THREE.Mesh(textGeometry, matcapMaterial);
  scene.add(text);

  console.time('donuts');

  const torusGeometry = new THREE.TorusGeometry(0.2, 0.1, 12, 48);

  for (let i = 0; i < 250; i++) {
    const torus = new THREE.Mesh(torusGeometry, matcapMaterial);

    torus.position.set(
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 10
    );

    torus.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);

    const scale = Math.random();
    torus.scale.set(scale, scale, scale);

    scene.add(torus);
  }

  console.timeEnd('donuts');
});

// ? Setup
const canvas = document.getElementById('three')!;
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};

// ?Scene
const scene = new THREE.Scene();

// ? Objects

const axesHelper = new THREE.AxesHelper();

// ? Camera
const camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.height,
  0.1,
  100
);
camera.position.set(0, 0, 3);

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
