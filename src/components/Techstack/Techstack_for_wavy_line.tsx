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
import { Line2 } from "three/examples/jsm/lines/Line2.js";
import { LineGeometry } from "three/examples/jsm/lines/LineGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";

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

const sphereGeometry = new THREE.SphereGeometry(1, 28, 28);

const spheres = [...Array(30)].map(() => ({
  scale: [0.7, 1, 0.8, 1, 1][Math.floor(Math.random() * 5)],
  materialIndex: Math.floor(Math.random() * imageUrls.length),
}));

// ─── Thread constants ─────────────────────────────────────────────────────────
const THREAD_MAX_DIST = 7;
const MAX_THREADS     = 60;
const WAVE_SEGMENTS   = 8;   // points per thread curve (higher = smoother wave)
const WAVE_AMP        = 0.3; // wave amplitude in world units — subtle undulation
const WAVE_FREQ       = 2.5; // how many full sine cycles along one thread
const FLOATS_PER_THREAD = WAVE_SEGMENTS * 3; // xyz per point × points

// Dark theme: bright silver close → dim navy far  (high contrast on dark bg)
const DARK_CLOSE  = new THREE.Color("#e8eef9");
const DARK_FAR    = new THREE.Color("#2a3a55");
// Light theme: strong accent blue close → soft grey-blue far
const LIGHT_CLOSE = new THREE.Color("#1e5fcc");
const LIGHT_FAR   = new THREE.Color("#8aa0c4");

// Scratch instances — mutated in place, zero allocations per frame
const _colClose = new THREE.Color();
const _colFar   = new THREE.Color();
const _tmpC     = new THREE.Color();
const _A        = new THREE.Vector3();
const _B        = new THREE.Vector3();
const _dir      = new THREE.Vector3();
const _perp     = new THREE.Vector3();
const _up       = new THREE.Vector3(0, 1, 0);
const _pt       = new THREE.Vector3();

// ─── Threads ──────────────────────────────────────────────────────────────────
//
// WHY Line2 / LineMaterial instead of LineBasicMaterial:
//   WebGL's lineWidth is capped at 1px on all modern GPU drivers (spec issue).
//   LineMaterial renders lines as screen-space quads — actual pixel width works.
//   We still pre-allocate one big Float32Array and update it in-place each frame
//   so there's still zero GC pressure despite using the richer line type.
//
// WHY wavy: each thread samples WAVE_SEGMENTS points along a sine curve
//   perpendicular to the ball-to-ball direction. Phase = i*j (unique per pair),
//   animated by clock.elapsedTime so every thread undulates independently.
//
// STRUCTURE: one Line2 mesh per thread (MAX_THREADS total), created once,
//   geometry updated in-place every frame, drawRange tricks aren't needed
//   because we hide unused lines by zeroing their positions.

type ThreadsProps = {
  ballRefs: React.MutableRefObject<RapierRigidBody | null>[];
  isActive: boolean;
};

