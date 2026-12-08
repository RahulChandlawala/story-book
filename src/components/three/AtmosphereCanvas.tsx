"use client";

import { PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  CustomBlending,
  OneFactor,
  OneMinusSrcAlphaFactor,
  Vector2,
  Vector3,
  type Mesh,
  type ShaderMaterial,
} from "three";
import { moods, type Mood, type MoodName } from "./moods";
import { hazeFragment, hazeVertex, particleFragment, particleVertex } from "./shaders";

/** Small, fast, seeded random numbers, so the field is the same every load. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeField(count: number): BufferGeometry {
  const random = mulberry32(108);
  const seeds = new Float32Array(count * 4);
  const index = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    for (let j = 0; j < 4; j++) seeds[i * 4 + j] = random();
    index[i] = i / count;
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(count * 3), 3));
  geometry.setAttribute("aSeed", new BufferAttribute(seeds, 4));
  geometry.setAttribute("aIndex", new BufferAttribute(index, 1));
  return geometry;
}

/** The blended state the layer is currently showing. */
interface Blend {
  colorA: Color;
  colorB: Color;
  mistColor: Color;
  rayColor: Color;
  velocity: Vector3;
  size: number;
  density: number;
  turbulence: number;
  twinkle: number;
  streak: number;
  opacity: number;
  mist: number;
  rays: number;
  intensity: number;
}

const blendOf = (mood: Mood): Blend => ({
  colorA: new Color(mood.colors[0]),
  colorB: new Color(mood.colors[1]),
  mistColor: new Color(mood.mistColor),
  rayColor: new Color(mood.rayColor),
  velocity: new Vector3(...mood.velocity),
  size: mood.size,
  density: mood.density,
  turbulence: mood.turbulence,
  twinkle: mood.twinkle,
  streak: mood.streak,
  opacity: mood.opacity,
  mist: mood.mist,
  rays: mood.rays,
  intensity: 0,
});

/** Every mood parsed once, so blending allocates nothing per frame. */
const targets = Object.fromEntries(Object.entries(moods).map(([name, mood]) => [name, blendOf(mood)])) as Record<
  MoodName,
  Blend
>;

const NUMBERS = ["size", "density", "turbulence", "twinkle", "streak", "opacity", "mist", "rays"] as const;

