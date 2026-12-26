"use client";
import {
  Component,
  Suspense,
  useDeferredValue,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { KTX2Loader } from "three/examples/jsm/loaders/KTX2Loader";
import BackgroundParticles from "@/components/templates/three-d/BackgroundParticles";

const { damp, lerp } = THREE.MathUtils;
const TILT = { hero: 0.66, phone: 0.56, table: 0.61 };

let ktx2Loader;

class ModelBoundary extends Component {
  state = { hasFailed: false };
  static getDerivedStateFromError = () => ({ hasFailed: true });
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.hasFailed ? null : this.props.children;
  }
}

// Our own scans carry their lighting in the texture, so they skip the lights entirely.
// Only models that ship a normal map are meant to be lit.
function prepareModel(scene) {
  scene.traverse((node) => {
    if (!node.isMesh) return;
    const { map, normalMap, color, side, transparent, alphaTest } = node.material;
    if (!map || normalMap) return;
    node.material = new THREE.MeshBasicMaterial({
      map,
      color,
      side,
      transparent,
      alphaTest,
    });
  });

  // useGLTF hands back the same scene next time, still shifted by the offset below.
  scene.position.set(0, 0, 0);
  const box = new THREE.Box3().setFromObject(scene);
  const size = box.getSize(new THREE.Vector3());
  return {
    scene,
    offset: box.getCenter(new THREE.Vector3()).negate(),
    scale: 1 / Math.max(size.x, size.z),
  };
}

function Dish({ dish, stageRef, motionRef, onReady }) {
  const gl = useThree((state) => state.gl);
  const size = useThree((state) => state.size);
  const viewport = useThree((state) => state.viewport);
  const placeRef = useRef();
  const turnRef = useRef();
  const slotsRef = useRef(null);

  const gltf = useGLTF(dish.model, true, true, (loader) => {
    ktx2Loader ??= new KTX2Loader()
      .setTranscoderPath("/libs/basis/")
      .detectSupport(gl);
    loader.setKTX2Loader(ktx2Loader);
  });
  const model = useMemo(() => prepareModel(gltf.scene), [gltf]);

  // CSS decides where the dish sits: each step has an empty `data-slot` box to fly to.
  useLayoutEffect(() => {
    const origin = stageRef.current.getBoundingClientRect();
    const unitsPerPixel = viewport.height / size.height;
    slotsRef.current = Object.fromEntries(
      [...stageRef.current.querySelectorAll("[data-slot]")].map((slot) => {
        const rect = slot.getBoundingClientRect();
        return [
          slot.dataset.slot,
          {
            x: (rect.left - origin.left + rect.width / 2 - size.width / 2) * unitsPerPixel,
            y: (size.height / 2 - (rect.top - origin.top + rect.height / 2)) * unitsPerPixel,
            width: rect.width * unitsPerPixel,
          },
        ];
      }),
    );
  }, [stageRef, size, viewport]);

  useEffect(() => {
    const motion = motionRef.current;
    // The first dish takes over from its poster in place; later ones spin in.
    placeRef.current.rotation.x = TILT.hero;
    placeRef.current.scale.setScalar(motion.hasEntered ? 0.001 : slotsRef.current.hero.width);
    motion.spin = motion.hasEntered ? dish.turn - 1.6 : dish.turn;
    motion.velocity = motion.hasEntered ? 5 : 1.5;
    motion.hasEntered = true;
    onReady(dish.id);
  }, [dish, motionRef, onReady]);

  useFrame(({ pointer }, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const motion = motionRef.current;
    const { hero, phone, table } = slotsRef.current;
    const follow = (key) =>
      lerp(lerp(hero[key], phone[key], motion.phone), table[key], motion.table);

    if (!motion.isDragging) {
      motion.spin += motion.velocity * delta;
      motion.velocity = damp(motion.velocity, motion.idleSpeed, 2.4, delta);
      motion.lean = damp(motion.lean, 0, 5, delta);
    }

    const place = placeRef.current;
    place.position.set(follow("x"), follow("y"), 0);
    place.scale.setScalar(damp(place.scale.x, follow("width"), 9, delta));

    const inHero = 1 - motion.phone;
    const tilt = lerp(
      lerp(TILT.hero, TILT.phone, motion.phone),
      TILT.table,
      motion.table,
    );
    place.rotation.x = damp(
      place.rotation.x,
      tilt + motion.lean - pointer.y * 0.12 * inHero,
      8,
      delta,
    );
    place.rotation.z = damp(place.rotation.z, pointer.x * -0.06 * inHero, 6, delta);
    // A full extra turn on the way into the phone keeps the flight feeling physical.
    turnRef.current.rotation.y = motion.spin + motion.phone * Math.PI * 2;
  });

  return (
    <group ref={placeRef}>
      <group ref={turnRef} scale={model.scale}>
        <primitive object={model.scene} position={model.offset} />
      </group>
    </group>
  );
}

export default function DishCanvas({ dish, stageRef, motionRef, isOnScreen, onReady }) {
  // Keeps the current plate on stage until the next one has downloaded.
  const deferredDish = useDeferredValue(dish);

  return (
    <Canvas
      flat
      eventSource={stageRef}
      frameloop={isOnScreen ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 12], fov: 35 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={1.5} />
      <directionalLight position={[2, 5, 4]} intensity={2.6} />
      <BackgroundParticles />
      <Suspense fallback={null}>
        <ModelBoundary key={deferredDish.id} onFail={() => onReady(null)}>
          <Dish
            dish={deferredDish}
            stageRef={stageRef}
            motionRef={motionRef}
            onReady={onReady}
          />
        </ModelBoundary>
      </Suspense>
    </Canvas>
  );
}
