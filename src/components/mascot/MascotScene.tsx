"use client";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, Sparkles } from "@react-three/drei";
import type { MutableRefObject } from "react";
import { Cupcake } from "./Cupcake";
import type { Rig } from "./types";

export default function MascotScene({ rig, still, onReady, onLost }: { rig: MutableRefObject<Rig>; still: boolean; onReady: () => void; onLost: () => void }) {
  return (
    <Canvas aria-hidden dpr={[1, 1.6]} camera={{ position: [0, 0.25, 9], fov: 28 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      resize={{ offsetSize: true, scroll: false }} eventSource={typeof document !== "undefined" ? document.body : undefined} eventPrefix="client" style={{ pointerEvents: "none" }}
      onCreated={({ gl }) => { gl.domElement.addEventListener("webglcontextlost", onLost, { once: true }); requestAnimationFrame(onReady); }}>
      <hemisphereLight args={["#fff5ee", "#c9808f", 0.75]} />
      <directionalLight position={[-3, 5, 5]} intensity={1.7} color="#fff1de" />
      <directionalLight position={[4, 2, -3]} intensity={1.4} color="#ff9fbc" />
      <Environment resolution={128}>
        <Lightformer position={[0, 3, 4]} scale={[6, 2, 1]} intensity={1.2} />
        <Lightformer position={[-4, 0, 2]} scale={[2, 5, 1]} intensity={0.6} color="#ffd6e0" />
      </Environment>
      <Cupcake rig={rig} still={still} />
      {!still && <Sparkles count={36} scale={[4.4, 4.4, 2]} size={5} speed={0.4} color="#f2a93b" />}
      <ContactShadows position={[0, -1.86, 0]} opacity={0.35} scale={6} blur={2.4} far={2} color="#6b2d2d" />
    </Canvas>
  );
}
