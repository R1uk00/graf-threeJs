import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// --- 1. TRIÁNGULO (Cono de 3 lados) ---
const triGeo = new THREE.ConeGeometry(1, 1.5, 3);
const triMat = new THREE.MeshStandardMaterial({ color: 0xff5733 });
const triangle = new THREE.Mesh(triGeo, triMat);
triangle.position.x = -3;
scene.add(triangle);

// --- 2. DONA ---
const donutGeo = new THREE.TorusGeometry(0.7, 0.3, 16, 100);
const donutMat = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
const donut = new THREE.Mesh(donutGeo, donutMat);
scene.add(donut);

// --- 3. CÍRCULO (Esfera) ---
const sphereGeo = new THREE.SphereGeometry(0.8, 32, 32);
const sphereMat = new THREE.MeshStandardMaterial({ color: 0x357ac9 });
const sphere = new THREE.Mesh(sphereGeo, sphereMat);
sphere.position.x = 3;
scene.add(sphere);

// --- LUZ DIRECCIONAL
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 5, 5).normalize();
scene.add(directionalLight);

camera.position.z = 6;

function animate() {
    // Rotaciones
    triangle.rotation.y += 0.01;
    
    donut.rotation.x += 0.01;
    donut.rotation.y += 0.01;

    sphere.rotation.y += 0.02;
    sphere.rotation.x += 0.01;

    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);