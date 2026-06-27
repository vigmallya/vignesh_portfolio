import * as THREE from "three";
import { useRef, useMemo, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";

// ─── Types ────────────────────────────────────────────────────────────────────
type TechStackProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  t: Record<string, any>;
};

// ─── Textures — loaded once at module level ───────────────────────────────────
const textureLoader = new THREE.TextureLoader();
const imageUrls = [
  "/images/react2.webp",
  "/images/next2.webp",
  "/images/node2.webp",
  "/images/express.webp",
  "/images/mongo.webp",
  "/images/mysql.webp",
  "/images/typescript.webp",
  "/images/javascript.webp",
];
const textures = imageUrls.map((url) => textureLoader.load(url));

// Shared sphere geometry
const sphereGeometry = new THREE.SphereGeometry(1, 28, 28);

// materialIndex frozen at spawn — prevents per-render flicker
const spheres = [...Array(30)].map(() => ({
  scale: [0.7, 1, 0.8, 1, 1][Math.floor(Math.random() * 5)],
  materialIndex: Math.floor(Math.random() * imageUrls.length),
}));

// ─── Thread constants ─────────────────────────────────────────────────────────
const THREAD_MAX_DIST = 7;
const MAX_THREADS     = 60;

// Dark theme — original high-contrast: white-silver close, dim navy far
const DARK_CLOSE  = new THREE.Color("#e8eef9"); // --ink: near-white, pops on dark bg
const DARK_FAR    = new THREE.Color("#2a3a55"); // muted navy, fades into dark bg

// Light theme — deep blue close, soft grey-blue far (visible on light bg)
const LIGHT_CLOSE = new THREE.Color("#1e5fcc"); // --accent: strong blue on white
const LIGHT_FAR   = new THREE.Color("#8aa0c4"); // soft blue-grey, fades into light bg

// Working colour instances — mutated each frame, zero allocations
const COLOR_CLOSE = new THREE.Color();
const COLOR_FAR   = new THREE.Color();

// ─── Threads — reads all ball positions each frame, draws connecting lines ───
//
// WHY LineSegments + BufferGeometry over drei's <Line>:
//   - One single draw call for ALL threads (not one per thread)
//   - We mutate a Float32Array in-place each frame — zero GC pressure
//   - drei's Line2 recreates objects every render — too expensive for 60 pairs/frame
//
// HOW IT WORKS:
//   - ballRefs: array of refs passed down from TechStack, each pointing to a RigidBody
//   - Every frame: read .translation() from each ref, find pairs within threshold,
//     write their xyz into posArray, set drawRange to only render active pairs
//   - Color lerps from COLOR_FAR → COLOR_CLOSE based on proximity

type ThreadsProps = {
  ballRefs: React.MutableRefObject<RapierRigidBody | null>[];
  isActive: boolean;
};

