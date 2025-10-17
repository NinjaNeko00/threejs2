import * as THREE from './libs/three.module.js'
import { OrbitControls } from '../Activity-1.6/libs/OrbitControls.js'
import GUI from 'https://cdn.jsdelivr.net/npm/lil-gui@0.18/+esm'

const scene = new THREE.Scene()

const loader = new THREE.TextureLoader()
let tex
try { tex = loader.load('./textures/door/color.jpg') } catch(e) { tex = null }
if(!tex){ const size=128; const data=new Uint8Array(3*size*size); 
  for(let y=0;y<size;y++) for(let x=0;x<size;x++){ const idx=(y*size+x)*3; 
    const c = ((x^y)&8)?255:0; data[idx]=data[idx+1]=data[idx+2]=c } tex = new THREE.DataTexture(data, size, size, THREE.RGBFormat); 
    tex.needsUpdate=true }

const mat = new THREE.MeshStandardMaterial({ map: tex })

const box = new THREE.Mesh(new THREE.BoxGeometry(1.5,1.5,1.5), mat); 
scene.add(box)

const ambient = new THREE.AmbientLight(0xECE9E9, 0.6); 
scene.add(ambient)

const dir = new THREE.DirectionalLight(0xFFFFFF, 0.6); 
dir.position.set(2,3,2); 
scene.add(dir)

const sizes = { width: window.innerWidth, height: window.innerHeight }
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 3
scene.add(camera)

const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector('canvas.webgl'), antialias: true })
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

const controls = new OrbitControls(camera, document.querySelector('canvas.webgl'))
controls.enableDamping = true

const gui = new GUI()
const params = { rotationSpeed: 0.01 }
gui.add(params, 'rotationSpeed', 0, 0.2, 0.001).name('rotationSpeed')

window.addEventListener('resize', ()=>{ sizes.width = window.innerWidth; 
  sizes.height = window.innerHeight; 
  camera.aspect = sizes.width / sizes.height; 
  camera.updateProjectionMatrix(); 
  renderer.setSize(sizes.width, sizes.height); 
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)) })

function tick(){ box.rotation.y += params.rotationSpeed; 
  controls.update(); renderer.render(scene,camera); 
  requestAnimationFrame(tick) } tick()
