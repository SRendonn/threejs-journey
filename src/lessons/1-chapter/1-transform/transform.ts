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

const cube2 = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: 0x00ff00 })
);

const cube3 = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: 0x0000ff })
);

// ? Transform Objects
cube2.position.setX(-2);
cube3.position.setX(2);

group.position.setY(1);
group.scale.setY(2);
group.rotateY(1);

group.add(cube1, cube2, cube3);

const axesHelper = new THREE.AxesHelper();

// ? Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height);
// ? Transform Camera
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
renderer.render(scene, camera);
