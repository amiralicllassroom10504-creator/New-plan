
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { gsap } from 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/index.js';
import { ScrollTrigger } from 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/ScrollTrigger.js';

gsap.registerPlugin(ScrollTrigger);

const host = document.querySelector('#webgl');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x070812, 0.075);

const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 0, 8);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
host.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0x8c8cff, 0.75));
const key = new THREE.PointLight(0x5ef3e5, 28, 30);
key.position.set(3, 3, 5);
scene.add(key);

const rim = new THREE.PointLight(0xff4fd8, 24, 30);
rim.position.set(-4, -2, 1);
scene.add(rim);

const group = new THREE.Group();
scene.add(group);

const geometry = new THREE.TorusKnotGeometry(1.05, 0.31, 220, 32, 2, 5);
const material = new THREE.MeshPhysicalMaterial({
  color: 0x9b8cff,
  metalness: 0.72,
  roughness: 0.18,
  clearcoat: 1,
  clearcoatRoughness: 0.12,
  emissive: 0x24104f,
  emissiveIntensity: 0.45
});

const knot = new THREE.Mesh(geometry, material);
group.add(knot);

const wire = new THREE.Mesh(
  new THREE.IcosahedronGeometry(1.85, 2),
  new THREE.MeshBasicMaterial({
    color: 0x5ef3e5,
    wireframe: true,
    transparent: true,
    opacity: 0.16
  })
);
group.add(wire);

const particleCount = 1300;
const positions = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount; i++) {
  const radius = 3.2 + Math.random() * 5.5;
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);

  positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
  positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
  positions[i * 3 + 2] = radius * Math.cos(phi);
}

const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

const particles = new THREE.Points(
  pGeo,
  new THREE.PointsMaterial({
    color: 0xb9c7ff,
    size: 0.012,
    transparent: true,
    opacity: 0.8
  })
);
scene.add(particles);

const state = {
  x: 0, y: 0, z: 8,
  rotX: 0, rotY: 0,
  scale: 1, hue: 0
};

const timeline = gsap.timeline({
  scrollTrigger: {
    trigger: 'main',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 1.15
  }
});

timeline
  .to(state, {
    rotY: Math.PI * 1.1,
    rotX: 0.7,
    scale: 1.12,
    x: 1.15,
    y: -0.15,
    z: 6.7,
    hue: 0.15,
    ease: 'none'
  }, 0)
  .to(state, {
    rotY: Math.PI * 2.35,
    rotX: 1.35,
    scale: 0.82,
    x: -1.05,
    y: 0.05,
    z: 7.5,
    hue: 0.48,
    ease: 'none'
  }, 0.34)
  .to(state, {
    rotY: Math.PI * 3.4,
    rotX: 2.1,
    scale: 1.25,
    x: 1.1,
    y: 0.1,
    z: 6.2,
    hue: 0.78,
    ease: 'none'
  }, 0.67)
  .to(state, {
    rotY: Math.PI * 4.4,
    rotX: 2.8,
    scale: 0.68,
    x: 0,
    y: 0.15,
    z: 8.5,
    hue: 1,
    ease: 'none'
  }, 1);

document.querySelectorAll('.reveal, .chapter-copy, .outro > *').forEach((el) => {
  gsap.fromTo(el,
    { y: 35, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        end: 'top 55%',
        scrub: 0.7
      }
    }
  );
});

gsap.to('#progressBar', {
  width: '100%',
  ease: 'none',
  scrollTrigger: {
    trigger: 'main',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 0.2
  }
});

ScrollTrigger.create({
  trigger: '#chapter-02',
  start: 'top 60%',
  end: 'bottom 40%',
  onEnter: () => document.querySelector('.scroll-hint').style.opacity = '.35',
  onLeaveBack: () => document.querySelector('.scroll-hint').style.opacity = '1'
});

const colorA = new THREE.Color(0x9b8cff);
const colorB = new THREE.Color(0x5ef3e5);
const colorC = new THREE.Color(0xff4fd8);
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();

  group.rotation.x += (state.rotX - group.rotation.x) * 0.055;
  group.rotation.y += (state.rotY + t * 0.055 - group.rotation.y) * 0.055;

  group.position.x += (state.x - group.position.x) * 0.05;
  group.position.y += (state.y + Math.sin(t * 0.55) * 0.08 - group.position.y) * 0.05;

  group.scale.setScalar(
    group.scale.x + (state.scale - group.scale.x) * 0.05
  );

  camera.position.z += (state.z - camera.position.z) * 0.05;
  camera.lookAt(0, 0, 0);

  wire.rotation.x = -group.rotation.y * 0.35;
  wire.rotation.y = group.rotation.x * 0.3 - t * 0.08;
  particles.rotation.y = t * 0.012;

  const h = state.hue;
  material.color.copy(colorA).lerp(
    colorB,
    Math.max(0, 1 - Math.abs(h - 0.48) * 2)
  );
  material.color.lerp(colorC, Math.max(0, (h - 0.48) * 1.8));

  key.position.x = Math.sin(t * 0.5) * 3 + state.x;
  rim.position.y = Math.cos(t * 0.4) * 2;

  renderer.render(scene, camera);
}

animate();

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  ScrollTrigger.refresh();
});

const hint = document.querySelector('#scrollHint');

addEventListener('scroll', () => {
  hint.style.opacity = scrollY > 120 ? '0' : '1';
}, { passive: true });
