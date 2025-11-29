"use client";

import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";

export default function Rocket() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const rocketRef = useRef<any>(null);
  const [launched, setLaunched] = useState(false);

  // This runs 60 times per second
//   useFrame((state, delta) => {
//     // Check if user clicked launch
//     if (launched && rocketRef.current) {
//       // Move up!
//       // We multiply by 'delta' (time since last frame)
//       // to make it smooth on slow and fast computers.
//       rocketRef.current.position.y += 5 * delta;
//     }
//   });

  useFrame((state, delta) => {
  if (launched && rocketRef.current) {
    // 1. Move Rocket
    rocketRef.current.position.y += 5 * delta;

    // 2. Move Camera
    // We want the camera to be at the same height (y) as the rocket
    // But we keep the camera's original X and Z distance so we don't zoom inside it.
    state.camera.position.y = rocketRef.current.position.y + 5;
    
    // 3. Look at the rocket
    state.camera.lookAt(rocketRef.current.position);
  }
});

  return (
    <mesh
      ref={rocketRef}
      position={[0, 2, 0]}
      onClick={() => setLaunched(true)} // Click rocket to launch
    >
      <cylinderGeometry args={[0.5, 1, 4]} />
      <meshStandardMaterial color={launched ? "orange" : "white"} />
    </mesh>
  );
}
