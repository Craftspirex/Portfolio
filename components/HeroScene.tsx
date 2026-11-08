"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { playClick } from "@/lib/sound";

export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check WebGL availability
    const testCanvas = document.createElement("canvas");
    const gl = testCanvas.getContext("webgl") || testCanvas.getContext("experimental-webgl");
    if (!gl) {
      setWebglSupported(false);
      return;
    }

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;

    // ── Three.js Scene Setup ─────────────────────────────────────────
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 0, 4.8);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ── Root Group ───────────────────────────────────────────────────
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Central Core Octahedron (Deep Space Obsidian with Cyan Emissive)
    const coreGeo = new THREE.OctahedronGeometry(0.75, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0a1426,
      roughness: 0.18,
      metalness: 0.9,
      emissive: 0x2563eb,
      emissiveIntensity: 0.55,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // 2. Geometric Wireframe Outer Cage (Cyan & Blue Glow)
    const cageGeo = new THREE.IcosahedronGeometry(1.15, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    rootGroup.add(cageMesh);

    // 3. Orbital Ring A (Electric Blue)
    const ringGeoA = new THREE.TorusGeometry(1.6, 0.012, 16, 100);
    const ringMatA = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      transparent: true,
      opacity: 0.65,
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.x = Math.PI / 3;
    ringA.rotation.y = Math.PI / 6;
    rootGroup.add(ringA);

    // 4. Orbital Ring B (Vibrant Cyan)
    const ringGeoB = new THREE.TorusGeometry(1.75, 0.01, 16, 100);
    const ringMatB = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.5,
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.x = -Math.PI / 4;
    ringB.rotation.z = Math.PI / 4;
    rootGroup.add(ringB);

    // 5. Orbital Spherical Nodes (Aurora Highlights)
    const nodeGeo = new THREE.SphereGeometry(0.045, 12, 12);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const nodes: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      rootGroup.add(node);
      nodes.push(node);
    }

    // 6. Floating Ambient Micro-Particles
    const particleCount = 65;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.6 + Math.random() * 0.7;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x8b5cf6,
      size: 0.035,
      transparent: true,
      opacity: 0.85,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particles);

    // ── Lighting ─────────────────────────────────────────────────────
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(0x2563eb, 5, 10);
    keyLight.position.set(3, 3, 3);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x22d3ee, 3.5, 10);
    rimLight.position.set(-3, -2, -2);
    scene.add(rimLight);

    // ── Pointer Tracking & Physics Spin ──────────────────────────────
    let targetRX = 0;
    let targetRY = 0;
    let spinVelocityX = 0;
    let spinVelocityY = 0;

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetRY = x * 1.2;
      targetRX = y * 0.8;
    };
    window.addEventListener("mousemove", onPointerMove);

    // ── Click Ripple & Physics Velocity Impulse ──────────────────────
    const clock = new THREE.Clock();
    const ripples: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; born: number }[] = [];

    const handleContainerClick = () => {
      playClick();
      if (reducedMotion) return;

      spinVelocityY += (Math.random() > 0.5 ? 1 : -1) * (0.15 + Math.random() * 0.2);
      spinVelocityX += (Math.random() - 0.5) * 0.1;

      const rippleGeo = new THREE.RingGeometry(0.2, 0.28, 48);
      const rippleMat = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
      });
      const ripple = new THREE.Mesh(rippleGeo, rippleMat);
      ripple.rotation.x = rootGroup.rotation.x;
      ripple.rotation.y = rootGroup.rotation.y;
      scene.add(ripple);

      ripples.push({
        mesh: ripple,
        mat: rippleMat,
        born: clock.getElapsedTime(),
      });
    };

    container.addEventListener("click", handleContainerClick);

    // ── Resize Observer ──────────────────────────────────────────────
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: w, height: h } = entry.contentRect;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    ro.observe(container);

    // ── Animation Loop ───────────────────────────────────────────────
    let rafId: number;

    const render = () => {
      rafId = requestAnimationFrame(render);
      const t = clock.getElapsedTime();

      if (!reducedMotion) {
        coreMesh.rotation.y = t * 0.35;
        coreMesh.rotation.x = t * 0.18;

        cageMesh.rotation.y = -t * 0.2;
        cageMesh.rotation.z = t * 0.12;

        ringA.rotation.z = t * 0.25;
        ringB.rotation.z = -t * 0.3;

        particles.rotation.y = t * 0.06;

        nodes.forEach((node, idx) => {
          const angle = t * 0.8 + (idx * Math.PI) / 2;
          node.position.x = 1.6 * Math.cos(angle);
          node.position.y = 1.6 * Math.sin(angle) * Math.cos(Math.PI / 3);
          node.position.z = 1.6 * Math.sin(angle) * Math.sin(Math.PI / 3);
        });

        rootGroup.rotation.y += (targetRY - rootGroup.rotation.y) * 0.06 + spinVelocityY;
        rootGroup.rotation.x += (targetRX - rootGroup.rotation.x) * 0.06 + spinVelocityX;

        spinVelocityY *= 0.94;
        spinVelocityX *= 0.94;

        rootGroup.position.y = Math.sin(t * 1.5) * 0.08;

        for (let i = ripples.length - 1; i >= 0; i--) {
          const r = ripples[i];
          const age = t - r.born;
          const scale = 1 + age * 4.5;
          r.mesh.scale.set(scale, scale, 1);
          r.mat.opacity = Math.max(0, 0.85 - age * 1.4);

          if (age > 0.65) {
            scene.remove(r.mesh);
            r.mesh.geometry.dispose();
            r.mat.dispose();
            ripples.splice(i, 1);
          }
        }
      }

      renderer.render(scene, camera);
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("mousemove", onPointerMove);
      container.removeEventListener("click", handleContainerClick);

      ripples.forEach((r) => {
        scene.remove(r.mesh);
        r.mesh.geometry.dispose();
        r.mat.dispose();
      });

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ringGeoA.dispose();
      ringMatA.dispose();
      ringGeoB.dispose();
      ringMatB.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, []);

  if (!webglSupported) {
    return (
      <div className="w-full h-full min-h-[320px] sm:min-h-[380px] flex items-center justify-center">
        <div className="relative w-48 h-48 sm:w-52 sm:h-52">
          <div className="absolute inset-0 rounded-full border border-[#2563EB]/30 animate-spin-slow" />
          <div className="absolute inset-6 rounded-full border border-dashed border-[#22D3EE]/40" />
          <div className="absolute inset-12 rounded-full bg-[#2563EB]/10 border border-[#22D3EE]/50 flex items-center justify-center">
            <span className="text-[#22D3EE] font-mono font-bold text-sm tracking-widest">ARVÉN</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[300px] xs:min-h-[340px] sm:min-h-[400px] lg:min-h-[460px] cursor-pointer flex items-center justify-center relative select-none"
      title="Click or move cursor to interact with 3D signature"
      aria-label="Interactive 3D Geometric Brand Signature — Click to trigger shockwaves"
    />
  );
}
