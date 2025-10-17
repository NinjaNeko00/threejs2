import * as THREE from './libs/three.module.js'
import GUI from 'https://cdn.jsdelivr.net/npm/lil-gui@0.18/+esm'
import { OrbitControls } from '../Activity-1.6/libs/OrbitControls.js'

const scene = new THREE.Scene()

const material = new THREE.MeshStandardMaterial({ metalness:0.2, roughness:0.7 })
const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.5,64,64), material); sphere.position.x = -1.5
const plane = new THREE.Mesh(new THREE.PlaneGeometry(1,1), material)
const torus = new THREE.Mesh(new THREE.TorusGeometry(0.3,0.2,64,128), material); torus.position.x = 1.5
scene.add(sphere, plane, torus)

// Prepare texture (optional) — load the door texture from this activity's textures folder
const textureLoader = new THREE.TextureLoader()
let doorTexture = null
doorTexture = textureLoader.load('./textures/door/color.jpg', ()=>{ /* onLoad */ }, undefined, (err)=>{ console.warn('failed to load door texture', err) })

// GUI parameters
const params = {
	wireframe: false,
	useTexture: false,
	color: '#e6e6e6'
}

material.color.set(params.color)
material.wireframe = params.wireframe

const ambient = new THREE.AmbientLight(0xffffff, 0.5); scene.add(ambient)
const point = new THREE.PointLight(0xffffff, 0.5); point.position.set(2,3,4); scene.add(point)

const sizes = { width: window.innerWidth, height: window.innerHeight }
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100); camera.position.z=3; scene.add(camera)
const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector('canvas.webgl'), antialias: true }); renderer.setSize(sizes.width, sizes.height); renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))

const controls = new OrbitControls(camera, document.querySelector('canvas.webgl'))
controls.enableDamping = true

const gui = new GUI();
gui.add(material, 'metalness').min(0).max(1).step(0.0001);
gui.add(material, 'roughness').min(0).max(1).step(0.0001)

gui.add(params, 'wireframe').name('wireframe').onChange(v=>{ material.wireframe = v })
gui.add(params, 'useTexture').name('useTexture').onChange(v=>{ material.map = v && doorTexture ? doorTexture : null; material.needsUpdate = true })
gui.addColor(params, 'color').name('color').onChange(v=>{ material.color.set(v); material.needsUpdate = true })

window.addEventListener('resize', ()=>{ sizes.width = window.innerWidth; 
  sizes.height = window.innerHeight; 
  camera.aspect = sizes.width / sizes.height; 
  camera.updateProjectionMatrix(); 
  renderer.setSize(sizes.width, sizes.height); 
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)) })

function tick(){ sphere.rotation.y+=0.01; 
  plane.rotation.y+=0.01; 
  torus.rotation.y+=0.01; 
  controls.update(); renderer.render(scene,camera); 
  requestAnimationFrame(tick) } tick()