function Field({ mood, lite, onIdle }: { mood: MoodName | null; lite: boolean; onIdle: () => void }) {
  const { size } = useThree();
  // Fewer particles on small screens and slow devices.
  const count = lite || size.width < 768 ? 500 : 1100;
  const geometry = useMemo(() => makeField(count), [count]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  const particleUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 0.05 },
      uDensity: { value: 0 },
      uTurbulence: { value: 0 },
      uScroll: { value: 0 },
      uHeightPx: { value: 800 },
      uOffset: { value: new Vector3() },
      uBox: { value: new Vector3(8, 6, 4) },
      uColorA: { value: new Color() },
      uColorB: { value: new Color() },
      uOpacity: { value: 0 },
      uTwinkle: { value: 0 },
      uStreak: { value: 0 },
    }),
    [],
  );
  const hazeUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAspect: { value: 1 },
      uMist: { value: 0 },
      uRays: { value: 0 },
      uOpacity: { value: 0 },
      uMistColor: { value: new Color() },
      uRayColor: { value: new Color() },
      uPointer: { value: new Vector2() },
    }),
    [],
  );

  const particles = useRef<ShaderMaterial>(null);
  const haze = useRef<ShaderMaterial>(null);
  const hazeMesh = useRef<Mesh>(null);
  const current = useRef<Blend>(blendOf(moods[mood ?? "dawn"]));
  const last = useRef<MoodName>(mood ?? "dawn");
  const idle = useRef(false);
  const pointer = useRef({ x: 0, y: 0 });

  // The canvas ignores the mouse, so follow it on the window instead.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const p = particles.current;
    const h = haze.current;
    if (!p || !h) return;
    const dt = Math.min(delta, 0.1);
    if (mood) {
      last.current = mood;
      idle.current = false;
    }

    // Ease every value toward the mood in view; fade out when there is none.
    const now = current.current;
    const goal = targets[last.current];
    const k = 1 - Math.exp(-dt * 1.2);
    for (const key of NUMBERS) now[key] += (goal[key] - now[key]) * k;
    now.colorA.lerp(goal.colorA, k);
    now.colorB.lerp(goal.colorB, k);
    now.mistColor.lerp(goal.mistColor, k);
    now.rayColor.lerp(goal.rayColor, k);
    now.velocity.lerp(goal.velocity, k);
    now.intensity += ((mood ? 1 : 0) - now.intensity) * (1 - Math.exp(-dt * 1.8));

    if (!mood && now.intensity < 0.003 && !idle.current) {
      idle.current = true;
      onIdle();
    }

    const { width, height } = state.size;
    const aspect = width / height;
    const time = state.clock.elapsedTime;
    const pu = p.uniforms;
    pu.uTime.value = time;
    pu.uOffset.value.addScaledVector(now.velocity, dt);
    pu.uScroll.value = window.scrollY * 0.004;
    pu.uHeightPx.value = height * state.viewport.dpr;
    pu.uBox.value.set(5.6 * aspect + 0.6, 6, 4);
    pu.uSize.value = now.size;
    pu.uDensity.value = now.density;
    pu.uTurbulence.value = now.turbulence;
    pu.uTwinkle.value = now.twinkle;
    pu.uStreak.value = now.streak;
    pu.uOpacity.value = now.opacity * now.intensity;
    pu.uColorA.value.copy(now.colorA);
    pu.uColorB.value.copy(now.colorB);

    const hu = h.uniforms;
    const hazeAmount = (now.mist + now.rays) * now.intensity;
    if (hazeMesh.current) hazeMesh.current.visible = !lite && hazeAmount > 0.002;
    hu.uTime.value = time;
    hu.uAspect.value = aspect;
    hu.uMist.value = now.mist;
    hu.uRays.value = now.rays;
    hu.uOpacity.value = now.intensity;
    hu.uMistColor.value.copy(now.mistColor);
    hu.uRayColor.value.copy(now.rayColor);
    hu.uPointer.value.set(pointer.current.x, pointer.current.y);

    // A slight lean toward the pointer gives the dust real depth.
    const cam = state.camera;
    const lean = 1 - Math.exp(-dt * 2);
    cam.position.x += (pointer.current.x * 0.45 - cam.position.x) * lean;
    cam.position.y += (pointer.current.y * 0.3 - cam.position.y) * lean;
    cam.lookAt(0, 0, -2);
  });

  return (
    <>
      <mesh ref={hazeMesh} frustumCulled={false} renderOrder={0}>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial
          ref={haze}
          vertexShader={hazeVertex}
          fragmentShader={hazeFragment}
          uniforms={hazeUniforms}
          transparent
          depthTest={false}
          depthWrite={false}
          blending={CustomBlending}
          blendSrc={OneFactor}
          blendDst={OneMinusSrcAlphaFactor}
        />
      </mesh>
      <points geometry={geometry} frustumCulled={false} renderOrder={1}>
        <shaderMaterial
          ref={particles}
          vertexShader={particleVertex}
          fragmentShader={particleFragment}
          uniforms={particleUniforms}
          transparent
          depthTest={false}
          depthWrite={false}
          blending={CustomBlending}
          blendSrc={OneFactor}
          blendDst={OneMinusSrcAlphaFactor}
        />
      </points>
    </>
  );
}

/**
 * The atmosphere layer: one transparent WebGL canvas over the page. It
 * renders only while a mood is in view and steps down its resolution and
 * particle count if the device struggles to hold its frame rate.
 */
export default function AtmosphereCanvas({
  mood,
  running,
  onIdle,
}: {
  mood: MoodName | null;
  running: boolean;
  onIdle: () => void;
}) {
  const [dpr, setDpr] = useState(1.5);
  const [lite, setLite] = useState(false);

  return (
    <Canvas
      frameloop={running ? "always" : "never"}
      dpr={[1, dpr]}
      camera={{ position: [0, 0, 6], fov: 50, near: 0.1, far: 40 }}
      gl={{ alpha: true, antialias: false, powerPreference: "default", stencil: false, depth: false }}
      style={{ pointerEvents: "none" }}
    >
      <PerformanceMonitor
        onDecline={() => {
          setDpr(1);
          setLite(true);
        }}
      />
      <Field mood={mood} lite={lite} onIdle={onIdle} />
    </Canvas>
  );
}
