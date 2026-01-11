// ? https://threejs.org/docs/#BufferGeometry

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/Orbitcontrols.js';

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

const boxObj = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1, 5, 5, 5),
  new THREE.MeshBasicMaterial({ color: 0x0000ff })
);

const planeObj = new THREE.Mesh(
  new THREE.PlaneGeometry(1, 1),
  new THREE.MeshBasicMaterial({
    color: 0xffff00,
    side: THREE.DoubleSide,
  })
);

const circleObj = new THREE.Mesh(
  new THREE.CircleGeometry(0.5, 50),
  new THREE.MeshBasicMaterial({
    color: 0xff0000,
    side: THREE.DoubleSide,
    wireframe: true,
  })
);

const positionsArray = new Float32Array([0, 0, 0, 0, 1, 0, 1, 0, 0]);
const positionsAttribute = new THREE.BufferAttribute(positionsArray, 3);

const bufferGeometry = new THREE.BufferGeometry();
bufferGeometry.setAttribute('position', positionsAttribute);

const bufferObj = new THREE.Mesh(
  bufferGeometry,
  new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
);

planeObj.position.setX(-1.5);
circleObj.position.setX(1.5);
bufferObj.position.set(-0.5, 1.5, 0);

group.add(boxObj);
group.add(planeObj);
group.add(circleObj);
group.add(bufferObj);

const axesHelper = new THREE.AxesHelper();

// ? Camera
const camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.height,
  0.1,
  1000
);
camera.position.set(0, 0, 5);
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
