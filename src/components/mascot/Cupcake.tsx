"use client";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import type { Rig } from "./types";

const COCOA = "#3a1a10";
const SPRINKLES = ["#e8466f", "#ffc93c", "#58c4b0", "#8f78e6", "#ffffff"];

function wrapperGeometry() {
  const g = new THREE.CylinderGeometry(1.02, 0.76, 1.15, 192, 4, true);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    const k = 1 + 0.055 * Math.cos(Math.atan2(z, x) * 30);
    p.setX(i, x * k); p.setZ(i, z * k);
  }
  g.computeVertexNormals();
  return g;
}

/** A piped swirl: a tube along a narrowing spiral whose thickness tapers to a tip. */
function swirlGeometry() {
  const turns = 3, steps = 320, sides = 28;
  const point = (t: number) => {
    const a = t * turns * Math.PI * 2;
    const r = 0.86 * Math.pow(1 - t, 0.9);
    return new THREE.Vector3(Math.cos(a) * r, 0.22 + t * 1.2, Math.sin(a) * r);
  };
  const path = new THREE.CatmullRomCurve3(Array.from({ length: 90 }, (_, i) => point(i / 89)));
  const g = new THREE.TubeGeometry(path, steps, 1, sides, false);
  const p = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, c = path.getPointAt(t);
    const radius = 0.34 * Math.pow(1 - t, 0.55) * Math.min(1, 0.35 + t * 14) + 0.012;
    for (let j = 0; j <= sides; j++) {
      const k = i * (sides + 1) + j;
      const ridge = 1 + 0.07 * Math.cos((j / sides) * Math.PI * 14);
      v.fromBufferAttribute(p, k).sub(c).multiplyScalar(radius * ridge).add(c);
      p.setXYZ(k, v.x, v.y, v.z);
    }
  }
  g.computeVertexNormals();
  return { g, point };
}

function Arm({ side, refTo }: { side: 1 | -1; refTo: MutableRefObject<THREE.Group | null> }) {
  return (
    <group ref={refTo} position={[side * 1.05, -0.38, 0.15]} rotation={[0, 0, side * 0.45]}>
      <mesh position={[0, -0.32, 0]} castShadow><capsuleGeometry args={[0.085, 0.5, 8, 16]} /><meshStandardMaterial color="#d98b4b" roughness={0.6} /></mesh>
      <group position={[0, -0.7, 0]}>
        <mesh castShadow><sphereGeometry args={[0.17, 28, 20]} /><meshStandardMaterial color="#fffaf2" roughness={0.45} /></mesh>
        {/* Index finger, so pointing reads clearly. */}
        <mesh position={[0, -0.2, 0]}><capsuleGeometry args={[0.055, 0.14, 6, 12]} /><meshStandardMaterial color="#fffaf2" roughness={0.45} /></mesh>
        <mesh position={[-side * 0.15, -0.02, 0.05]} rotation={[0, 0, -side * 1.1]}><capsuleGeometry args={[0.05, 0.08, 6, 12]} /><meshStandardMaterial color="#fffaf2" roughness={0.45} /></mesh>
        <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.1, 0.04, 10, 24]} /><meshStandardMaterial color="#ee7595" /></mesh>
      </group>
    </group>
  );
}

const damp = THREE.MathUtils.damp;

