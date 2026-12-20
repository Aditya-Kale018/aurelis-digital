import { useEffect, useRef, useState } from 'react';
import {
  AmbientLight,
  BoxGeometry,
  Color,
  DataTexture,
  DirectionalLight,
  EdgesGeometry,
  ExtrudeGeometry,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  MeshToonMaterial,
  NearestFilter,
  PerspectiveCamera,
  PlaneGeometry,
  RGBAFormat,
  Scene,
  Shape,
  TorusGeometry,
  WebGLRenderer,
} from 'three';
import { LogoMarkSvg } from './LogoMarkSvg';

export type ThreeSceneMode = 'hero' | 'pose' | 'cta' | 'footer' | 'intro';

/**
 * Creates a hard-edged 3-step cel-shading DataTexture (no smooth gradient).
 */
function createHardToonMap(): DataTexture {
  // 3 discrete solid tone steps: shadow, midtone, highlight
  const data = new Uint8Array([
    165, 165, 165, 255,
    215, 215, 215, 255,
    255, 255, 255, 255,
  ]);
  const tex = new DataTexture(data, 3, 1, RGBAFormat);
  tex.minFilter = NearestFilter;
  tex.magFilter = NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

function shapeFromSvgPoints(points: Array<[number, number]>): Shape {
  const shape = new Shape();
  points.forEach(([x, y], index) => {
    const tx = (x - 50) / 18;
    const ty = (50 - y) / 18;
    if (index === 0) shape.moveTo(tx, ty);
    else shape.lineTo(tx, ty);
  });
  shape.closePath();
  return shape;
}

const LEFT_BAR_POINTS: Array<[number, number]> = [
  [24.9, 63.5],
  [46.1, 63.5],
  [23.2, 100.0],
  [0.5, 100.0],
];

const CENTER_PEAK_POINTS: Array<[number, number]> = [
  [50.2, 24.6],
  [100.0, 100.0],
  [72.9, 100.0],
  [49.5, 60.0],
  [30.2, 54.6],
];

const RIGHT_PILLAR_POINTS: Array<[number, number]> = [
  [81.7, 14.0],
  [96.0, 0.0],
  [96.0, 84.0],
  [81.7, 60.0],
];

function createOutlinedMesh(
  geometry: ExtrudeGeometry | BoxGeometry | TorusGeometry,
  material: MeshToonMaterial,
  outlineMat: LineBasicMaterial,
): Group {
  const wrapper = new Group();
  const mesh = new Mesh(geometry, material);
  wrapper.add(mesh);

  const edges = new EdgesGeometry(geometry, 26);
  const lines = new LineSegments(edges, outlineMat);
  wrapper.add(lines);

  return wrapper;
}

function isWebGLSupported(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

export function ThreeLogoScene({
  mode = 'hero',
  className = '',
  dark = false,
  onPurple = false,
  onIntroComplete,
}: {
  mode?: ThreeSceneMode;
  className?: string;
  dark?: boolean;
  onPurple?: boolean;
  onIntroComplete?: () => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !isWebGLSupported()) {
      setFallback(true);
      if (mode === 'intro') onIntroComplete?.();
      return;
    }

    const host = hostRef.current;
    if (!host) return;

    const isMobile = window.innerWidth < 768;
    const width = Math.max(host.clientWidth, 32);
    const height = Math.max(host.clientHeight, 32);

    const scene = new Scene();
    const camera = new PerspectiveCamera(36, width / height, 0.1, 60);
    camera.position.set(0, 0.0, mode === 'footer' ? 12.6 : mode === 'pose' ? 10.6 : isMobile ? 12.2 : 11.2);

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      if (mode === 'intro') onIntroComplete?.();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    // Crisp directional + ambient lighting for hard-edged toon bands
    const ambient = new AmbientLight(0xffffff, 0.85);
    scene.add(ambient);
    const keyLight = new DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(4, 6, 7);
    scene.add(keyLight);

    const toonMap = createHardToonMap();
    const purpleMat = new MeshToonMaterial({
      color: new Color(onPurple ? '#FAF9F6' : '#623DF2'),
      gradientMap: toonMap,
    });
    const darkMat = new MeshToonMaterial({
      color: new Color(onPurple ? '#0B0B1A' : dark ? '#FAF9F6' : '#0B0B1A'),
      gradientMap: toonMap,
    });
    const outlineMat = new LineBasicMaterial({
      color: new Color(onPurple ? '#0B0B1A' : dark ? '#C4B5FD' : '#0B0B1A'),
    });

    const bevelSegments = isMobile || mode === 'footer' ? 1 : 2;
    const extrudeOpts = {
      depth: mode === 'footer' ? 0.42 : 0.48,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments,
      curveSegments: 2,
    };

    const leftGeom = new ExtrudeGeometry(shapeFromSvgPoints(LEFT_BAR_POINTS), extrudeOpts);
    const centerGeom = new ExtrudeGeometry(shapeFromSvgPoints(CENTER_PEAK_POINTS), extrudeOpts);
    const rightGeom = new ExtrudeGeometry(shapeFromSvgPoints(RIGHT_PILLAR_POINTS), extrudeOpts);

    // Center z extrusion
    [leftGeom, centerGeom, rightGeom].forEach((g) => g.translate(0, 0, -extrudeOpts.depth / 2));

    const leftPiece = createOutlinedMesh(leftGeom, purpleMat, outlineMat);
    const centerPiece = createOutlinedMesh(centerGeom, darkMat, outlineMat);
    const rightPiece = createOutlinedMesh(rightGeom, purpleMat, outlineMat);

    const logoGroup = new Group();
    logoGroup.add(leftPiece, centerPiece, rightPiece);
    scene.add(logoGroup);

    // Hard flat offset shadow plane beneath the logo (no blur)
    let shadowMesh: Mesh | null = null;
    if (mode === 'hero' || mode === 'pose') {
      const shadowGeom = new PlaneGeometry(3.2, 0.42);
      const shadowMat = new MeshBasicMaterial({
        color: new Color(dark ? '#020612' : '#040C24'),
        transparent: true,
        opacity: dark ? 0.45 : 0.14,
      });
      shadowMesh = new Mesh(shadowGeom, shadowMat);
      shadowMesh.position.set(0.18, -3.05, -0.6);
      scene.add(shadowMesh);
    }

    // Floating flat-colored 3D shapes (cubes, ring, slanted bar) for Hero & CTA
    const floaters: Array<{
      group: Group;
      basePos: [number, number, number];
      speed: number;
      phase: number;
    }> = [];

    if (mode === 'hero' || mode === 'cta') {
      const shapeSpecs: Array<{
        geom: BoxGeometry | TorusGeometry | ExtrudeGeometry;
        mat: MeshToonMaterial;
        pos: [number, number, number];
        scale: number;
        phase: number;
      }> = isMobile
        ? [
            {
              geom: new BoxGeometry(0.42, 0.42, 0.42),
              mat: purpleMat,
              pos: [-2.4, 1.45, -1.2],
              scale: 0.9,
              phase: 0.4,
            },
            {
              geom: new TorusGeometry(0.32, 0.1, 8, 16),
              mat: purpleMat,
              pos: [3.1, -1.35, -1.1],
              scale: 0.9,
              phase: 2.1,
            },
          ]
        : [
            {
              geom: new BoxGeometry(0.44, 0.44, 0.44),
              mat: purpleMat,
              pos: [-2.85, 1.5, -1.2],
              scale: 1,
              phase: 0.3,
            },
            {
              geom: new TorusGeometry(0.34, 0.11, 8, 18),
              mat: purpleMat,
              pos: [3.55, 1.55, -1.4],
              scale: 1,
              phase: 1.5,
            },
            {
              geom: new ExtrudeGeometry(shapeFromSvgPoints(LEFT_BAR_POINTS), {
                depth: 0.22,
                bevelEnabled: false,
              }),
              mat: purpleMat,
              pos: [3.35, -1.5, -1.1],
              scale: 0.36,
              phase: 2.7,
            },
            {
              geom: new BoxGeometry(0.34, 0.34, 0.34),
              mat: darkMat,
              pos: [-2.65, -1.4, -1.3],
              scale: 1,
              phase: 3.9,
            },
          ];

      shapeSpecs.forEach((spec, idx) => {
        const g = createOutlinedMesh(spec.geom, spec.mat, outlineMat);
        g.position.set(...spec.pos);
        g.scale.setScalar(spec.scale);
        scene.add(g);
        floaters.push({
          group: g,
          basePos: spec.pos,
          speed: 0.55 + idx * 0.12,
          phase: spec.phase,
        });
      });
    }

    // Intro assembly starting offsets
    const introDurationMs = 1350;
    const introStart = performance.now();
    if (mode === 'intro') {
      leftPiece.position.set(-2.4, -1.6, 1.4);
      centerPiece.position.set(0, 2.3, -1.2);
      rightPiece.position.set(2.4, -1.2, 1.2);
    }

    // Interactive state
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let footerHovered = false;
    let footerSpinBoost = 0;
    let isVisible = true;
    let tabVisible = document.visibilityState === 'visible';
    let rafId = 0;
    let introDoneSent = false;

    const onPointerMove = (e: PointerEvent) => {
      if (mode === 'intro') return;
      const rect = host.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      targetMouseX = Math.max(-1, Math.min(1, nx));
      targetMouseY = Math.max(-1, Math.min(1, ny));
    };

    const onDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (typeof e.gamma === 'number' && typeof e.beta === 'number') {
        targetMouseX = Math.max(-1, Math.min(1, e.gamma / 35));
        targetMouseY = Math.max(-1, Math.min(1, (e.beta - 35) / 35));
      }
    };

    const onFooterEnter = () => {
      footerHovered = true;
    };
    const onFooterLeave = () => {
      footerHovered = false;
    };
    const onFooterClick = () => {
      footerSpinBoost = 0.28;
    };

    if (mode === 'hero' || mode === 'cta' || mode === 'pose') {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      if (isMobile) {
        window.addEventListener('deviceorientation', onDeviceOrientation, { passive: true });
      }
    }
    if (mode === 'footer') {
      host.addEventListener('mouseenter', onFooterEnter);
      host.addEventListener('mouseleave', onFooterLeave);
      host.addEventListener('click', onFooterClick);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    observer.observe(host);

    const onVisibility = () => {
      tabVisible = document.visibilityState === 'visible';
    };
    document.addEventListener('visibilitychange', onVisibility);

    const onResize = () => {
      if (!host) return;
      const w = Math.max(host.clientWidth, 32);
      const h = Math.max(host.clientHeight, 32);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || !tabVisible) return;

      const t = now * 0.001;
      const scrollRatio = Math.min(
        1,
        Math.max(0, window.scrollY / Math.max(window.innerHeight * 2.4, 800)),
      );

      currentMouseX += (targetMouseX - currentMouseX) * 0.08;
      currentMouseY += (targetMouseY - currentMouseY) * 0.08;

      if (mode === 'intro') {
        const elapsed = now - introStart;
        const p = Math.min(1, elapsed / introDurationMs);
        // Cubic ease-out
        const e = 1 - Math.pow(1 - p, 3);
        leftPiece.position.set(-2.4 * (1 - e), -1.6 * (1 - e), 1.4 * (1 - e));
        centerPiece.position.set(0, 2.3 * (1 - e), -1.2 * (1 - e));
        rightPiece.position.set(2.4 * (1 - e), -1.2 * (1 - e), 1.2 * (1 - e));
        logoGroup.rotation.y = (1 - e) * 0.9;
        logoGroup.rotation.x = (1 - e) * 0.3;
        if (p >= 1 && !introDoneSent) {
          introDoneSent = true;
          onIntroComplete?.();
        }
      } else if (mode === 'footer') {
        footerSpinBoost *= 0.94;
        const baseSpeed = footerHovered ? 0.08 : 0.012;
        logoGroup.rotation.y += baseSpeed + footerSpinBoost;
        logoGroup.rotation.x = Math.sin(t * 1.1) * 0.14;
      } else if (mode === 'pose') {
        // Scroll-driven pose transitions for Process & Contact sections
        const rect = host.getBoundingClientRect();
        const sectionProgress = Math.max(
          -1,
          Math.min(1, (window.innerHeight * 0.5 - rect.top) / window.innerHeight),
        );
        logoGroup.rotation.y = sectionProgress * 0.75 + currentMouseX * 0.35 + Math.sin(t * 0.8) * 0.12;
        logoGroup.rotation.x = currentMouseY * 0.25 + Math.cos(t * 0.7) * 0.08;
        const s = 0.95 + Math.sin(t * 0.9) * 0.04;
        logoGroup.scale.setScalar(s);
      } else {
        // Hero & CTA modes: mouse tilt + gentle auto rotation + scroll-driven turn/scale
        const autoYaw = Math.sin(t * 0.55) * 0.22;
        const scrollTurn = mode === 'hero' ? scrollRatio * 0.95 : scrollRatio * 0.55;
        logoGroup.rotation.y = autoYaw + currentMouseX * 0.42 + scrollTurn;
        logoGroup.rotation.x = currentMouseY * 0.28 + Math.cos(t * 0.6) * 0.08;
        logoGroup.position.y = Math.sin(t * 1.1) * 0.09 - (mode === 'hero' ? scrollRatio * 0.35 : 0);
        const heroScale = mode === 'hero' ? Math.max(0.82, 1.08 - scrollRatio * 0.22) : 0.85;
        logoGroup.scale.setScalar(heroScale);

        if (shadowMesh) {
          shadowMesh.position.x = 0.18 + logoGroup.rotation.y * 0.15;
          shadowMesh.scale.x = 0.95 + Math.sin(t * 1.1) * 0.04;
        }
      }

      // Drift floating 3D geometric accents with scroll parallax
      floaters.forEach((item) => {
        item.group.rotation.x += 0.008 * item.speed;
        item.group.rotation.y += 0.01 * item.speed;
        item.group.position.y =
          item.basePos[1] +
          Math.sin(t * item.speed + item.phase) * 0.18 +
          scrollRatio * (item.basePos[1] > 0 ? 0.5 : -0.4);
      });

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('deviceorientation', onDeviceOrientation);
      host.removeEventListener('mouseenter', onFooterEnter);
      host.removeEventListener('mouseleave', onFooterLeave);
      host.removeEventListener('click', onFooterClick);

      [leftGeom, centerGeom, rightGeom].forEach((g) => g.dispose());
      floaters.forEach((f) => {
        f.group.traverse((child) => {
          if (child instanceof Mesh || child instanceof LineSegments) {
            child.geometry.dispose();
          }
        });
      });
      toonMap.dispose();
      purpleMat.dispose();
      darkMat.dispose();
      outlineMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [mode, dark, onPurple, onIntroComplete]);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center justify-center ${className}`}
      >
        <LogoMarkSvg
          dark={dark}
          onPurple={onPurple}
          className={mode === 'footer' ? 'h-12 w-12' : 'h-40 w-40 sm:h-52 sm:w-52'}
        />
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`relative select-none ${className}`}
    />
  );
}
