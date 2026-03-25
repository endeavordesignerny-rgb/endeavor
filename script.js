// Cena
const scene = new THREE.Scene();
scene.background = new THREE.Color("#35BAF3");

// Câmera
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000                                                                  
);
camera.position.set(0, 12, 30);

// Render
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);



// Geometria do oceano (bem grande)
const geometry = new THREE.PlaneGeometry(100, 100, 200, 200);

// Material de água
const material = new THREE.MeshPhysicalMaterial({
  color: 0x1ca3ec,
  roughness: 0.15,
  metalness: 0.05,
  transmission: 0.9,
  thickness: 2,
  clearcoat: 1,
  clearcoatRoughness: 0.1,
  transparent: true,
  opacity: 0.85
});

const ocean = new THREE.Mesh(geometry, material);
ocean.rotation.x = -Math.PI / 2;
scene.add(ocean);

// Luzes
scene.add(new THREE.AmbientLight(0xffffff, 0.5));

const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
dirLight.position.set(10, 20, 10);
scene.add(dirLight);

// ===== PARALLAX COM MOUSE =====
let mouseX = 0;
let mouseY = 0;

window.addEventListener("mousemove", (e) => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
});

// ===== ANIMAÇÃO DO OCEANO =====
let time = 0;

function animate() {
  time += 0.03;

  const positions = geometry.attributes.position;

  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const y = positions.getY(i);

    const wave1 = Math.sin(x * 0.25 + time) * 1.5;
    const wave2 = Math.cos(y * 0.35 + time * 1.2) * 1.2;
    const wave3 = Math.sin((x + y) * 0.15 + time * 0.8) * 0.8;

    positions.setZ(i, wave1 + wave2 + wave3);
  }

  positions.needsUpdate = true;
  geometry.computeVertexNormals();

  camera.position.x += (mouseX * 4 - camera.position.x) * 0.05;
  camera.position.y += (12 + mouseY * 2 - camera.position.y) * 0.05;
  camera.lookAt(0, 0, 0);

  renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);


animate();

// Responsivo
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
