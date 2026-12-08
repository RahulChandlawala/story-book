"use client";

import dynamic from "next/dynamic";
import { useCanRender3D } from "@/hooks/useCanRender3D";

// Three.js is loaded only on capable devices, after hydration.
const EmberField = dynamic(() => import("./EmberField"), { ssr: false });

/**
 * Optional 3D atmosphere. Renders nothing on the server, under reduced
 * motion, or where WebGL is unavailable: the painted scene stands alone.
 */
export function Atmosphere({ className }: { className?: string }) {
  const canRender = useCanRender3D();
  if (!canRender) return null;
  return (
    <div className={className} aria-hidden="true">
      <EmberField />
    </div>
  );
}
