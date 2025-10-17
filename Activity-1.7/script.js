import * as THREE from './libs/three.module.js'
import { OrbitControls } from '../Activity-1.6/libs/OrbitControls.js'

const scene = new THREE.Scene()

// Create a wireframe sphere using LineSegments so it doesn't render as a perfect filled circle
const geometry = new THREE.SphereGeometry(0.8, 48, 48)

// thin line wireframe
const wire = new THREE.WireframeGeometry(geometry)
const lines = new THREE.LineSegments(wire, new THREE.LineBasicMaterial({ color: 0xff0000 }))
scene.add(lines)

// soft faint shell to give a filled look behind the wireframe (very low opacity)
const shell = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color: 0xff0000, transparent: true, opacity: 0.12 }))
scene.add(shell)

// small bright inner dot to mimic the highlight seen in your reference
const inner = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), new THREE.MeshBasicMaterial({ color: 0xff0000 }))
inner.position.set(0, -0.05, 0.12)
scene.add(inner)

const sizes = { width: window.innerWidth, height: window.innerHeight }

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 4
scene.add(camera)

const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector('canvas.webgl'), antialias: true })
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

// Orbit controls (enable mouse interaction)
const controls = new OrbitControls(camera, document.querySelector('canvas.webgl'))
controls.enableDamping = true

window.addEventListener('resize', ()=>{
	sizes.width = window.innerWidth
	sizes.height = window.innerHeight
	camera.aspect = sizes.width / sizes.height
	camera.updateProjectionMatrix()
	renderer.setSize(sizes.width, sizes.height)
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

const clock = new THREE.Clock()
const tick = ()=>{
	// update controls for damping and interaction
	controls.update()
	renderer.render(scene, camera)
	requestAnimationFrame(tick)
}

tick()
