import { useEffect, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface HeroScene3DProps {
  mouseRef: MutableRefObject<{ x: number; y: number }>;
}

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement("canvas");
    const gl = probeCanvas.getContext("webgl2") || probeCanvas.getContext("webgl");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function WebGLFallbackVisual() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
      <svg
        viewBox="0 0 220 220"
        className="h-52 w-52 text-[#39FF14]"
        fill="none"
        aria-label="Geometric wireframe emblem"
      >
        <polygon
          points="110,18 190,64 190,156 110,202 30,156 30,64"
          stroke="#39FF14"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
        <polygon
          points="110,42 168,76 168,144 110,178 52,144 52,76"
          stroke="#556B2F"
          strokeWidth="1.5"
        />
        <line x1="110" y1="18" x2="110" y2="202" stroke="#39FF14" strokeOpacity="0.25" />
        <line x1="30" y1="64" x2="190" y2="156" stroke="#39FF14" strokeOpacity="0.25" />
        <line x1="190" y1="64" x2="30" y2="156" stroke="#39FF14" strokeOpacity="0.25" />
        <circle cx="110" cy="110" r="14" fill="#39FF14" fillOpacity="0.2" stroke="#39FF14" />
      </svg>
      <p className="mt-2 font-mono text-xs text-[#B3B3B3]">3D Geometric Mesh Standby</p>
    </div>
  );
}

export default function HeroScene3D({ mouseRef }: HeroScene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (!hasWebGLSupport()) {
      setFallbackActive(true);
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFallbackActive(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));

    const width = Math.max(container.clientWidth, 240);
    const height = Math.max(container.clientHeight, 240);
    renderer.setSize(width, height);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    // Studio reflection environment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // Lighting rig
    const hemiLight = new THREE.HemisphereLight(0x39ff14, 0x050505, 0.8);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x39ff14, 1.8);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    // Composite 3D Hero Group (multi-part cyber assembly)
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Part 1: Outer wireframe icosahedron
    const outerIcoGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const outerIcoMat = new THREE.MeshBasicMaterial({
      color: 0x39ff14,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const outerIco = new THREE.Mesh(outerIcoGeo, outerIcoMat);
    rootGroup.add(outerIco);

    // Part 2: Mid dark-olive octahedral cage
    const midOctaGeo = new THREE.OctahedronGeometry(1.22, 0);
    const midOctaMat = new THREE.MeshBasicMaterial({
      color: 0x556b2f,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
    });
    const midOcta = new THREE.Mesh(midOctaGeo, midOctaMat);
    rootGroup.add(midOcta);

    // Part 3: Glowing central PBR core
    const coreGeo = new THREE.IcosahedronGeometry(0.56, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x1c1c1c,
      emissive: 0x39ff14,
      emissiveIntensity: 0.75,
      metalness: 0.85,
      roughness: 0.2,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // Part 4 & 5: Twin orbital rings
    const ringGeo1 = new THREE.TorusGeometry(2.25, 0.015, 10, 80);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x39ff14,
      transparent: true,
      opacity: 0.35,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI / 3, 0.25, 0);
    rootGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.5, 0.012, 10, 80);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x556b2f,
      transparent: true,
      opacity: 0.45,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI / 4, -0.4, 0.2);
    rootGroup.add(ring2);

    // Part 6: Orbiting 3D particle network
    const particleCount = 190;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.15 + Math.random() * 1.45;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: 0x39ff14,
      size: 0.055,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
    });
    const particlePoints = new THREE.Points(particlesGeo, particlesMat);
    rootGroup.add(particlePoints);

    // Connecting network lines between nearby vertices of the particle shell
    const lineCoords: number[] = [];
    for (let i = 0; i < 65; i++) {
      const ax = positions[i * 3];
      const ay = positions[i * 3 + 1];
      const az = positions[i * 3 + 2];
      for (let j = i + 1; j < 65; j++) {
        const bx = positions[j * 3];
        const by = positions[j * 3 + 1];
        const bz = positions[j * 3 + 2];
        const dSq = (ax - bx) ** 2 + (ay - by) ** 2 + (az - bz) ** 2;
        if (dSq < 1.95) {
          lineCoords.push(ax, ay, az, bx, by, bz);
        }
      }
    }
    const latticeGeo = new THREE.BufferGeometry();
    latticeGeo.setAttribute("position", new THREE.Float32BufferAttribute(lineCoords, 3));
    const latticeMat = new THREE.LineBasicMaterial({
      color: 0x39ff14,
      transparent: true,
      opacity: 0.16,
    });
    const latticeLines = new THREE.LineSegments(latticeGeo, latticeMat);
    rootGroup.add(latticeLines);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      setFallbackActive(true);
    };

    const handleContextRestored = () => {
      setFallbackActive(false);
    };

    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", handleContextRestored);

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === "function") {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const tick = () => {
      if (disposed) return;

      if (!document.hidden) {
        const delta = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.getElapsedTime();

        if (!prefersReducedMotion) {
          const targetRotX = mouseRef.current.y * 0.4;
          const targetRotY = mouseRef.current.x * 0.55;
          rootGroup.rotation.x = THREE.MathUtils.damp(rootGroup.rotation.x, targetRotX, 4.5, delta);
          rootGroup.rotation.y = THREE.MathUtils.damp(rootGroup.rotation.y, targetRotY, 4.5, delta);
          rootGroup.position.y = Math.sin(elapsed * 1.15) * 0.14;

          camera.position.x = THREE.MathUtils.damp(
            camera.position.x,
            mouseRef.current.x * 0.35,
            3.5,
            delta
          );
          camera.position.y = THREE.MathUtils.damp(
            camera.position.y,
            -mouseRef.current.y * 0.25,
            3.5,
            delta
          );
          camera.lookAt(0, 0, 0);

          outerIco.rotation.y += delta * 0.24;
          outerIco.rotation.z += delta * 0.11;
          midOcta.rotation.y -= delta * 0.32;
          midOcta.rotation.x += delta * 0.16;
          coreMesh.rotation.y += delta * 0.5;
          ring1.rotation.z += delta * 0.18;
          ring2.rotation.z -= delta * 0.14;
          particlePoints.rotation.y -= delta * 0.09;
          latticeLines.rotation.y -= delta * 0.09;
        }

        renderer.render(scene, camera);
      }

      if (!prefersReducedMotion) {
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      }
    };

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || disposed) return;
      const w = Math.max(entry.contentRect.width, 200);
      const h = Math.max(entry.contentRect.height, 200);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);

    // Initial render
    renderer.render(scene, camera);
    if (!prefersReducedMotion) {
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", handleContextRestored);

      outerIcoGeo.dispose();
      outerIcoMat.dispose();
      midOctaGeo.dispose();
      midOctaMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      latticeGeo.dispose();
      latticeMat.dispose();
      envTexture.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mouseRef]);

  if (fallbackActive) {
    return <WebGLFallbackVisual />;
  }

  return <div ref={mountRef} className="h-full w-full" aria-label="Interactive 3D wireframe mesh" />;
}
