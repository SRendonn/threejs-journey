import * as THREE from 'three';

// ? Setup
const canvas = document.getElementById('three')!;
const sizes = {
  width: 800,
  height: 600,
};

// ? Mouse Controls
const cursor = {
  x: 0,
  y: 0,
};

canvas.addEventListener('mousemove', (event: MouseEvent) => {
  cursor.x = event.clientX / sizes.width - 0.5;
  cursor.y = event.clientY / sizes.height - 0.5;
});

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
});
renderer.setSize(sizes.width, sizes.height);

// ? Animations
const tick = () => {
  // camera.position.set(cursor.x * 5, -cursor.y * 5, camera.position.z);
  camera.position.set(
    Math.sin(cursor.x * Math.PI * 2) * 3,
    cursor.y * 5,
    Math.cos(cursor.x * Math.PI * 2) * 3
  );

  camera.lookAt(group.position);

  // ? Render
  renderer.render(scene, camera);

  window.requestAnimationFrame(tick);
};

tick();
