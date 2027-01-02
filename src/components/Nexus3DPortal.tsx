import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Nexus3DPortalProps {
  /** Accent hex reactively shifting orbital glow when hovering a portal option */
  accentHex?: string;
}

/**
 * Full-viewport, mobile-optimized Three.js 3D spatial portal scene.
 * Includes: faceted metallic core, inner glowing octahedron, dual gyroscopic gimbal rings,
 * outer geodesic wireframe dome, receding horizon perspective grid, and ambient particles.
 * Zero transmission, zero RectAreaLights, zero shadow maps, capped DPR <= 1.5.
 */
export const Nexus3DPortal: React.FC<Nexus3DPortalProps> = ({ accentHex = '#22D3EE' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetAccentRef = useRef<THREE.Color>(new THREE.Color(accentHex));
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    targetAccentRef.current.set(accentHex);
  }, [accentHex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setFallbackMode(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    const isMobile = width < 768;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#050814', 0.085);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0.4, isMobile ? 7.6 : 6.2);

    // Fast studio lighting (zero shadow maps, zero LTC tables)
    const hemi = new THREE.HemisphereLight('#C4B5FD', '#050814', 1.15);
    scene.add(hemi);

    const violetKey = new THREE.PointLight('#8B5CF6', 32, 24, 1.6);
    violetKey.position.set(-4.2, 2.8, 3.8);
    scene.add(violetKey);

    const accentKey = new THREE.PointLight('#22D3EE', 30, 24, 1.6);
    accentKey.position.set(4.0, -1.2, 4.0);
    scene.add(accentKey);

    const rim = new THREE.DirectionalLight('#60A5FA', 1.5);
    rim.position.set(0, 5, -4);
    scene.add(rim);

    // Subtle receding sci-fi perspective floor grid
    const grid = new THREE.GridHelper(32, 32, '#3B82F6', '#162042');
    grid.position.y = -2.65;
    const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.28;
    });
    scene.add(grid);

    // Central floating 3D assembly
    const coreGroup = new THREE.Group();
    coreGroup.position.set(0, isMobile ? 0.45 : 0.15, 0);
    scene.add(coreGroup);

    // 1. Sculpted obsidian-titanium core
    const coreGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: '#0F1836',
      emissive: '#1E114B',
      emissiveIntensity: 0.72,
      metalness: 0.86,
      roughness: 0.2,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    // 2. Inner glowing energy prism
    const innerGeo = new THREE.OctahedronGeometry(0.58, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: '#22D3EE',
      emissive: '#22D3EE',
      emissiveIntensity: 1.25,
      metalness: 0.35,
      roughness: 0.18,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    // 3. Outer geodesic wireframe shell
    const shellGeo = new THREE.IcosahedronGeometry(1.52, 1);
    const shellEdges = new THREE.EdgesGeometry(shellGeo);
    const shellMat = new THREE.LineBasicMaterial({
      color: '#8B5CF6',
      transparent: true,
      opacity: 0.42,
    });
    const shellLines = new THREE.LineSegments(shellEdges, shellMat);
    coreGroup.add(shellLines);

    // 4. Three precision orbital gimbal rings
    const ring1Geo = new THREE.TorusGeometry(2.05, 0.022, 12, 90);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: '#60A5FA',
      emissive: '#2563EB',
      emissiveIntensity: 0.75,
      metalness: 0.88,
      roughness: 0.2,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.12;
    coreGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.42, 0.015, 10, 96);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: '#22D3EE',
      emissive: '#0891B2',
      emissiveIntensity: 0.7,
      metalness: 0.8,
      roughness: 0.24,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = Math.PI * 0.62;
    ring2.rotation.z = Math.PI * 0.25;
    coreGroup.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(2.85, 0.01, 8, 100);
    const ring3Mat = new THREE.MeshBasicMaterial({
      color: '#8B5CF6',
      transparent: true,
      opacity: 0.36,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.x = Math.PI * 0.48;
    ring3.rotation.y = -Math.PI * 0.2;
    coreGroup.add(ring3);

    // Satellite nodes orbiting rings
    const nodeGeo = new THREE.SphereGeometry(0.055, 10, 10);
    const nodeMatA = new THREE.MeshBasicMaterial({ color: '#22D3EE' });
    const nodeMatB = new THREE.MeshBasicMaterial({ color: '#A78BFA' });
    const sat1 = new THREE.Mesh(nodeGeo, nodeMatA);
    sat1.position.set(2.05, 0, 0);
    ring1.add(sat1);
    const sat2 = new THREE.Mesh(nodeGeo, nodeMatB);
    sat2.position.set(-2.42, 0, 0);
    ring2.add(sat2);

    // Lightweight floating star/particle field
    const particleCount = isMobile ? 160 : 280;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color('#22D3EE'),
      new THREE.Color('#60A5FA'),
      new THREE.Color('#A78BFA'),
    ];
    for (let i = 0; i < particleCount; i++) {
      const r = 3.1 + Math.random() * 6.5;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.45) * 6.2;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * r - 1.5;
      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    ptsGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const ptsMat = new THREE.PointsMaterial({
      size: 0.042,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const particles = new THREE.Points(ptsGeo, ptsMat);
    scene.add(particles);

    // Interactive pointer parallax + drag rotation
    let targetX = 0;
    let targetY = 0;
    let dragX = 0;
    let dragY = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (dragging) {
        dragY += (e.clientX - lastX) * 0.007;
        dragX += (e.clientY - lastY) * 0.005;
        lastX = e.clientX;
        lastY = e.clientY;
      } else {
        const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
        const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
        targetY = nx * 0.52;
        targetX = ny * 0.3;
      }
    };
    const onUp = () => {
      dragging = false;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    container.addEventListener('pointerdown', onDown, { passive: true });

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFallbackMode(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 300);
      const h = Math.max(container.clientHeight, 300);
      const mobile = w < 768;
      camera.aspect = w / h;
      camera.position.z = mobile ? 7.6 : 6.2;
      camera.updateProjectionMatrix();
      coreGroup.position.y = mobile ? 0.45 : 0.15;
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    const currentAccent = new THREE.Color(accentHex);
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;

      const t = clock.getElapsedTime();

      // Smoothly lerp reactive portal accent color
      currentAccent.lerp(targetAccentRef.current, 0.05);
      accentKey.color.copy(currentAccent);
      innerMat.color.copy(currentAccent);
      innerMat.emissive.copy(currentAccent);
      ring2Mat.color.copy(currentAccent);
      nodeMatA.color.copy(currentAccent);

      coreMesh.rotation.y = t * 0.22;
      coreMesh.rotation.x = t * 0.1;
      innerMesh.rotation.y = -t * 0.65;
      innerMesh.rotation.z = t * 0.35;
      shellLines.rotation.y = -t * 0.12;
      shellLines.rotation.x = Math.sin(t * 0.35) * 0.1;

      ring1.rotation.z = t * 0.24;
      ring2.rotation.y = -t * 0.18;
      ring3.rotation.z = -t * 0.09;
      particles.rotation.y = t * 0.032;

      // Subtle continuous grid drift forward
      grid.position.z = (t * 0.45) % 1;

      // Smooth camera parallax + core rotation
      camera.position.x += (targetY * 0.85 - camera.position.x) * 0.04;
      camera.position.y += (0.4 - targetX * 0.5 - camera.position.y) * 0.04;
      camera.lookAt(0, isMobile ? 0.35 : 0.1, 0);

      coreGroup.rotation.y += (targetY * 0.65 + dragY - coreGroup.rotation.y) * 0.05;
      coreGroup.rotation.x += (targetX * 0.45 + dragX - coreGroup.rotation.x) * 0.05;
      coreGroup.position.y = (window.innerWidth < 768 ? 0.45 : 0.15) + Math.sin(t * 0.85) * 0.08;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);

      coreGeo.dispose();
      coreMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      shellGeo.dispose();
      shellEdges.dispose();
      shellMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      ring3Geo.dispose();
      ring3Mat.dispose();
      nodeGeo.dispose();
      nodeMatA.dispose();
      nodeMatB.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      grid.geometry.dispose();
      gridMats.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackMode) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[#050814]"
      >
        <div className="absolute inset-0 nx-grid-bg opacity-50" />
        <div
          className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-35 transition-colors duration-500"
          style={{
            background: `radial-gradient(circle, ${accentHex}66, #7C3AED44 50%, transparent 75%)`,
          }}
        />
        <div
          className="absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8B5CF6]/40 nx-orbit-spin"
          style={{ transform: 'translate(-50%, -50%) rotateX(65deg)' }}
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D NEXORA studio environment"
      role="img"
    />
  );
};
