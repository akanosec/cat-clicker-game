import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useGameStore } from '../store/gameStore';

const MIN_SPEED = 0.00001;
const MAX_SPEED = 0.002;
/** Keep the stars spinning this long after the cat stops. */
const SPIN_LINGER_MS = 2000;
/** Time to ramp from minimum to maximum speed. */
const RAMP_UP_MS = 5000;

const SpaceBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Build the scene once. Spinning state is read from the store inside the
  // animation loop, so clicking never tears down and rebuilds the scene.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
    camera.position.z = 1000;

    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // Star field
    const vertices: number[] = [];
    for (let i = 0; i < 5000; i++) {
      vertices.push(
        THREE.MathUtils.randFloatSpread(2000),
        THREE.MathUtils.randFloatSpread(2000),
        THREE.MathUtils.randFloatSpread(2000),
      );
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    const material = new THREE.PointsMaterial({ size: 3, color: 0xffffff });
    const stars = new THREE.Points(geometry, material);
    scene.add(stars);

    let lastSpinningTime: number | null = null;
    let rampStartTime: number | null = null;
    let frameId = 0;

    const animate = (time: number) => {
      frameId = requestAnimationFrame(animate);

      if (useGameStore.getState().isSpinning) {
        lastSpinningTime = time;
      }
      const recentlySpinning = lastSpinningTime !== null && time - lastSpinningTime <= SPIN_LINGER_MS;

      let speed = MIN_SPEED;
      if (recentlySpinning) {
        rampStartTime ??= time;
        const progress = Math.min((time - rampStartTime) / RAMP_UP_MS, 1);
        speed = MIN_SPEED + (MAX_SPEED - MIN_SPEED) * progress;
      } else {
        rampStartTime = null;
      }

      stars.rotation.y += speed;
      renderer.render(scene, camera);
    };
    frameId = requestAnimationFrame(animate);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        background: '#000008',
      }}
    />
  );
};

export default SpaceBackground;
