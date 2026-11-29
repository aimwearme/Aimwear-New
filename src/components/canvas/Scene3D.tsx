"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";

interface Scene3DProps {
  className?: string;
  children?: React.ReactNode;
}

/**
 * Scene3D Skeleton
 * - Lazy-loaded, client-only React Three Fiber canvas
 * - Infrastructure placeholder for future 3D product/garment moments
 * - Preserves performance budget until 3D layers are explicitly requested
 */
export function Scene3D({ className, children }: Scene3DProps) {
  return (
    <div className={className || "h-full w-full"}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          {children}
        </Suspense>
      </Canvas>
    </div>
  );
}

export default Scene3D;

