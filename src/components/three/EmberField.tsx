"use client";

import { Canvas } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";

/**
 * Drifting embers and gold dust over the sunset: a light, shader-based
 * particle layer. Rendering stops while the canvas is off-screen.
 */
export default function EmberField() {
  const wrapper = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapper} className="absolute inset-0">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 55 }}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        aria-hidden="true"
      >
        <Sparkles count={70} scale={[14, 7, 4]} size={5} speed={0.25} noise={0.6} color="#ffc56b" opacity={0.75} />
        <Sparkles count={40} scale={[12, 6, 3]} position={[1.5, -1, 1]} size={9} speed={0.4} noise={1} color="#ff8a3c" opacity={0.55} />
        <Sparkles count={110} scale={[16, 9, 6]} size={2} speed={0.15} noise={0.4} color="#f2e6cc" opacity={0.4} />
      </Canvas>
    </div>
  );
}
