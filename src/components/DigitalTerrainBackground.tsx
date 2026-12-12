import { Component, useEffect, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

const TERRAIN_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying float vElevation;
  varying vec3 vWorldPos;

  void main() {
    vec3 pos = position;
    float zScroll = pos.y + uTime * 1.65;

    // Rolling digital hills and continuous multi-frequency waves
    float hill1 = sin(pos.x * 0.16 + uTime * 0.25) * cos(zScroll * 0.14) * 2.15;
    float hill2 = sin(pos.x * 0.34 - zScroll * 0.24) * 0.85;
    float ripple = cos((pos.x + zScroll) * 0.45 + uTime * 0.6) * 0.35;

    // Gentle valley corridor near center so hero typography reads cleanly
    float centerMask = smoothstep(2.0, 14.0, abs(pos.x));
    float elevation = (hill1 + hill2 + ripple) * (0.42 + 0.58 * centerMask);

    pos.z += elevation;

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vElevation = elevation;
    vWorldPos = worldPosition.xyz;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const WIREFRAME_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uFogDensity;
  varying float vElevation;
  varying vec3 vWorldPos;

  void main() {
    vec3 baseOlive = vec3(0.063, 0.094, 0.125); // #101820
    vec3 neonGreen = vec3(0.224, 1.0, 0.078);   // #39FF14
    vec3 emerald = vec3(0.0, 1.0, 0.533);       // #00FF88
    vec3 cyanAccent = vec3(0.0, 0.898, 1.0);    // #00E5FF

    float heightNorm = clamp((vElevation + 2.2) / 4.8, 0.0, 1.0);

    // Animated grid illumination sweep traveling along Z
    float sweep = 0.5 + 0.5 * sin(vWorldPos.z * 0.22 + uTime * 1.35);
    float crestPulse = pow(sweep, 4.0) * 0.45;

    vec3 color = mix(baseOlive, neonGreen, smoothstep(0.12, 0.72, heightNorm));
    color = mix(color, emerald, smoothstep(0.62, 0.92, heightNorm));
    color = mix(color, cyanAccent, smoothstep(0.84, 1.0, heightNorm) * 0.55 + crestPulse * 0.35);

    // Subtle distance fog fade into #050505
    float dist = length(vWorldPos.xz);
    float fogFactor = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
    vec3 fogColor = vec3(0.02, 0.02, 0.02);
    vec3 finalColor = mix(color, fogColor, clamp(fogFactor, 0.0, 1.0));

    float alpha = mix(0.26, 0.78, heightNorm) * (1.0 - clamp(fogFactor, 0.0, 0.92));
    alpha += crestPulse * 0.18 * (1.0 - fogFactor);

    gl_FragColor = vec4(finalColor, clamp(alpha, 0.04, 0.88));
  }
`;

const SOLID_FRAGMENT_SHADER = /* glsl */ `
  varying float vElevation;
  varying vec3 vWorldPos;

  void main() {
    vec3 deepBg = vec3(0.02, 0.02, 0.02);      // #050505
    vec3 valleyTint = vec3(0.063, 0.094, 0.125); // #101820
    float heightNorm = clamp((vElevation + 2.2) / 4.8, 0.0, 1.0);
    vec3 col = mix(deepBg, valleyTint, heightNorm * 0.35);
    gl_FragColor = vec4(col, 0.92);
  }
`;

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2") || probe.getContext("webgl");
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

function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return Boolean(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
}

class TerrainErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface TerrainMeshProps {
  isMobile: boolean;
  reducedMotion: boolean;
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: MutableRefObject<number>;
}

function DigitalTerrainScene({
  isMobile,
  reducedMotion,
  pointerRef,
  scrollProgressRef,
}: TerrainMeshProps) {
  const groupRef = useRef<THREE.Group | null>(null);

  const segments = isMobile ? 42 : 76;

  const uniforms = useMemo(
    () => ({
      uTime: { value: 1.2 },
      uFogDensity: { value: 0.027 },
    }),
    []
  );

  const solidUniforms = useMemo(
    () => ({
      uTime: { value: 1.2 },
    }),
    []
  );

  const wireframeMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: TERRAIN_VERTEX_SHADER,
        fragmentShader: WIREFRAME_FRAGMENT_SHADER,
        uniforms,
        wireframe: true,
        transparent: true,
        depthWrite: false,
      }),
    [uniforms]
  );

  const solidMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: TERRAIN_VERTEX_SHADER,
        fragmentShader: SOLID_FRAGMENT_SHADER,
        uniforms: solidUniforms,
        transparent: true,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      }),
    [solidUniforms]
  );

  useEffect(() => {
    return () => {
      wireframeMaterial.dispose();
      solidMaterial.dispose();
    };
  }, [wireframeMaterial, solidMaterial]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (!reducedMotion) {
      uniforms.uTime.value += dt * 0.72;
      solidUniforms.uTime.value = uniforms.uTime.value;
    }

    // Smooth mouse-responsive camera parallax + scroll depth
    const targetCamX = reducedMotion ? 0 : pointerRef.current.x * 1.45;
    const targetCamY = reducedMotion
      ? 4.6
      : 4.6 - pointerRef.current.y * 0.55 - scrollProgressRef.current * 1.1;
    const targetCamZ = reducedMotion ? 16.5 : 16.5 - scrollProgressRef.current * 2.2;

    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetCamX, 3.2, dt);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetCamY, 3.2, dt);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetCamZ, 3.2, dt);
    state.camera.lookAt(0, -1.2, -10);

    if (groupRef.current && !reducedMotion) {
      const targetTiltZ = -pointerRef.current.x * 0.035;
      groupRef.current.rotation.z = THREE.MathUtils.damp(
        groupRef.current.rotation.z,
        targetTiltZ,
        3.5,
        dt
      );
    }
  });

  return (
    <>
      <color attach="background" args={["#050505"]} />
      <fogExp2 attach="fog" args={["#050505", 0.028]} />

      <group ref={groupRef} position={[0, -3.4, -10]} rotation={[-Math.PI / 2.25, 0, 0]}>
        {/* Occlusion depth base */}
        <mesh material={solidMaterial}>
          <planeGeometry args={[76, 76, segments, segments]} />
        </mesh>

        {/* Glowing neon green / emerald wireframe grid */}
        <mesh position={[0, 0, 0.02]} material={wireframeMaterial}>
          <planeGeometry args={[76, 76, segments, segments]} />
        </mesh>
      </group>

      {/* Subtle floating cyber particles */}
      {!reducedMotion && (
        <>
          <Sparkles
            count={isMobile ? 35 : 85}
            scale={[34, 14, 34]}
            position={[0, 2, -8]}
            size={isMobile ? 1.8 : 2.1}
            speed={0.28}
            opacity={0.5}
            color="#39FF14"
          />
          <Sparkles
            count={isMobile ? 18 : 45}
            scale={[30, 12, 30]}
            position={[0, 3, -10]}
            size={1.6}
            speed={0.22}
            opacity={0.4}
            color="#00FF88"
          />
        </>
      )}
    </>
  );
}

function StaticTerrainFallback() {
  return (
    <div className="absolute inset-0 bg-[#050505]">
      <div className="cyber-grid absolute inset-0 opacity-60" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#39FF14]/10 via-[#101820]/30 to-transparent" />
    </div>
  );
}

export default function DigitalTerrainBackground() {
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);
  const glowRef = useRef<HTMLDivElement | null>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [webglReady, setWebglReady] = useState(true);
  const [isSoftwareGl, setIsSoftwareGl] = useState(false);

  useEffect(() => {
    setWebglReady(hasWebGL());
    setIsSoftwareGl(detectSoftwareWebGL());

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    motionQuery.addEventListener("change", onMotionChange);

    const checkViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport, { passive: true });

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pointerRef.current = { x: nx, y: ny };

      if (glowRef.current && !motionQuery.matches) {
        glowRef.current.style.transform = `translate3d(${e.clientX - 240}px, ${e.clientY - 240}px, 0)`;
      }
    };

    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const onVisibilityChange = () => {
      setIsPaused(document.hidden);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", checkViewport);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]"
      aria-hidden="true"
    >
      {/* 3D Digital Terrain Canvas */}
      {webglReady ? (
        <TerrainErrorBoundary fallback={<StaticTerrainFallback />}>
          <Canvas
            dpr={isSoftwareGl ? 1 : isMobile ? [1, 1.25] : [1, 1.5]}
            frameloop={isPaused ? "never" : "always"}
            camera={{ position: [0, 4.6, 16.5], fov: 50, near: 0.1, far: 120 }}
            gl={{ antialias: !isSoftwareGl, powerPreference: "high-performance" }}
            className="h-full w-full"
          >
            <DigitalTerrainScene
              isMobile={isMobile}
              reducedMotion={reducedMotion}
              pointerRef={pointerRef}
              scrollProgressRef={scrollProgressRef}
            />
          </Canvas>
        </TerrainErrorBoundary>
      ) : (
        <StaticTerrainFallback />
      )}

      {/* Soft green & emerald atmospheric glow */}
      <div className="absolute -top-36 -left-24 h-[440px] w-[440px] rounded-full bg-[#39FF14]/[0.055] blur-[120px]" />
      <div className="absolute top-1/3 -right-24 h-[400px] w-[400px] rounded-full bg-[#00FF88]/[0.05] blur-[130px]" />
      <div className="absolute bottom-0 left-1/3 h-[340px] w-[340px] rounded-full bg-[#00E5FF]/[0.035] blur-[130px]" />

      {/* Mouse-follow ambient lighting */}
      <div
        ref={glowRef}
        className="hidden h-[480px] w-[480px] rounded-full bg-[#39FF14]/[0.04] blur-[110px] transition-transform duration-150 ease-out md:block"
        style={{ willChange: "transform" }}
      />

      {/* Subtle scanline texture & edge readability vignette */}
      <div className="scanlines absolute inset-0 opacity-75" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/55 via-transparent to-[#050505]/85" />
    </div>
  );
}
