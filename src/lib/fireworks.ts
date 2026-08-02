import * as THREE from "three";

interface Burst {
  points: THREE.Points;
  velocities: Float32Array;
  birth: number;
  life: number;
  material: THREE.PointsMaterial;
}

const PALETTE = [0xb8934a, 0x8a6a1f, 0x9c7a32, 0xa8785f, 0xc9a15c];

export class FireworksScene {
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private bursts: Burst[] = [];
  private rafId = 0;
  private lastSpawn = 0;
  private spawnInterval = 900;
  private disposed = false;
  private container: HTMLElement;

  constructor(canvas: HTMLCanvasElement, container: HTMLElement) {
    this.container = container;
    const width = container.clientWidth;
    const height = container.clientHeight;

    this.camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    this.camera.position.set(0, 0, 18);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height);

    window.addEventListener("resize", this.handleResize);
  }

  private handleResize = () => {
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  };

  private spawnBurst() {
    const particleCount = 140 + Math.floor(Math.random() * 60);
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    const originX = (Math.random() - 0.5) * 14;
    const originY = Math.random() * 4 - 1;
    const color = new THREE.Color(PALETTE[Math.floor(Math.random() * PALETTE.length)]);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = originX;
      positions[i * 3 + 1] = originY;
      positions[i * 3 + 2] = 0;

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const speed = 2.5 + Math.random() * 3.5;

      velocities[i * 3] = Math.sin(phi) * Math.cos(theta) * speed;
      velocities[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * speed;
      velocities[i * 3 + 2] = Math.cos(phi) * speed * 0.4;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color,
      size: 0.14,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const points = new THREE.Points(geometry, material);
    this.scene.add(points);

    this.bursts.push({
      points,
      velocities,
      birth: performance.now(),
      life: 2400 + Math.random() * 500,
      material,
    });
  }

  start() {
    const loop = (time: number) => {
      if (this.disposed) return;

      if (time - this.lastSpawn > this.spawnInterval) {
        this.spawnBurst();
        this.lastSpawn = time;
        this.spawnInterval = 700 + Math.random() * 700;
      }

      for (let b = this.bursts.length - 1; b >= 0; b--) {
        const burst = this.bursts[b];
        const age = time - burst.birth;
        const t = age / burst.life;

        if (t >= 1) {
          this.scene.remove(burst.points);
          burst.points.geometry.dispose();
          burst.material.dispose();
          this.bursts.splice(b, 1);
          continue;
        }

        const positions = burst.points.geometry.attributes.position as THREE.BufferAttribute;
        const arr = positions.array as Float32Array;
        const dt = 0.016;
        const gravity = -1.2;

        for (let i = 0; i < arr.length / 3; i++) {
          arr[i * 3] += burst.velocities[i * 3] * dt;
          arr[i * 3 + 1] += burst.velocities[i * 3 + 1] * dt + 0.5 * gravity * dt * dt;
          arr[i * 3 + 2] += burst.velocities[i * 3 + 2] * dt;
          burst.velocities[i * 3 + 1] += gravity * dt;
          burst.velocities[i * 3] *= 0.985;
          burst.velocities[i * 3 + 2] *= 0.985;
        }
        positions.needsUpdate = true;
        burst.material.opacity = Math.max(1 - t, 0);
      }

      this.renderer.render(this.scene, this.camera);
      this.rafId = requestAnimationFrame(loop);
    };

    this.rafId = requestAnimationFrame(loop);
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener("resize", this.handleResize);
    for (const burst of this.bursts) {
      this.scene.remove(burst.points);
      burst.points.geometry.dispose();
      burst.material.dispose();
    }
    this.bursts = [];
    this.renderer.dispose();
  }
}