export function Cupcake({ rig, still }: { rig: MutableRefObject<Rig>; still: boolean }) {
  const root = useRef<THREE.Group>(null), body = useRef<THREE.Group>(null);
  const left = useRef<THREE.Group>(null), right = useRef<THREE.Group>(null);
  const eyeL = useRef<THREE.Group>(null), eyeR = useRef<THREE.Group>(null);
  const smile = useRef<THREE.Mesh>(null), open = useRef<THREE.Group>(null);
  const aim = useRef({ x: -1, y: 0.4, at: 0 });
  const scroll = useRef({ y: 0, v: 0 });
  const wrap = useMemo(wrapperGeometry, []);
  const swirl = useMemo(swirlGeometry, []);
  const sprinkles = useMemo(() => Array.from({ length: 46 }, (_, i) => {
    const t = 0.03 + ((i * 0.618) % 1) * 0.75, c = swirl.point(t);
    const out = new THREE.Vector3(c.x, 0, c.z).normalize();
    const pos = c.clone().addScaledVector(out, 0.34 * Math.pow(1 - t, 0.55) * 0.93).add(new THREE.Vector3(0, 0.1 * Math.sin(i * 7), 0));
    return { pos, rot: [i * 1.7, i * 2.3, i] as [number, number, number], color: SPRINKLES[i % SPRINKLES.length] };
  }), [swirl]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05), step = Math.min(delta, 0.25), t = still ? 0 : state.clock.elapsedTime, r = rig.current;
    if (!root.current || !body.current || !left.current || !right.current) return;
    const y = window.scrollY;
    scroll.current.v = damp(scroll.current.v, still ? 0 : THREE.MathUtils.clamp((y - scroll.current.y) / 60, -1, 1), 6, dt);
    scroll.current.y = y;
    r.hop = Math.max(0, r.hop - step * 1.15);
    const jump = still ? 0 : Math.sin((1 - r.hop) * Math.PI) * (r.hop > 0 ? 1 : 0);

    // Aim at the highlighted element on screen.
    if (r.target && state.clock.elapsedTime - aim.current.at > 0.1) {
      const me = state.gl.domElement.getBoundingClientRect(), to = r.target.getBoundingClientRect();
      const dx = to.left + to.width / 2 - (me.left + me.width / 2);
      const dy = me.top + me.height / 2 - (to.top + Math.min(to.height, window.innerHeight) / 2);
      const len = Math.hypot(dx, dy) || 1;
      aim.current = { x: dx / len, y: dy / len, at: state.clock.elapsedTime };
    }
    const toLeft = aim.current.x < 0;
    let lz = -0.45 + Math.sin(t * 1.6) * 0.07, rz = 0.45 - Math.sin(t * 1.6) * 0.07;
    if (r.gesture === "wave") rz = 2.45 + Math.sin(t * 7) * 0.32;
    if (r.gesture === "cheer") { lz = -2.55 - Math.sin(t * 8) * 0.18; rz = 2.55 + Math.sin(t * 8) * 0.18; }
    if (r.gesture === "point") {
      const a = Math.atan2(aim.current.x, -aim.current.y) + Math.sin(t * 6) * 0.05;
      if (toLeft) lz = THREE.MathUtils.clamp(a > 0 ? -Math.PI : a, -2.8, -0.5);
      else rz = THREE.MathUtils.clamp(a < 0 ? Math.PI : a, 0.5, 2.8);
    }
    left.current.rotation.z = damp(left.current.rotation.z, lz, 8, dt);
    right.current.rotation.z = damp(right.current.rotation.z, rz, 8, dt);

    const lookX = r.gesture === "point" ? aim.current.x * 0.35 : state.pointer.x * 0.3;
    root.current.position.y = Math.sin(t * 1.9) * 0.07 + jump * 0.38 - 0.05;
    root.current.rotation.y = damp(root.current.rotation.y, lookX + Math.sin(t * 0.7) * 0.12, 4, dt);
    root.current.rotation.z = damp(root.current.rotation.z, -scroll.current.v * 0.2 + Math.sin(t * 1.1) * 0.025, 5, dt);
    body.current.rotation.y = jump > 0 ? (1 - r.hop) * Math.PI * 2 : 0;
    const squash = Math.sin(t * 3.8) * 0.012 + Math.abs(scroll.current.v) * 0.06;
    body.current.scale.set(1 - squash * 0.6, 1 + squash, 1 - squash * 0.6);

    const blink = !still && t % 3.7 > 3.55 ? 0.1 : 1;
    const big = r.mood === "wow" ? 1.18 : 1;
    eyeL.current?.scale.set(big, big * blink, 1);
    eyeR.current?.scale.set(big, big * (r.mood === "wink" ? 0.12 : blink), 1);
    if (smile.current) smile.current.visible = r.mood !== "wow";
    if (open.current) open.current.visible = r.mood === "wow";
  });

  return (
    <group ref={root}>
      <group ref={body}>
        <mesh geometry={wrap} position={[0, -1.02, 0]} castShadow><meshStandardMaterial color="#ee7595" roughness={0.5} side={THREE.DoubleSide} /></mesh>
        <mesh position={[0, -1.6, 0]} rotation={[Math.PI / 2, 0, 0]}><circleGeometry args={[0.79, 48]} /><meshStandardMaterial color="#c94f73" /></mesh>
        <mesh position={[0, -0.46, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.04, 0.045, 12, 90]} /><meshStandardMaterial color="#f2c25a" metalness={0.65} roughness={0.28} /></mesh>
        <mesh position={[0, -0.22, 0]} scale={[1.13, 0.63, 1.08]} castShadow><sphereGeometry args={[1, 56, 40]} /><meshStandardMaterial color="#f1b368" roughness={0.72} /></mesh>
        <mesh position={[0, 0.22, 0]} scale={[0.98, 0.3, 0.95]}><sphereGeometry args={[1, 48, 32]} /><meshPhysicalMaterial color="#fff0e4" roughness={0.38} clearcoat={0.3} /></mesh>
        <mesh position={[0, 0.86, 0]}><coneGeometry args={[0.66, 1.2, 48]} /><meshPhysicalMaterial color="#fff0e4" roughness={0.38} clearcoat={0.35} /></mesh>
        <mesh geometry={swirl.g} castShadow><meshPhysicalMaterial color="#fff0e4" roughness={0.38} clearcoat={0.35} /></mesh>
        {sprinkles.map((s, i) => <mesh key={i} position={s.pos} rotation={s.rot}><capsuleGeometry args={[0.022, 0.09, 4, 8]} /><meshStandardMaterial color={s.color} roughness={0.35} /></mesh>)}
        <group position={[0.03, 1.57, 0]}>
          <mesh castShadow><sphereGeometry args={[0.23, 36, 28]} /><meshPhysicalMaterial color="#c8123f" roughness={0.15} clearcoat={1} /></mesh>
          <mesh position={[0.1, 0.32, 0]} rotation={[0, 0, -0.55]}><cylinderGeometry args={[0.018, 0.018, 0.38, 8]} /><meshStandardMaterial color="#5f8236" /></mesh>
        </group>

        {([[-0.34, eyeL], [0.34, eyeR]] as const).map(([x, ref]) => (
          <group key={x} ref={ref} position={[x, -0.1, 1.04]}>
            <mesh scale={[1, 1.22, 0.6]}><sphereGeometry args={[0.145, 32, 24]} /><meshPhysicalMaterial color={COCOA} roughness={0.1} clearcoat={1} /></mesh>
            <mesh position={[0.045, 0.065, 0.09]}><sphereGeometry args={[0.046, 16, 12]} /><meshBasicMaterial color="#ffffff" /></mesh>
            <mesh position={[-0.045, -0.06, 0.09]}><sphereGeometry args={[0.019, 12, 8]} /><meshBasicMaterial color="#ffffff" /></mesh>
          </group>
        ))}
        {[-0.62, 0.62].map((x) => <mesh key={x} position={[x, -0.32, 0.88]} rotation={[0, x * 0.85, 0]} scale={[1, 0.62, 0.25]}><sphereGeometry args={[0.15, 24, 16]} /><meshStandardMaterial color="#f4718c" transparent opacity={0.8} /></mesh>)}
        <mesh ref={smile} position={[0, -0.27, 1.085]} rotation={[0.18, 0, Math.PI]}><torusGeometry args={[0.14, 0.032, 12, 40, Math.PI]} /><meshStandardMaterial color={COCOA} /></mesh>
        <group ref={open} position={[0, -0.38, 1.03]} visible={false}>
          <mesh scale={[1, 1.15, 0.45]}><sphereGeometry args={[0.13, 28, 20]} /><meshStandardMaterial color={COCOA} /></mesh>
          <mesh position={[0, -0.06, 0.045]} scale={[1, 0.6, 0.35]}><sphereGeometry args={[0.08, 20, 14]} /><meshStandardMaterial color="#f06a84" /></mesh>
        </group>
      </group>
      <Arm side={-1} refTo={left} />
      <Arm side={1} refTo={right} />
      {[-0.38, 0.38].map((x) => <mesh key={x} position={[x, -1.69, 0.28]} scale={[1, 0.55, 1.35]} castShadow><sphereGeometry args={[0.24, 28, 20]} /><meshPhysicalMaterial color="#4a2417" roughness={0.3} clearcoat={0.7} /></mesh>)}
    </group>
  );
}
