import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Product } from '../../types/product';
import { Rotate3D, RefreshCw, Sparkles } from 'lucide-react';

interface Product3DViewerProps {
  product: Product;
  className?: string;
  autoRotate?: boolean;
  theme?: 'dark' | 'transparent';
}

export const Product3DViewer: React.FC<Product3DViewerProps> = ({
  product,
  className = '',
  autoRotate = true,
  theme = 'dark',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isRotating, setIsRotating] = useState(autoRotate);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 450;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 3.8);

    // 2. WebGL Renderer with Transparent Clear Color
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true, // Transparent canvas, zero white background
      powerPreference: 'high-performance',
    });
    renderer.setClearColor(0x000000, 0); // 100% transparent
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 3. Cinematic Studio Lighting (Warm Key, Champagne Gold Rim, Ambient)
    const ambientLight = new THREE.AmbientLight(0xfff5e6, 1.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(2.5, 3.5, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    scene.add(keyLight);

    // Dramatic Champagne Rim Light highlighting packaging silhouette
    const rimLight = new THREE.DirectionalLight(0xd4af37, 2.8);
    rimLight.position.set(-3.5, 2.5, -2.5);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xfff8ee, 1.2, 10);
    fillLight.position.set(0, -2, 2.5);
    scene.add(fillLight);

    // 4. Soft Contact Shadow Plane on Studio Floor
    const shadowGeo = new THREE.PlaneGeometry(3.6, 3.6);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.35 });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.4;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // 5. Texture mapping without white borders
    const textureLoader = new THREE.TextureLoader();

    // Map to pure cropped packaging textures (zero white paper border)
    let frontTexUrl = '/products/3d-textures/choco-front.jpg';
    let backTexUrl = '/products/3d-textures/choco-back.jpg';
    let sideColor = 0x241512;
    let isPouch = false;

    if (product.id === 'millet-nutri-bar') {
      frontTexUrl = '/products/3d-textures/millet-front.jpg';
      backTexUrl = '/products/3d-textures/millet-back.jpg';
      sideColor = 0x224c7a;
    } else if (product.id === 'nutri-ragi-mix') {
      frontTexUrl = '/products/3d-textures/ragimix-front.jpg';
      backTexUrl = '/products/3d-textures/ragimix-back.jpg';
      sideColor = 0x3d6139;
      isPouch = true;
    } else if (product.id === 'ragi-bhel') {
      frontTexUrl = '/products/3d-textures/ragibhel-front.jpg';
      backTexUrl = '/products/3d-textures/ragibhel-back.jpg';
      sideColor = 0xd96822;
      isPouch = true;
    }

    const packGroup = new THREE.Group();
    scene.add(packGroup);

    textureLoader.load(frontTexUrl, (frontTex) => {
      frontTex.colorSpace = THREE.SRGBColorSpace;
      frontTex.generateMipmaps = true;

      textureLoader.load(backTexUrl, (backTex) => {
        backTex.colorSpace = THREE.SRGBColorSpace;
        backTex.generateMipmaps = true;
        // Flip horizontally on BoxGeometry -Z face so reverse text reads left-to-right
        backTex.wrapS = THREE.RepeatWrapping;
        backTex.repeat.x = -1;

        let packMesh: THREE.Mesh;

        if (isPouch) {
          // Ragi Bhel Stand-up Pouch with gusset and pinched zipper seal
          const pouchGeo = new THREE.BoxGeometry(1.6, 2.4, 0.42, 24, 24, 8);
          const pos = pouchGeo.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            const y = pos.getY(i);
            const z = pos.getZ(i);
            if (y > 0.85) {
              // Pinch top zipper seal
              pos.setZ(i, z * 0.15);
            } else if (y < -0.85) {
              // Flared stand-up bottom
              pos.setZ(i, z * 1.3);
            }
          }
          pouchGeo.computeVertexNormals();

          const frontMat = new THREE.MeshStandardMaterial({
            map: frontTex,
            roughness: 0.3,
            metalness: 0.1,
          });
          const backMat = new THREE.MeshStandardMaterial({
            map: backTex,
            roughness: 0.3,
            metalness: 0.1,
          });
          const sideMat = new THREE.MeshStandardMaterial({
            color: sideColor,
            roughness: 0.35,
          });

          packMesh = new THREE.Mesh(pouchGeo, [sideMat, sideMat, sideMat, sideMat, frontMat, backMat]);
        } else {
          // Nutri Bar Pillow Pack with crimped foil ends
          const barGeo = new THREE.BoxGeometry(1.18, 2.45, 0.32, 24, 24, 8);
          const pos = barGeo.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            const y = pos.getY(i);
            const z = pos.getZ(i);
            if (Math.abs(y) > 1.05) {
              // Pinch top and bottom crimped foil ends
              pos.setZ(i, z * 0.12);
            }
          }
          barGeo.computeVertexNormals();

          const frontMat = new THREE.MeshStandardMaterial({
            map: frontTex,
            roughness: 0.24,
            metalness: 0.2, // metallic foil sheen
          });
          const backMat = new THREE.MeshStandardMaterial({
            map: backTex,
            roughness: 0.24,
            metalness: 0.2,
          });
          const crimpMat = new THREE.MeshStandardMaterial({
            color: sideColor,
            roughness: 0.3,
            metalness: 0.35,
          });

          packMesh = new THREE.Mesh(barGeo, [crimpMat, crimpMat, crimpMat, crimpMat, frontMat, backMat]);
        }

        packMesh.castShadow = true;
        packMesh.receiveShadow = true;
        packGroup.add(packMesh);
        setHasLoaded(true);
      });
    });

    // 6. Floating 3D Ingredient Particles in 3D Space
    const particleCount = 22;
    const particlesGroup = new THREE.Group();
    scene.add(particlesGroup);

    const particleGeos = [
      new THREE.SphereGeometry(0.045, 8, 8),
      new THREE.ConeGeometry(0.05, 0.12, 6),
      new THREE.DodecahedronGeometry(0.055),
    ];

    const particleMats = [
      new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.25, metalness: 0.8 }), // Champagne gold
      new THREE.MeshStandardMaterial({ color: 0x8b4513, roughness: 0.5 }), // Almond
      new THREE.MeshStandardMaterial({ color: 0x3d1f14, roughness: 0.7 }), // Cocoa / Ragi
    ];

    const particleItems: { mesh: THREE.Mesh; speed: number; radius: number; angle: number; yOffset: number }[] = [];

    for (let i = 0; i < particleCount; i++) {
      const geo = particleGeos[i % particleGeos.length];
      const mat = particleMats[i % particleMats.length];
      const pMesh = new THREE.Mesh(geo, mat);

      const radius = 1.35 + Math.random() * 0.65;
      const angle = (i / particleCount) * Math.PI * 2 + Math.random();
      const yOffset = (Math.random() - 0.5) * 2.4;

      pMesh.position.set(Math.cos(angle) * radius, yOffset, Math.sin(angle) * radius);
      particlesGroup.add(pMesh);

      particleItems.push({
        mesh: pMesh,
        speed: 0.007 + Math.random() * 0.012,
        radius,
        angle,
        yOffset,
      });
    }

    // 7. Interactive Drag Orbit & Pointer Parallax
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let targetRotationY = 0;
    let targetRotationX = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
      setIsRotating(false);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) {
        const rect = container.getBoundingClientRect();
        const normX = (e.clientX - rect.left) / rect.width - 0.5;
        const normY = (e.clientY - rect.top) / rect.height - 0.5;
        targetRotationY = normX * 0.8;
        targetRotationX = normY * 0.45;
        return;
      }

      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;

      packGroup.rotation.y += deltaX * 0.012;
      packGroup.rotation.x += deltaY * 0.012;
      packGroup.rotation.x = Math.max(-0.6, Math.min(0.6, packGroup.rotation.x));
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // 8. Animation Loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Gentle floating hovering
      packGroup.position.y = Math.sin(elapsedTime * 1.6) * 0.09;

      if (isRotating && !isDragging) {
        packGroup.rotation.y += 0.009;
      } else if (!isDragging) {
        packGroup.rotation.y += (targetRotationY - packGroup.rotation.y) * 0.06;
        packGroup.rotation.x += (targetRotationX - packGroup.rotation.x) * 0.06;
      }

      // Orbit particles around product
      particleItems.forEach((item) => {
        item.angle += item.speed;
        item.mesh.position.x = Math.cos(item.angle) * item.radius;
        item.mesh.position.z = Math.sin(item.angle) * item.radius;
        item.mesh.position.y = item.yOffset + Math.sin(elapsedTime * 2 + item.angle) * 0.12;
        item.mesh.rotation.x += 0.02;
        item.mesh.rotation.y += 0.03;
      });

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [product, isRotating]);

  return (
    <div
      className={`relative w-full aspect-square max-w-md mx-auto select-none rounded-3xl overflow-hidden ${
        theme === 'dark'
          ? 'bg-aubergine-900/40 backdrop-blur-md border border-champagne-500/20 shadow-2xl'
          : 'bg-transparent'
      } ${className}`}
    >
      {/* 3D Canvas */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
      />

      {/* Top Floating Controls */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-aubergine-950/90 backdrop-blur-md text-ivory-50 border border-champagne-500/40 shadow-lg">
          <Rotate3D className="w-3.5 h-3.5 text-champagne-400 animate-spin" />
          Interactive 3D Pack
        </span>

        <button
          type="button"
          onClick={() => setIsRotating((r) => !r)}
          aria-label={isRotating ? 'Pause rotation' : 'Resume auto rotation'}
          className="pointer-events-auto p-2 rounded-full bg-aubergine-950/80 backdrop-blur-md text-champagne-400 hover:bg-champagne-500 hover:text-aubergine-950 transition-all shadow-md border border-champagne-500/30"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRotating ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Bottom Drag Instruction */}
      <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none z-10">
        <span className="inline-block px-3.5 py-1 rounded-full bg-aubergine-950/80 backdrop-blur-md text-[11px] font-medium text-ivory-200 border border-white/10 shadow-sm">
          Drag to rotate 360° • Tilt with cursor
        </span>
      </div>
    </div>
  );
};
