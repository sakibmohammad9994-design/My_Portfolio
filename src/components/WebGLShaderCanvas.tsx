import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;

  // Classic 3D Simplex-inspired organic wave displacement
  float organicNoise(vec3 p) {
    float n = sin(p.x * 2.1 + uTime * 0.55) * cos(p.y * 2.3 - uTime * 0.42) * sin(p.z * 2.0 + uTime * 0.38);
    n += 0.45 * sin(p.x * 4.4 - uTime * 0.72 + p.z * 3.1);
    n += 0.22 * cos(p.y * 5.8 + uTime * 0.9 - p.x * 2.5);
    return n;
  }

  void main() {
    vec3 pos = position;
    float noiseVal = organicNoise(pos * 1.15 + vec3(uMouse.x * 0.4, uMouse.y * 0.4, uScroll * 1.4));
    float disp = noiseVal * 0.24;
    pos += normal * disp;

    vDisplacement = disp;
    vNormal = normalize(normalMatrix * normal);
    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPos.xyz;

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uOpacity;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(viewDir, normalize(vNormal)), 0.0), 3.3);

    // Base obsidian metallic tone
    vec3 obsidianBase = vec3(0.025, 0.025, 0.030);
    // Warm champagne gold rim reflection
    vec3 champagneGold = vec3(0.85, 0.72, 0.50);
    // Deep subtle glacial teal subsurface glint
    vec3 glacialMint = vec3(0.42, 0.89, 0.83);

    // Directional studio key light moving gently with cursor
    vec3 lightDir = normalize(vec3(1.5 + uMouse.x * 2.2, 1.8 - uMouse.y * 2.2, 2.5));
    float spec = pow(max(dot(reflect(-lightDir, normalize(vNormal)), viewDir), 0.0), 32.0);
    float diff = max(dot(normalize(vNormal), lightDir), 0.0) * 0.14;

    // Iridescent shimmer along peaks
    float peakMask = smoothstep(-0.15, 0.28, vDisplacement);
    vec3 rimMix = mix(champagneGold, glacialMint, 0.22 + 0.18 * sin(uTime * 0.5 + vWorldPos.y * 2.0));

    vec3 color = obsidianBase;
    color += champagneGold * diff * 0.4;
    color += rimMix * fresnel * 0.88;
    color += vec3(0.98, 0.92, 0.82) * spec * (0.4 + peakMask * 0.4);

    // Subtle elevation gold contour lines
    float contour = smoothstep(0.92, 0.98, abs(sin((vDisplacement * 26.0) + uTime * 0.35)));
    color += champagneGold * contour * 0.13;

    gl_FragColor = vec4(color, uOpacity);
  }
`;

const WebGLShaderCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    // 1. Primary Sculptural Liquid Obsidian & Gold Shader Artifact
    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uOpacity: { value: 0.88 },
    };

    const geo = new THREE.IcosahedronGeometry(1.72, 64);
    const mat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
    });
    const sculpture = new THREE.Mesh(geo, mat);
    sculptureGroup.add(sculpture);

    // 2. Delicate Architectural Orbital Wire Rings around the Sculpture
    const ringGeo1 = new THREE.TorusGeometry(2.45, 0.0045, 16, 160);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xd8b982,
      transparent: true,
      opacity: 0.24,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.12;
    sculptureGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.95, 0.0035, 16, 160);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x6de4d4,
      transparent: true,
      opacity: 0.14,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.22;
    sculptureGroup.add(ring2);

    // 3. Spatial 3D Ambient Starfield Dust
    const particleCount = 420;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const goldColor = new THREE.Color('#d8b982');
    const ivoryColor = new THREE.Color('#f4f0e8');
    const mintColor = new THREE.Color('#6de4d4');

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1.5;

      const pick = Math.random();
      const c = pick < 0.5 ? ivoryColor : pick < 0.85 ? goldColor : mintColor;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.028,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Pointer & Scroll Interpolation State
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    let targetScroll = 0;
    let currentScroll = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onScroll = () => {
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = window.scrollY / docHeight;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    // Initial position offset (slightly right-center on desktop so hero text reads cleanly)
    const getBaseX = () => (window.innerWidth >= 1024 ? 0.35 : 0);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.045;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.045;
      currentScroll += (targetScroll - currentScroll) * 0.06;

      if (!prefersReducedMotion) {
        uniforms.uTime.value = elapsed;
      }
      uniforms.uMouse.value.set(currentMouse.x, currentMouse.y);
      uniforms.uScroll.value = currentScroll;

      // Smoothly attenuate monolith opacity in mid-page reading sections so editorial typography stays razor-sharp
      const heroPresence = Math.max(0, 1 - currentScroll * 6.5);
      const footerPresence = Math.max(0, (currentScroll - 0.82) / 0.18);
      const targetOpacity = 0.16 + heroPresence * 0.72 + footerPresence * 0.24;
      uniforms.uOpacity.value = Math.min(0.88, targetOpacity);
      ringMat1.opacity = 0.06 + heroPresence * 0.18 + footerPresence * 0.08;
      ringMat2.opacity = 0.04 + heroPresence * 0.11 + footerPresence * 0.05;

      // Sculptural drift across the scroll journey
      const baseX = getBaseX();
      sculptureGroup.position.x = baseX + Math.sin(currentScroll * Math.PI * 2) * 1.15 - currentMouse.x * 0.22;
      sculptureGroup.position.y = -currentScroll * 0.55 + currentMouse.y * 0.18;
      sculptureGroup.position.z = -currentScroll * 2.4;

      const scaleTarget = 0.94 - currentScroll * 0.2;
      sculptureGroup.scale.setScalar(Math.max(0.65, scaleTarget));

      if (!prefersReducedMotion) {
        sculpture.rotation.y = elapsed * 0.14 + currentMouse.x * 0.35;
        sculpture.rotation.x = elapsed * 0.08 + currentMouse.y * 0.25;
        ring1.rotation.z = elapsed * 0.11;
        ring2.rotation.y = -elapsed * 0.09;
        stars.rotation.y = elapsed * 0.018 + currentMouse.x * 0.06;
        stars.rotation.x = currentScroll * 0.35 + currentMouse.y * 0.04;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      geo.dispose();
      mat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-80"
    />
  );
};

export default WebGLShaderCanvas;
