"use client";
import { Component, useEffect, useState, type ReactNode } from "react";

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch { return false; }
}

class Boundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

/** Shows `fallback` while a lazy 3D scene loads, and keeps it if WebGL is missing or fails. */
export function WebGLGate({ fallback, children }: { fallback: ReactNode; children: (events: { onReady: () => void; onLost: () => void }) => ReactNode }) {
  const [state, setState] = useState<"checking" | "loading" | "ready" | "failed">("checking");
  useEffect(() => setState(supportsWebGL() ? "loading" : "failed"), []);
  const fail = () => setState("failed");
  return (
    <div className="relative size-full" data-webgl={state}>
      {state !== "ready" && <div className="absolute inset-0">{fallback}</div>}
      {(state === "loading" || state === "ready") && (
        <Boundary onError={fail}>
          <div className="absolute inset-0 transition-opacity duration-500" style={{ opacity: state === "ready" ? 1 : 0 }}>
            {children({ onReady: () => setState((s) => (s === "failed" ? s : "ready")), onLost: fail })}
          </div>
        </Boundary>
      )}
    </div>
  );
}
