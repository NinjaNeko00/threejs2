import * as THREE from './libs/three.module.js'
import { FontLoader } from './libs/FontLoader.js'
import { TextGeometry } from './libs/TextGeometry.js' 
import { OrbitControls } from '../Activity-1.6/libs/OrbitControls.js'
import GUI from 'https://cdn.jsdelivr.net/npm/lil-gui@0.18/+esm'

const scene = new THREE.Scene()
const material = new THREE.MeshStandardMaterial({ metalness: 0.4, roughness: 0.3, color: 0xffc07a })

const ambient = new THREE.AmbientLight(0x222222, 0.9)
scene.add(ambient)

const directional = new THREE.DirectionalLight(0xffffff, 1.0)
directional.position.set(5,10,7)
scene.add(directional)


const donutGeo = new THREE.TorusGeometry(0.3, 0.12, 16, 32)
for(let i=0;i<80;i++){
  const d = new THREE.Mesh(donutGeo, material)
  d.position.set((Math.random()-0.5)*20, (Math.random()-0.5)*10, (Math.random()-0.5)*20)
  d.rotation.set(Math.random()*Math.PI, Math.random()*Math.PI, 0)
  const s = 0.3 + Math.random()*1.2
  d.scale.set(s,s,s)
  scene.add(d)
}


const createText = (font) => {
  const textGeo = new TextGeometry('Hello Three.js', {
    font: font,
    size: 0.8,
    height: 0.2, // This is the 'depth' of the text
    curveSegments: 5,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.02,
    bevelOffset: 0,
    bevelSegments: 4
  });

  // Center the text geometry to make positioning easier
  textGeo.center();

  const text = new THREE.Mesh(textGeo, material);
  scene.add(text);
}


// load font and create 3D text
const fontLoader = new FontLoader()

const localFont = './fonts/helvetiker_regular.typeface.json'
const cdnFont = 'https://threejs.org/examples/fonts/helvetiker_regular.typeface.json'

fontLoader.load(localFont, (font) => {
  createText(font) // This function now exists!
}, undefined, (err) => {
  console.warn('Local font load failed, falling back to CDN', err)
  fontLoader.load(cdnFont, (font) => {
    createText(font)
  }, undefined, (err2) => {
    console.warn('CDN font load failed too', err2)
  })
})

const sizes = { width: window.innerWidth, height: window.innerHeight }
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100); 
camera.position.z=5; 
scene.add(camera)

const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector('canvas.webgl') }); 
renderer.setSize(sizes.width, sizes.height); 
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))

const controls = new OrbitControls(camera, document.querySelector('canvas.webgl'));
controls.enableDamping = true
const gui = new GUI()
gui.add(directional, 'intensity', 0, 2, 0.01).name('dirIntensity')

window.addEventListener('resize', ()=>{ sizes.width = window.innerWidth; 
  sizes.height = window.innerHeight; 
  camera.aspect = sizes.width / sizes.height; 
  camera.updateProjectionMatrix(); 
  renderer.setSize(sizes.width, sizes.height); 
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)) 
})

const tick = () => {
    controls.update()
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick)
}

tick()