function Threads({ ballRefs, isActive }: ThreadsProps) {
  const linesRef = useRef<THREE.LineSegments>(null);

  // Pre-allocate flat arrays — 2 vertices per thread × 3 floats per vertex
  // Sized to MAX_THREADS, we only tell Three.js to draw as many as are active
  const posArray   = useMemo(() => new Float32Array(MAX_THREADS * 2 * 3), []);
  const colorArray = useMemo(() => new Float32Array(MAX_THREADS * 2 * 3), []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(posArray, 3));
    geo.setAttribute("color",    new THREE.BufferAttribute(colorArray, 3));
    // Start with 0 drawn segments — they fill in as physics warms up
    geo.setDrawRange(0, 0);
    return geo;
  }, [posArray, colorArray]);

  const material = useMemo(() => new THREE.LineBasicMaterial({
    vertexColors: true,   // each vertex carries its own colour → smooth gradient per thread
    transparent: true,
    opacity: 0.55,        // subtle — threads are connective tissue, not the hero
    blending: THREE.AdditiveBlending, // brighter where threads overlap = constellation glow
    depthWrite: false,    // prevents z-fighting with the spheres
  }), []);

  const tmpA = useMemo(() => new THREE.Vector3(), []);
  const tmpB = useMemo(() => new THREE.Vector3(), []);
  const tmpC = useMemo(() => new THREE.Color(), []);

  useFrame(() => {
    if (!linesRef.current || !isActive) {
      // When inactive, hide all threads cleanly
      if (linesRef.current) {
        linesRef.current.geometry.setDrawRange(0, 0);
        linesRef.current.geometry.attributes.position.needsUpdate = true;
      }
      return;
    }

    // Read theme from <html data-theme="dark|light"> — set by your App.tsx useEffect
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    COLOR_CLOSE.copy(isLight ? LIGHT_CLOSE : DARK_CLOSE);
    COLOR_FAR.copy(isLight ? LIGHT_FAR : DARK_FAR);

    let threadCount = 0;
    const n = ballRefs.length;

    // O(n²) pair check — fine for n=30 (435 pairs max, capped at MAX_THREADS=60)
    outer: for (let i = 0; i < n; i++) {
      const rbA = ballRefs[i].current;
      if (!rbA) continue;
      const tA = rbA.translation();
      tmpA.set(tA.x, tA.y, tA.z);

      for (let j = i + 1; j < n; j++) {
        const rbB = ballRefs[j].current;
        if (!rbB) continue;
        const tB = rbB.translation();
        tmpB.set(tB.x, tB.y, tB.z);

        const dist = tmpA.distanceTo(tmpB);
        if (dist > THREAD_MAX_DIST) continue;

        // t=0 → far apart (dim), t=1 → touching (bright)
        const t = 1 - dist / THREAD_MAX_DIST;

        // Write vertex A
        const base = threadCount * 6;
        posArray[base    ] = tA.x; posArray[base + 1] = tA.y; posArray[base + 2] = tA.z;
        // Write vertex B
        posArray[base + 3] = tB.x; posArray[base + 4] = tB.y; posArray[base + 5] = tB.z;

        // Color: lerp from COLOR_FAR to COLOR_CLOSE based on proximity
        tmpC.copy(COLOR_FAR).lerp(COLOR_CLOSE, t);
        colorArray[base    ] = tmpC.r; colorArray[base + 1] = tmpC.g; colorArray[base + 2] = tmpC.b;
        colorArray[base + 3] = tmpC.r; colorArray[base + 4] = tmpC.g; colorArray[base + 5] = tmpC.b;

        threadCount++;
        if (threadCount >= MAX_THREADS) break outer;
      }
    }

    // Tell Three.js how many vertices to actually draw (2 per thread)
    geometry.setDrawRange(0, threadCount * 2);
    geometry.attributes.position.needsUpdate = true;
    geometry.attributes.color.needsUpdate    = true;
  });

  return <lineSegments ref={linesRef} geometry={geometry} material={material} />;
}

