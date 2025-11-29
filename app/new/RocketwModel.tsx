"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

export default function RocketWModel() {
  const rocketRef = useRef<THREE.Group>(null);
  const [launched, setLaunched] = useState(false);

  // 1. Load the GLB file
  // Ensure 'rocket.glb' is inside your /public folder
  const { scene } = useGLTF("/at-vehicle.glb");

  useFrame((state, delta) => {
    if (launched && rocketRef.current) {
      // Logic stays the same
      rocketRef.current.position.y += 7 * delta;

      state.camera.position.y = rocketRef.current.position.y + 20;
      state.camera.lookAt(rocketRef.current.position);
    }
  });

  return (
    // <group
    //   ref={rocketRef}
    //   position={[0, 0, 0]}
    //   onClick={(e) => {
    //     e.stopPropagation();
    //     setLaunched(true);
    //   }}
    // >
    //   {/* 2. Render the loaded model */}
    //   {/* You might need to adjust scale/rotation depending on the model source */}
    //   <primitive object={scene} scale={1} rotation={[0, 1, 0]} />
    // </group>
    <group ref={rocketRef} onClick={() => setLaunched(true)}>
      {/* Rotation is [X, Y, Z] in Radians.
       Math.PI / 2  = 90 degrees
       -Math.PI / 2 = -90 degrees
    */}
      <primitive
        object={scene}
        scale={1}
        position={[0, 12, 0]}
        // Example: Rotate -90 degrees on X to make it stand up
        rotation={[-Math.PI / 2, 0, 0]}
      />
    </group>
  );
}

// 3. Preload the model for better performance
useGLTF.preload("/at-vehicle.glb");
