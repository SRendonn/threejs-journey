import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/Orbitcontrols.js';
import GUI from 'lil-gui';
import gsap from 'gsap';

// ? Setup
const canvas = document.getElementById('three')!;
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};
const debug = {
  fov: 75,
  wireframe: false,
  position: 0,
  color: '#ff0000',
  animation: false,
  reload: () => {
    window.location.reload();
  },
  segments: 5,
};

// ?Scene
const scene = new THREE.Scene();

// ? Objects
const group = new THREE.Group();

const cube = new THREE.Mesh(
  new THREE.BoxGeometry(
    1,
    1,
    1,
    debug.segments,
    debug.segments,
    debug.segments
  ),
  new THREE.MeshBasicMaterial({ color: debug.color })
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

// ? Debugging
const gui = new GUI();
const cubeTweaks = gui.addFolder('Cube');
const cameraTweaks = gui.addFolder('Camera');

window.addEventListener('keydown', (ev) => {
  if (ev.key === 'h') {
    gui.show(gui._hidden);
  }
});

// ? accessing THREE objects directly
// gui.add(group.position, 'y').min(-3).max(3).step(0.01);
// gui.add(cube.material, 'wireframe');
// gui.addColor(cube.material, 'color').onChange((value: THREE.Color) => {
//   console.log('color rendered by Three.js:', value.getHexString());
// });
// gui
//   .add(camera, 'fov')
//   .min(45)
//   .max(100)
//   .step(1)
//   .onChange(() => {
//     camera.updateProjectionMatrix();
//   });
// ? accessing via debug object and onChange callback
cubeTweaks
  .add(debug, 'position')
  .min(-3)
  .max(3)
  .step(0.01)
  .onChange((v: number) => {
    group.position.setY(v);
  });
cubeTweaks.add(debug, 'wireframe').onChange((v: boolean) => {
  cube.material.wireframe = v;
});
cubeTweaks.addColor(debug, 'color').onChange((v: string) => {
  cube.material.color.set(v);
});
cubeTweaks.add(debug, 'animation').onChange(() => {
  gsap.to(cube.rotation, {
    duration: 5,
    ease: 'none',
    repeat: -1,
    y: cube.rotation.y + Math.PI * 2,
  });
});
cubeTweaks
  .add(debug, 'segments')
  .min(1)
  .max(50)
  .step(1)
  .onFinishChange((v: number) => {
    cube.geometry.dispose();
    cube.geometry = new THREE.BoxGeometry(1, 1, 1, v, v, v);
  });
cameraTweaks
  .add(debug, 'fov')
  .min(45)
  .max(105)
  .step(1)
  .onChange((v: number) => {
    camera.fov = v;
    camera.updateProjectionMatrix();
  });
gui.add(debug, 'reload');

// ? Animate
const tick = () => {
  // ? Render
  renderer.render(scene, camera);
  orbitControls.update();

  window.requestAnimationFrame(tick);
};

tick();
