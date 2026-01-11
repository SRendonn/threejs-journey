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
  new THREE.BoxGeometry(1, 1, 1, 5, 5, 5),
  new THREE.MeshBasicMaterial({ color: 0xff0000 })
);

group.add(cube1);

const axesHelper = new THREE.AxesHelper();

// ? Camera
const aspectRatio = sizes.width / sizes.height;
const camera = new THREE.OrthographicCamera(
  -1 * aspectRatio,
  1 * aspectRatio,
  1,
  -1,
  0.1,
  100
);
camera.position.set(2, 2, 2);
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
  group.rotation.y = elapsedTime;

  // ? Render
  renderer.render(scene, camera);

  window.requestAnimationFrame(tick);
};

tick();
