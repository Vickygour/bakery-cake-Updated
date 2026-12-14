"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export interface CakeLook { sponge: string; drip: string; frosting: string; message: string; tiers: number; scale: number }

function usePlaque(message: string) {
  const { canvas, texture } = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 512;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    return { canvas, texture };
  }, []);
  useEffect(() => {
    const draw = () => {
      const x = canvas.getContext("2d")!;
      x.fillStyle = "#fff6e8"; x.fillRect(0, 0, 512, 512);
      x.fillStyle = "#4a2417"; x.textAlign = "center"; x.textBaseline = "middle";
      // Wrap into at most three lines that fit the round plaque.
      const lines: string[] = [];
      for (const word of (message.trim() || "Your message").split(/\s+/)) {
        const last = lines[lines.length - 1];
        if (last !== undefined && `${last} ${word}`.length <= 12) lines[lines.length - 1] = `${last} ${word}`;
        else lines.push(word);
      }
      let size = 84;
      const font = () => (x.font = `italic 600 ${size}px "Fraunces Variable", Georgia, serif`);
      font();
      while (size > 24 && (Math.max(...lines.map((l) => x.measureText(l).width)) > 400 || lines.length * size > 330)) { size -= 4; font(); }
      lines.forEach((l, i) => x.fillText(l, 256, 256 + (i - (lines.length - 1) / 2) * size * 1.1));
      texture.needsUpdate = true;
    };
    draw();
    void document.fonts.load('italic 600 40px "Fraunces Variable"').then(draw);
  }, [message, canvas, texture]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

function Tier({ r, h, y, look }: { r: number; h: number; y: number; look: CakeLook }) {
  const around = (n: number) => Array.from({ length: n }, (_, i) => [Math.cos((i / n) * Math.PI * 2) * r, Math.sin((i / n) * Math.PI * 2) * r, i] as const);
  return (
    <group position={[0, y, 0]}>
      <mesh position={[0, h / 2, 0]} castShadow><cylinderGeometry args={[r, r, h, 72]} /><meshStandardMaterial color={look.sponge} roughness={0.7} /></mesh>
      {[0.35, 0.65].map((f) => <mesh key={f} position={[0, h * f, 0]}><cylinderGeometry args={[r + 0.006, r + 0.006, 0.06, 72]} /><meshStandardMaterial color={look.frosting} /></mesh>)}
      <mesh position={[0, h, 0]}><cylinderGeometry args={[r + 0.03, r + 0.03, 0.12, 72]} /><meshPhysicalMaterial color={look.drip} roughness={0.25} clearcoat={0.7} /></mesh>
      {around(28).map(([x, z, i]) => { const l = 0.08 + ((i * 37) % 11) / 32; return <mesh key={i} position={[x, h - l / 2, z]}><capsuleGeometry args={[0.058, l, 4, 12]} /><meshPhysicalMaterial color={look.drip} roughness={0.25} clearcoat={0.7} /></mesh>; })}
      {around(Math.round(r * 28)).map(([x, z, i]) => <mesh key={i} position={[x, 0.04, z]}><sphereGeometry args={[0.085, 16, 12]} /><meshStandardMaterial color={look.frosting} roughness={0.45} /></mesh>)}
      {around(14).map(([x, z, i]) => (
        <group key={i} position={[x * 0.84, h + 0.1, z * 0.84]}>
          <mesh scale={[1, 0.75, 1]}><sphereGeometry args={[0.12, 20, 14]} /><meshStandardMaterial color={look.frosting} roughness={0.45} /></mesh>
          <mesh position={[0, 0.13, 0]}><coneGeometry args={[0.065, 0.14, 16]} /><meshStandardMaterial color={look.frosting} roughness={0.45} /></mesh>
        </group>
      ))}
    </group>
  );
}

function Cake({ look }: { look: CakeLook }) {
  const plaque = usePlaque(look.message);
  const flames = useRef<THREE.Group>(null);
  useFrame(({ clock }) => flames.current?.children.forEach((c, i) => c.children[1]?.scale.set(1, 1.7 + Math.sin(clock.elapsedTime * 12 + i * 2) * 0.3, 1)));
  const two = look.tiers === 2;
  const top = two ? { r: 0.85, y: 0.9, h: 0.75 } : { r: 1.35, y: 0, h: 1.05 };
  const surface = top.y + top.h + 0.07;
  return (
    <group scale={look.scale} position={[0, -0.85, 0]}>
      <mesh position={[0, -0.07, 0]} receiveShadow><cylinderGeometry args={[1.75, 1.75, 0.12, 80]} /><meshPhysicalMaterial color="#fffaf3" roughness={0.2} clearcoat={0.8} /></mesh>
      <mesh position={[0, -0.01, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.74, 0.028, 10, 100]} /><meshStandardMaterial color="#e5b65a" metalness={0.75} roughness={0.25} /></mesh>
      {two && <Tier r={1.35} h={0.9} y={0} look={look} />}
      <Tier r={top.r} h={top.h} y={top.y} look={look} />
      <mesh position={[0, surface + 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[top.r * 0.7, 64]} /><meshStandardMaterial map={plaque} roughness={0.6} /></mesh>
      <group ref={flames}>
        {[-0.5, 0, 0.5].map((x) => (
          <group key={x} position={[x * top.r, surface, -top.r * 0.55]}>
            <mesh position={[0, 0.26, 0]}><cylinderGeometry args={[0.035, 0.035, 0.52, 14]} /><meshStandardMaterial color="#ee7595" /></mesh>
            <mesh position={[0, 0.63, 0]}><sphereGeometry args={[0.055, 14, 10]} /><meshBasicMaterial color="#ffad2f" toneMapped={false} /></mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

export default function CakeScene({ look, spin, active, onReady, onLost }: { look: CakeLook; spin: boolean; active: boolean; onReady: () => void; onLost: () => void }) {
  return (
    <Canvas dpr={[1, 1.6]} frameloop={active ? "always" : "never"} camera={{ position: [0, 4.2, 6.2], fov: 33 }} style={{ touchAction: "pan-y" }}
      onCreated={({ gl }) => { gl.domElement.addEventListener("webglcontextlost", onLost, { once: true }); requestAnimationFrame(onReady); }}>
      <hemisphereLight args={["#fff5ee", "#c9808f", 1]} />
      <directionalLight position={[-4, 6, 4]} intensity={1.8} color="#fff1de" />
      <directionalLight position={[4, 3, -4]} intensity={1.2} color="#ff9fbc" />
      <Cake look={look} />
      <ContactShadows position={[0, -1.02, 0]} opacity={0.35} scale={8} blur={2.2} far={3} color="#6b2d2d" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={spin} autoRotateSpeed={1.1} minPolarAngle={0.25} maxPolarAngle={1.35} target={[0, 0, 0]} />
    </Canvas>
  );
}
