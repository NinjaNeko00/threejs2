import * as THREE from './libs/three.module.js'
import { OrbitControls } from './libs/OrbitControls.js'

const scene = new THREE.Scene()

const mesh = new THREE.Mesh(new THREE.BoxGeometry(1,1,1), new THREE.MeshNormalMaterial())


scene.add(mesh)
const sizes = { width: window.innerWidth, height: window.innerHeight }

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)

camera.position.z = 3; scene.add(camera)

const renderer = new THREE.WebGLRenderer(
  { canvas: document.querySelector('canvas.webgl'), antialias:true })

renderer.setSize(sizes.width, sizes.height);

renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))

const controls = new OrbitControls(camera, document.querySelector('canvas.webgl')); 

controls.enableDamping = true

window.addEventListener('resize', ()=>{ sizes.width = window.innerWidth; sizes.height = window.innerHeight; 
  camera.aspect = sizes.width / sizes.height; 
  camera.updateProjectionMatrix(); 
  renderer.setSize(sizes.width, sizes.height); 
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)) })

const canvas = document.querySelector('canvas.webgl')
window.addEventListener('dblclick', ()=>{ const fs = document.fullscreenElement || document.webkitFullscreenElement; 
  if(!fs){ if(canvas.requestFullscreen) canvas.requestFullscreen(); 
    else if(canvas.webkitRequestFullscreen) canvas.webkitRequestFullscreen(); } 
    else { if(document.exitFullscreen) document.exitFullscreen(); 
      else if(document.webkitExitFullscreen) document.webkitExitFullscreen(); } })

const clock = new THREE.Clock()

const tick = ()=>{ const t = clock.getElapsedTime(); 
  controls.update(); 
  renderer.render(scene,camera); 
  requestAnimationFrame(tick) }

tick()
