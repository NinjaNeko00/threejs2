import * as THREE from './libs/three.module.js'
import GUI from 'https://cdn.jsdelivr.net/npm/lil-gui@0.18/+esm'


const scene = new THREE.Scene()

const mesh = new THREE.Mesh(new THREE.BoxGeometry(1,1,1), new THREE.MeshStandardMaterial({ color: 0xFF5C5C, metalness:0.2, roughness:0.7 })); 
scene.add(mesh)

const light = new THREE.AmbientLight(0xffffff, 0.6); scene.add(light)

const sizes = { width: window.innerWidth, height: window.innerHeight }

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100); 

camera.position.z = 3; scene.add(camera)

const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector('canvas.webgl') }); 

renderer.setSize(sizes.width, sizes.height); 

renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))

const gui = new GUI(); 

gui.add(mesh.position, 'y', -3, 3, 0.01).name('elevation'); 

gui.add(mesh, 'visible'); 

gui.add(mesh.material, 'wireframe')
// add spin controls
const params = { spin: false, spinSpeed: 1 }
gui.add(params, 'spin').name('spin')
gui.add(params, 'spinSpeed', 0, 10, 0.1).name('spinSpeed')

const clock = new THREE.Clock()

function tick(){ 
  const delta = clock.getDelta()
  if(params.spin) {
    // rotate around Y axis; speed is in radians per second
    mesh.rotation.y += params.spinSpeed * delta
  }
  renderer.render(scene,camera); 

  requestAnimationFrame(tick)
}

tick()