// ─── SphereGeo ───────────────────────────────────────────────────────────────
type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshPhysicalMaterial;
  isActive: boolean;
  rigidBodyRef: React.MutableRefObject<RapierRigidBody | null>;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
  rigidBodyRef,
}: SphereProps) {
  useFrame((_state, delta) => {
    if (!isActive || !rigidBodyRef.current) return;
    delta = Math.min(0.1, delta);
    const impulse = vec
      .copy(rigidBodyRef.current.translation())
      .normalize()
      .multiply(
        new THREE.Vector3(
          -50 * delta * scale,
          -150 * delta * scale,
          -50 * delta * scale
        )
      );
    rigidBodyRef.current.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={[r(20), r(20) - 25, r(20) - 10]}
      ref={rigidBodyRef}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        castShadow
        receiveShadow
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

// ─── Pointer ──────────────────────────────────────────────────────────────────
type PointerProps = { vec?: THREE.Vector3; isActive: boolean };

function Pointer({ vec = new THREE.Vector3(), isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);
  useFrame(({ pointer, viewport }) => {
    if (!isActive || !ref.current) return;
    ref.current.setNextKinematicTranslation(
      vec.lerp(
        new THREE.Vector3(
          (pointer.x * viewport.width)  / 2,
          (pointer.y * viewport.height) / 2,
          0
        ),
        0.2
      )
    );
  });
  return (
    <RigidBody position={[100, 100, 100]} type="kinematicPosition" colliders={false} ref={ref}>
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

// ─── Scene — owns all refs so Threads can read them ──────────────────────────
//
// WHY a separate Scene component:
//   The Threads component needs refs to every RigidBody.
//   Refs must be created at the same level as the components that use them,
//   and we can't create a variable-length array of refs inside TechStack
//   (outside the Canvas) — hooks must be inside the R3F context.
//   Putting everything inside Scene keeps ref creation, Physics, and Threads
//   all in one place with clean data flow.

type SceneProps = {
  materials: THREE.MeshPhysicalMaterial[];
  isActive: boolean;
};

function Scene({ materials, isActive }: SceneProps) {
  // One ref per sphere — stable array, never resized
  const ballRefs = useMemo(
    () => spheres.map(() => ({ current: null as RapierRigidBody | null })),
    []
  ) as React.MutableRefObject<RapierRigidBody | null>[];

  return (
    <>
      {/* Threads render first (behind spheres) */}
      <Threads ballRefs={ballRefs} isActive={isActive} />

      <Physics gravity={[0, 0, 0]}>
        <Pointer isActive={isActive} />
        {spheres.map((props, i) => (
          <SphereGeo
            key={i}
            scale={props.scale}
            material={materials[props.materialIndex]}
            isActive={isActive}
            rigidBodyRef={ballRefs[i]}
          />
        ))}
      </Physics>
    </>
  );
}

// ─── TechStack ────────────────────────────────────────────────────────────────
const TechStack = ({ t: _t }: TechStackProps) => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const anchor = document.getElementById("skills");
      if (!anchor) return;
      setIsActive(window.scrollY > anchor.offsetTop);
    };
    document.querySelectorAll(".nav a").forEach((elem) => {
      (elem as HTMLAnchorElement).addEventListener("click", () => {
        const iv = setInterval(handleScroll, 10);
        setTimeout(() => clearInterval(iv), 1000);
      });
    });
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // White emissive + emissiveMap — logos glow from within on both themes
  const materials = useMemo(() =>
    textures.map(
      (texture) =>
        new THREE.MeshPhysicalMaterial({
          map: texture,
          emissive: "#ffffff",      // white glow — logos pop on any background
          emissiveMap: texture,
          emissiveIntensity: 0.3,   // original value — bright enough to read
          metalness: 0.5,
          roughness: 1,
          clearcoat: 0.1,
        })
    ),
  []);

  return (
    <section className="section" id="techstack">
      <div className="container">
        <div className="sec-head">
          <p className="sec-tag">// tools of the trade</p>
          <h2 className="sec-title">Tech Stack</h2>
          <p className="sec-sub">Drag to scatter — threads connect technologies that work together.</p>
        </div>

        <div className="ballpit">
          <Canvas
            shadows
            gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
            camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
            onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}
          >
            <ambientLight intensity={1} />
            <spotLight position={[20, 20, 25]} penumbra={1} angle={0.2} color="white" castShadow shadow-mapSize={[512, 512]} />
            <directionalLight position={[0, 5, -4]} intensity={2} />
            <pointLight position={[-10, 10, 10]}  intensity={2}   color="#4488ff" />
            <pointLight position={[10, -10, -10]} intensity={1.5} color="#0a1a40" />
            <hemisphereLight args={["#2255cc", "#050a18", 1.2]} />

            <Suspense fallback={null}>
              <Scene materials={materials} isActive={isActive} />
            </Suspense>

            <EffectComposer enableNormalPass={false}>
              <N8AO color="#0f002c" aoRadius={2} intensity={1.15} />
            </EffectComposer>
          </Canvas>

          <span className="ballpit-hint">drag to interact</span>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
