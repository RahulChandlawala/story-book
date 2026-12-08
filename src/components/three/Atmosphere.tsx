"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useCanRender3D } from "@/hooks/useCanRender3D";
import { useActiveMood } from "./useActiveMood";

// Three.js is fetched only on capable devices, once the page is idle.
const AtmosphereCanvas = dynamic(() => import("./AtmosphereCanvas"), { ssr: false });

/**
 * A layer of air and light over the dark sections: dust, rain, embers or
 * fireflies, depending on the part of the story in view. Purely decorative.
 * It renders nothing on the server, under reduced motion, on data saver,
 * or without WebGL, and it stops drawing over the light pages.
 */
export function Atmosphere() {
  const canRender = useCanRender3D();
  const mood = useActiveMood();
  const [ready, setReady] = useState(false);
  const [running, setRunning] = useState(true);

  // Wait for the page to settle so 3D never competes with first paint.
  useEffect(() => {
    if (!canRender) return;
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setReady(true), { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(id);
  }, [canRender]);

  // A mood coming into view wakes the render loop.
  if (mood && !running) setRunning(true);

  if (!canRender || !ready) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30">
      <AtmosphereCanvas mood={mood} running={running} onIdle={() => setRunning(false)} />
    </div>
  );
}
