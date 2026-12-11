import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { CSSFallbackBackground } from "@/components/CSSFallbackBackground";

export function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isLowMemory =
      typeof navigator !== "undefined" &&
      "deviceMemory" in navigator &&
      typeof (navigator as { deviceMemory?: number }).deviceMemory === "number" &&
      ((navigator as { deviceMemory?: number }).deviceMemory ?? 4) <= 2;

    if (prefersReducedMotion || isLowMemory) {
      setUseFallback(true);
      return;
    }

    let isWebGLAvailable = false;
    try {
      const canvas = document.createElement("canvas");
      isWebGLAvailable = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
      );
    } catch {
      isWebGLAvailable = false;
    }

    if (!isWebGLAvailable) {
      setUseFallback(true);
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050508);
    scene.fog = new THREE.FogExp2(0x050508, 0.008);

    const camera = new THREE.PerspectiveCamera(
      70,
      window.innerWidth / window.innerHeight,
      0.1,
      400,
    );
    camera.position.z = 40;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: "low-power",
      });
    } catch {
      setUseFallback(true);
      return;
    }

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    containerRef.current.appendChild(renderer.domElement);

    const isMobile = window.innerWidth < 768;
    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];

    scene.add(new THREE.AmbientLight(0x111122, 2));
    const cyanLight = new THREE.PointLight(0x00d4ff, 7, 80);
    cyanLight.position.set(15, 15, 20);
    scene.add(cyanLight);

    const goldLight = new THREE.PointLight(0xd4a017, 5, 80);
    goldLight.position.set(-15, -10, 20);
    scene.add(goldLight);

    const particleCount = isMobile ? 450 : 1100;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const cyan = new THREE.Color(0x00d4ff);
    const gold = new THREE.Color(0xd4a017);
    const white = new THREE.Color(0xffffff);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 180;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 180;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 130 - 20;
      const colorChoice = Math.random();
      const color = colorChoice < 0.5 ? cyan : colorChoice < 0.78 ? gold : white;
      particleColors[i * 3] = color.r;
      particleColors[i * 3 + 1] = color.g;
      particleColors[i * 3 + 2] = color.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.6,
      vertexColors: true,
      transparent: true,
      opacity: 0.68,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    geometriesToDispose.push(particleGeo);
    materialsToDispose.push(particleMat);
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const orbCount = isMobile ? 12 : 24;
    const orbGeo = new THREE.IcosahedronGeometry(1, 1);
    const orbMat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    geometriesToDispose.push(orbGeo);
    materialsToDispose.push(orbMat);

    const orbs: THREE.Mesh[] = [];
    for (let i = 0; i < orbCount; i++) {
      const orb = new THREE.Mesh(orbGeo, orbMat);
      orb.position.set(
        (Math.random() - 0.5) * 110,
        (Math.random() - 0.5) * 110,
        (Math.random() - 0.5) * 70 - 20,
      );
      orb.scale.setScalar(Math.random() * 2.8 + 0.5);
      scene.add(orb);
      orbs.push(orb);
    }

    const coinCount = isMobile ? 6 : 12;
    const coinGeo = new THREE.CylinderGeometry(1.1, 1.1, 0.12, 24);
    const coinMat = new THREE.MeshStandardMaterial({
      color: 0xd4a017,
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0xd4a017,
      emissiveIntensity: 0.35,
    });
    geometriesToDispose.push(coinGeo);
    materialsToDispose.push(coinMat);

    const coins: THREE.Mesh[] = [];
    for (let i = 0; i < coinCount; i++) {
      const coin = new THREE.Mesh(coinGeo, coinMat);
      coin.position.set(
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 50 - 15,
      );
      coin.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      coin.scale.setScalar(Math.random() * 0.75 + 0.4);
      scene.add(coin);
      coins.push(coin);
    }

    const gridHelper = new THREE.GridHelper(260, 48, 0x00d4ff, 0x00d4ff);
    gridHelper.position.y = -30;
    const gridMat = gridHelper.material as THREE.Material;
    gridMat.opacity = 0.04;
    gridMat.transparent = true;
    geometriesToDispose.push(gridHelper.geometry);
    materialsToDispose.push(gridMat);
    scene.add(gridHelper);

    let mouseX = 0;
    let mouseY = 0;
    let scrollY = window.scrollY;
    let animFrameId = 0;
    let isPaused = document.hidden;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const clock = new THREE.Clock();
    const animate = () => {
      if (isPaused) return;
      animFrameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      particles.rotation.y = t * 0.01;
      particles.rotation.x = t * 0.004;

      for (let i = 0; i < orbs.length; i++) {
        orbs[i].rotation.x = t * 0.04 + i;
        orbs[i].rotation.y = t * 0.05 + i;
      }

      for (let i = 0; i < coins.length; i++) {
        coins[i].rotation.x += 0.006;
        coins[i].rotation.y += 0.012;
      }

      const targetCamX = mouseX * 3.5;
      const targetCamY = -mouseY * 2.5;
      camera.position.x += (targetCamX - camera.position.x) * 0.04;
      camera.position.y += (targetCamY - camera.position.y) * 0.04;

      const maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1);
      const scrollProgress = Math.min(Math.max(scrollY / maxScroll, 0), 1);
      camera.position.z = 40 - scrollProgress * 20;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    const onVisibilityChange = () => {
      isPaused = document.hidden;
      if (isPaused) {
        cancelAnimationFrame(animFrameId);
      } else {
        clock.getDelta();
        animate();
      }
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (!isPaused) animate();

    return () => {
      cancelAnimationFrame(animFrameId);
      document.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);

      for (const geo of geometriesToDispose) geo.dispose();
      for (const mat of materialsToDispose) mat.dispose();
      renderer.dispose();
      if (containerRef.current && renderer.domElement.parentNode === containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (useFallback) {
    return <CSSFallbackBackground />;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[-1] pointer-events-none"
      style={{ background: "#050508" }}
    />
  );
}
