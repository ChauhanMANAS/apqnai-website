import * as THREE from "three";

export function useQuantumScene(canvas: HTMLCanvasElement, isWelcomed: boolean) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x010101);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 8);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // --- 1. REALISTIC GRAY/WHITE CPU ASSEMBLY ---
  const chipGroup = new THREE.Group();

  const substrateMat = new THREE.MeshStandardMaterial({ 
    color: 0x1a1a1a, metalness: 0.5, roughness: 0.8, transparent: true 
  });
  const substrate = new THREE.Mesh(new THREE.BoxGeometry(3.5, 3.5, 0.1), substrateMat);
  chipGroup.add(substrate);

  const dieMat = new THREE.MeshStandardMaterial({ 
    color: 0xcccccc, metalness: 1, roughness: 0.2, transparent: true 
  });
  const die = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.8, 0.15), dieMat);
  die.position.z = 0.1;
  chipGroup.add(die);

  const gridMat = new THREE.MeshBasicMaterial({ 
    color: 0xffffff, transparent: true, opacity: 0.4, wireframe: true 
  });
  const logicGates = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6, 16, 16), gridMat);
  logicGates.position.z = 0.18;
  chipGroup.add(logicGates);

  const pinMat = new THREE.MeshBasicMaterial({ color: 0xeeeeee, transparent: true, opacity: 0.3 });
  for (let x = -1.6; x <= 1.6; x += 0.4) {
    for (let y = -1.6; y <= 1.6; y += 0.4) {
      if (Math.abs(x) > 0.9 || Math.abs(y) > 0.9) {
        const pin = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.1), pinMat);
        pin.position.set(x, y, 0.06);
        chipGroup.add(pin);
      }
    }
  }

  scene.add(chipGroup);
  
  const topLight = new THREE.DirectionalLight(0xffffff, 3);
  topLight.position.set(5, 5, 5);
  scene.add(topLight);
  scene.add(new THREE.AmbientLight(0xffffff, 0.1));

  // --- 2. WHITE PHOTONIC SIGNALS ---
  const photonParticles: { mesh: THREE.Mesh, curve: THREE.CatmullRomCurve3, speed: number, progress: number }[] = [];
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(angle) * 12, Math.sin(angle) * 8, -2),
      new THREE.Vector3(Math.cos(angle) * 1.5, Math.sin(angle) * 1.5, 0.2),
    ]);
    const p = new THREE.Mesh(
      new THREE.SphereGeometry(0.05, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 1, blending: THREE.AdditiveBlending })
    );
    photonParticles.push({ mesh: p, curve: curve, speed: 0.2 + Math.random() * 0.3, progress: Math.random() });
    scene.add(p);
  }

  /* ---------------- Animation Loop ---------------- */
  const clock = new THREE.Clock();
  let animationId: number;

  const animate = () => {
    animationId = requestAnimationFrame(animate);
    const delta = clock.getDelta();
    const elapsed = clock.getElapsedTime();

    const targetOpacity = isWelcomed ? 0 : 1;
    substrateMat.opacity = THREE.MathUtils.lerp(substrateMat.opacity, targetOpacity, 0.05);
    dieMat.opacity = THREE.MathUtils.lerp(dieMat.opacity, targetOpacity, 0.05);
    gridMat.opacity = THREE.MathUtils.lerp(gridMat.opacity, targetOpacity * 0.4, 0.05);
    pinMat.opacity = THREE.MathUtils.lerp(pinMat.opacity, targetOpacity * 0.3, 0.05);

    // --- ENHANCED ROTATION LOGIC ---
    // Smooth Y-axis rotation
    chipGroup.rotation.y += 0.01; 
    // Subtle X-axis oscillation to show off the die depth
    chipGroup.rotation.x = Math.sin(elapsed * 0.5) * 0.2; 

    photonParticles.forEach((p) => {
      p.progress += delta * p.speed;
      if (p.progress > 1) p.progress = 0;
      p.mesh.position.copy(p.curve.getPointAt(p.progress));
      (p.mesh.material as THREE.MeshBasicMaterial).opacity = THREE.MathUtils.lerp(
        (p.mesh.material as THREE.MeshBasicMaterial).opacity, targetOpacity, 0.05
      );
    });

    renderer.render(scene, camera);
  };
  animate();

  return () => {
    cancelAnimationFrame(animationId);
    renderer.dispose();
  };
}