function Threads({ ballRefs, isActive }: ThreadsProps) {
  // One Line2 mesh per thread slot — created once, reused every frame
  const linesRef = useRef<(Line2 | null)[]>([]);

  // Pre-allocate position + colour arrays for every thread slot
  const allPos    = useMemo(
    () => Array.from({ length: MAX_THREADS }, () => new Float32Array(FLOATS_PER_THREAD)),
    []
  );
  const allColors = useMemo(
    () => Array.from({ length: MAX_THREADS }, () => new Float32Array(FLOATS_PER_THREAD)),
    []
  );

  // Create Line2 meshes + geometries + material once
  const { lines, geometries, material } = useMemo(() => {
    const mat = new LineMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      linewidth: 2.5,           // pixels — works on all platforms via Line2
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      resolution: new THREE.Vector2(window.innerWidth, window.innerHeight),
    });

    const geos: LineGeometry[] = [];
    const ls: Line2[]          = [];

    for (let k = 0; k < MAX_THREADS; k++) {
      const geo = new LineGeometry();
      // Initialise with zeroed positions — hidden until physics warms up
      geo.setPositions(allPos[k]);
      geo.setColors(allColors[k]);
      const l = new Line2(geo, mat);
      l.computeLineDistances();
      l.visible = false; // start hidden
      geos.push(geo);
      ls.push(l);
    }

    return { lines: ls, geometries: geos, material: mat };
  }, [allPos, allColors]);

  // Update LineMaterial resolution on window resize so linewidth stays correct
  useEffect(() => {
    const onResize = () => {
      material.resolution.set(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [material]);

  useFrame(({ scene, clock }) => {
    const t = clock.elapsedTime;

    // Attach Line2 meshes to scene once on first frame
    // (can't do in useMemo because scene isn't available outside useFrame/useEffect)
    for (let k = 0; k < MAX_THREADS; k++) {
      if (lines[k] && !lines[k].parent) {
        scene.add(lines[k]);
        linesRef.current[k] = lines[k];
      }
    }

    if (!isActive) {
      lines.forEach(l => { if (l) l.visible = false; });
      return;
    }

    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    _colClose.copy(isLight ? LIGHT_CLOSE : DARK_CLOSE);
    _colFar.copy(isLight ? LIGHT_FAR   : DARK_FAR);

    const n = ballRefs.length;
    let threadIdx = 0;

    outer: for (let i = 0; i < n; i++) {
      const rbA = ballRefs[i].current;
      if (!rbA) continue;
      const tA = rbA.translation();
      _A.set(tA.x, tA.y, tA.z);

      for (let j = i + 1; j < n; j++) {
        const rbB = ballRefs[j].current;
        if (!rbB) continue;
        const tB = rbB.translation();
        _B.set(tB.x, tB.y, tB.z);

        const dist = _A.distanceTo(_B);
        if (dist > THREAD_MAX_DIST) continue;

        const proximity = 1 - dist / THREAD_MAX_DIST; // 0=far, 1=touching

        // ── Wave setup ───────────────────────────────────────────────────────
        // Direction vector along the thread
        _dir.subVectors(_B, _A).normalize();
        // Perpendicular axis for sine displacement
        // cross(dir, up) gives a stable horizontal perp; fallback if dir≈up
        _perp.crossVectors(_dir, _up);
        if (_perp.lengthSq() < 0.001) _perp.set(1, 0, 0);
        _perp.normalize();

        // Unique phase per pair so threads don't pulse in sync
        const phase = (i * 7 + j * 13) % (Math.PI * 2);

        const pos    = allPos[threadIdx];
        const colors = allColors[threadIdx];

        for (let s = 0; s < WAVE_SEGMENTS; s++) {
          const frac = s / (WAVE_SEGMENTS - 1); // 0 → 1 along thread

          // Sine offset — amplitude tapers at both ends (× sin(frac*π))
          // so the wave always passes through the ball centres exactly
          const taper  = Math.sin(frac * Math.PI);
          const offset = Math.sin(frac * WAVE_FREQ * Math.PI * 2 + t * 2 + phase)
                         * WAVE_AMP * taper;

          // World position = lerp(A,B) + perpendicular sine offset
          _pt.lerpVectors(_A, _B, frac).addScaledVector(_perp, offset);

          const base = s * 3;
          pos[base    ] = _pt.x;
          pos[base + 1] = _pt.y;
          pos[base + 2] = _pt.z;

          // Colour: lerp close→far based on proximity, gradient along thread
          // Mid-thread is brightest (closest to both balls)
          const midBrightness = proximity * (1 - Math.abs(frac - 0.5) * 0.6);
          _tmpC.copy(_colFar).lerp(_colClose, midBrightness);
          colors[base    ] = _tmpC.r;
          colors[base + 1] = _tmpC.g;
          colors[base + 2] = _tmpC.b;
        }

        const geo = geometries[threadIdx];
        geo.setPositions(pos);
        geo.setColors(colors);
        lines[threadIdx].visible = true;
        lines[threadIdx].computeLineDistances();

        threadIdx++;
        if (threadIdx >= MAX_THREADS) break outer;
      }
    }

    // Hide unused thread slots
    for (let k = threadIdx; k < MAX_THREADS; k++) {
      if (lines[k]) lines[k].visible = false;
    }
  });

  // Cleanup — remove Line2 meshes from scene on unmount
  useEffect(() => {
    return () => {
      lines.forEach(l => l?.parent?.remove(l));
      geometries.forEach(g => g.dispose());
      material.dispose();
    };
  }, [lines, geometries, material]);

  return null; // Line2 meshes are added directly to scene in useFrame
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
      .multiply(new THREE.Vector3(-50 * delta * scale, -150 * delta * scale, -50 * delta * scale));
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
      <CylinderCollider rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 1.2 * scale]} args={[0.15 * scale, 0.275 * scale]} />
      <mesh castShadow receiveShadow scale={scale} geometry={sphereGeometry} material={material} rotation={[0.3, 1, 1]} />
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
      vec.lerp(new THREE.Vector3((pointer.x * viewport.width) / 2, (pointer.y * viewport.height) / 2, 0), 0.2)
    );
  });
  return (
    <RigidBody position={[100, 100, 100]} type="kinematicPosition" colliders={false} ref={ref}>
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

// ─── Scene ────────────────────────────────────────────────────────────────────
type SceneProps = { materials: THREE.MeshPhysicalMaterial[]; isActive: boolean };

function Scene({ materials, isActive }: SceneProps) {
  const ballRefs = useMemo(
    () => spheres.map(() => ({ current: null as RapierRigidBody | null })),
    []
  ) as React.MutableRefObject<RapierRigidBody | null>[];

  return (
    <>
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

  const materials = useMemo(() =>
    textures.map((texture) =>
      new THREE.MeshPhysicalMaterial({
        map: texture,
        emissive: "#ffffff",
        emissiveMap: texture,
        emissiveIntensity: 0.3,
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
            <pointLight position={[-10, 10, 10]} intensity={2}   color="#4488ff" />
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
