import * as THREE from 'three';

let CX, CY;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a1a);

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(0, 0, 4);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
const material = new THREE.MeshBasicMaterial({ color: 0x00aaff });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

function inputCubeDirections() {
    window.addEventListener("keydown", (e) => {
        CX = (e.key === "ArrowUp");
        CX = -1 * (e.key === "ArrowDown");
        CY = (e.key === "ArrowRight");
        CY = -1 * (e.key === "ArrowLeft");
    });
};

function animate() {
    requestAnimationFrame(animate);
    cube.rotation.x += CX / 100;
    cube.rotation.y += CY / 100;
    renderer.render(scene, camera);
}


animate();
