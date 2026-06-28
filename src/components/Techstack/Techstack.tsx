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
import { SectionTag } from '@/components/shared/SectionTag'

type TechStackProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  t: Record<string, any>;
};

// ─── Textures ─────────────────────────────────────────────────────────────────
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
  "/images/langchain.webp",
  "/images/chromadb.webp",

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

// Dark theme: bright silver close → dim navy far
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

// ─── Threads ──────────────────────────────────────────────────────────────────
type ThreadsProps = {
  ballRefs: React.MutableRefObject<RapierRigidBody | null>[];
  isActive: boolean;
};

function Threads({ ballRefs, isActive }: ThreadsProps) {
  // Pre-allocate position + colour arrays: 2 points × 3 floats per thread
  const allPos    = useMemo(() => Array.from({ length: MAX_THREADS }, () => new Float32Array(6)), []);
  const allColors = useMemo(() => Array.from({ length: MAX_THREADS }, () => new Float32Array(6)), []);

  const { lines, geometries, material } = useMemo(() => {
    const mat = new LineMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      linewidth: 2.5,           // actual pixel width — works via Line2 screen-space quads
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      resolution: new THREE.Vector2(window.innerWidth, window.innerHeight),
    });

    const geos: LineGeometry[] = [];
    const ls: Line2[]          = [];

    for (let k = 0; k < MAX_THREADS; k++) {
      const geo = new LineGeometry();
      geo.setPositions(allPos[k]);
      geo.setColors(allColors[k]);
      const l = new Line2(geo, mat);
      l.computeLineDistances();
      l.visible = false;
      geos.push(geo);
      ls.push(l);
    }

    return { lines: ls, geometries: geos, material: mat };
  }, [allPos, allColors]);

  // Keep LineMaterial resolution correct after resize
  useEffect(() => {
    const onResize = () => material.resolution.set(window.innerWidth, window.innerHeight);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [material]);

  useFrame(({ scene }) => {
    // Attach Line2 meshes to scene once on first frame
    for (let k = 0; k < MAX_THREADS; k++) {
      if (lines[k] && !lines[k].parent) scene.add(lines[k]);
    }

    if (!isActive) {
      lines.forEach(l => { if (l) l.visible = false; });
      return;
    }

    // Pick colour set from current theme
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    _colClose.copy(isLight ? LIGHT_CLOSE : DARK_CLOSE);
    _colFar.copy(isLight ? LIGHT_FAR   : DARK_FAR);

    const n = ballRefs.length;
    let idx = 0;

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

        // proximity: 0 = far apart, 1 = touching
        const proximity = 1 - dist / THREAD_MAX_DIST;

        const pos    = allPos[idx];
        const colors = allColors[idx];

        // Vertex A
        pos[0] = tA.x; pos[1] = tA.y; pos[2] = tA.z;
        // Vertex B
        pos[3] = tB.x; pos[4] = tB.y; pos[5] = tB.z;

        // Colour both endpoints by proximity
        _tmpC.copy(_colFar).lerp(_colClose, proximity);
        colors[0] = _tmpC.r; colors[1] = _tmpC.g; colors[2] = _tmpC.b;
        colors[3] = _tmpC.r; colors[4] = _tmpC.g; colors[5] = _tmpC.b;

        geometries[idx].setPositions(pos);
        geometries[idx].setColors(colors);
        lines[idx].visible = true;
        lines[idx].computeLineDistances();

        idx++;
        if (idx >= MAX_THREADS) break outer;
      }
    }

    // Hide unused slots
    for (let k = idx; k < MAX_THREADS; k++) {
      if (lines[k]) lines[k].visible = false;
    }
  });

  useEffect(() => {
    return () => {
      lines.forEach(l => l?.parent?.remove(l));
      geometries.forEach(g => g.dispose());
      material.dispose();
    };
  }, [lines, geometries, material]);

  return null;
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

function SphereGeo({ vec = new THREE.Vector3(), scale, r = THREE.MathUtils.randFloatSpread, material, isActive, rigidBodyRef }: SphereProps) {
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
    <RigidBody linearDamping={0.75} angularDamping={0.15} friction={0.2}
      position={[r(20), r(20) - 25, r(20) - 10]} ref={rigidBodyRef} colliders={false}>
      <BallCollider args={[scale]} />
      <CylinderCollider rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 1.2 * scale]} args={[0.15 * scale, 0.275 * scale]} />
      <mesh castShadow receiveShadow scale={scale} geometry={sphereGeometry} material={material} rotation={[0.3, 1, 1]} />
    </RigidBody>
  );
}

// ─── Pointer ──────────────────────────────────────────────────────────────────
function Pointer({ vec = new THREE.Vector3(), isActive }: { vec?: THREE.Vector3; isActive: boolean }) {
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
function Scene({ materials, isActive }: { materials: THREE.MeshPhysicalMaterial[]; isActive: boolean }) {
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
          <SphereGeo key={i} scale={props.scale} material={materials[props.materialIndex]} isActive={isActive} rigidBodyRef={ballRefs[i]} />
        ))}
      </Physics>
    </>
  );
}

// ─── TechStack ────────────────────────────────────────────────────────────────
const TechStack = ({ t: _t }: TechStackProps) => {
  const [isActive, setIsActive] = useState(false);
  const ts = _t.techstack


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
    ), []);

  return (
    <section className="section" id="techstack">
      <div className="container">
        <div className="sec-head">
          <p className="sec-tag">{ts.tag}</p>
          <h2 className="sec-title">{ts.title}</h2>
          <p className="sec-sub">{ts.subtitle}</p>
        </div>
        <div className="ballpit">
          <Canvas shadows gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
            camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
            onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}>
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
          <span className="ballpit-hint">{ts.hint}</span>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
