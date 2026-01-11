import * as THREE from 'three';

// ? Setup
const sizes = {
  width: 800,
  height: 600,
};

// ? Canvas
const canvas = document.getElementById('three')!;

// ?Scene
const scene = new THREE.Scene();

// ? Objects
const group = new THREE.Group();

const cube1 = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: 0xff0000 })
);

group.add(cube1);

const axesHelper = new THREE.AxesHelper();

// ? Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height);
camera.translateZ(3);
camera.lookAt(group.position);

scene.add(group);
scene.add(camera);
scene.add(axesHelper);

// ? Renderer
const renderer = new THREE.WebGLRenderer({
  canvas,
});
renderer.setSize(sizes.width, sizes.height);

const clock = new THREE.Clock();

// ? Animations
const tick = () => {
  const elapsedTime = clock.getElapsedTime();

  // ? Update Objects
  // group.rotation.y = elapsedTime * Math.PI * 2;
  camera.position.x = Math.cos(elapsedTime);
  camera.position.y = Math.sin(elapsedTime);

  camera.lookAt(group.position);

  // ? Render
  renderer.render(scene, camera);

  window.requestAnimationFrame(tick);
};

tick();
