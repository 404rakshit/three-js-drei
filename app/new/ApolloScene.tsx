"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import RocketWModel from "./RocketwModel";

// // 1. The Intelligent Rocket Component
// function RocketLogic() {
//   const rocketRef = useRef<THREE.Mesh>(null);
//   const [launched, setLaunched] = useState(false);

//   useFrame((state, delta) => {
//     if (launched && rocketRef.current) {
//       // MOVE THE ROCKET
//       rocketRef.current.position.y += 7 * delta; // Speed = 7

//       // MOVE THE CAMERA
//       // Smoothly follow the rocket
//       // state.camera.position.y = rocketRef.current.position.y + 10;
//       state.camera.lookAt(rocketRef.current.position);
//     }
//   });

//   return (
//     <mesh
//       ref={rocketRef}
//       position={[0, 3, 0]}
//       onClick={() => setLaunched(true)} // CLICK TO START
//     >
//       {/* Simple Shape: Cylinder */}
//       <cylinderGeometry args={[0.5, 1, 5, 32]} />
//       <meshStandardMaterial color={launched ? "red" : "white"} />
//     </mesh>
//   );
// }

function RocketLogic() {
  // Ref is now a Group, not just a single Mesh
  const rocketRef = useRef<THREE.Group>(null);
  const [launched, setLaunched] = useState(false);

  useFrame((state, delta) => {
    if (launched && rocketRef.current) {
      // 1. MOVE THE ROCKET
      rocketRef.current.position.y += 7 * delta;

      // 2. MOVE THE CAMERA (Simple follow logic)
      // We look at the rocket
      state.camera.lookAt(rocketRef.current.position);
      // Optional: Smoothly interpolate camera position to follow
      state.camera.position.lerp(
        new THREE.Vector3(
          state.camera.position.x,
          rocketRef.current.position.y + 5,
          state.camera.position.z
        ),
        0.1
      );
    }
  });

  return (
    <group
      ref={rocketRef}
      position={[0, 2.4, 0]}
      onClick={(e) => {
        e.stopPropagation(); // Prevent clicking through to background
        setLaunched(true);
      }}
    >
      {/* --- 1. NOSE CONE --- */}
      <mesh position={[0, 2.5, 0]}>
        <coneGeometry args={[0.5, 1, 32]} />
        <meshStandardMaterial color="crimson" roughness={0.3} />
      </mesh>

      {/* --- 2. MAIN BODY (Fuselage) --- */}
      <mesh position={[0, 0, 0]}>
        {/* RadiusTop, RadiusBottom, Height, RadialSegments */}
        <cylinderGeometry args={[0.5, 0.5, 4, 32]} />
        <meshStandardMaterial color="white" metalness={0.1} />
      </mesh>

      {/* --- 3. WINDOW (Detail) --- */}
      <mesh position={[0, 1, 0.45]}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshStandardMaterial color="skyblue" roughness={0.1} metalness={0.8} />
      </mesh>
      {/* Window Frame */}
      <mesh position={[0, 1, 0.43]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.2, 0.05, 16, 32]} />
        <meshStandardMaterial color="grey" />
      </mesh>

      {/* --- 4. ENGINE NOZZLE --- */}
      <mesh position={[0, -2.25, 0]}>
        {/* Tapered cylinder: Top 0.4, Bottom 0.6 */}
        <cylinderGeometry args={[0.4, 0.6, 0.5, 32]} />
        <meshStandardMaterial color="#333" />
      </mesh>

      {/* --- 5. FINS --- */}
      {/* We create a sub-group for fins to organize them */}
      <group position={[0, -1.5, 0]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh
            key={i}
            rotation={[0, (i * Math.PI) / 2, 0]} // Rotate 0, 90, 180, 270 degrees
            position={[0, 0, 0]} // Pivot point
          >
            {/* Offset the box geometry so it sticks out from the center */}
            <group position={[0.6, -0.5, 0]}>
              <mesh>
                {/* Create a fin shape using a flattened box */}
                <boxGeometry args={[0.8, 1.2, 0.1]} />
                <meshStandardMaterial color="crimson" />
              </mesh>
            </group>
          </mesh>
        ))}
      </group>

      {/* --- 6. EXHAUST FLAME (Only visible when launched) --- */}
      {launched && (
        <mesh position={[0, -3, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.3, 1.5, 16]} />
          <meshBasicMaterial color="orange" />
        </mesh>
      )}
    </group>
  );
}
// 2. The Main Scene
export default function ApolloScene() {
  return (
    <div style={{ height: "100vh", background: "black" }}>
      <Canvas camera={{ position: [0, 10, 30] }}>
        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={2} />

        {/* Background Stars */}
        <Stars />

        {/* The Rocket */}
        {/* <RocketLogic /> */}
        <RocketWModel />

        {/* The Ground */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[100, 100]} />
          {/* <meshStandardMaterial color="#333" /> */}
          <meshStandardMaterial side={THREE.DoubleSide} color="hotpink" />
        </mesh>

        {/* Controls - We disable them if we launch so they don't fight the camera */}
        <OrbitControls />
      </Canvas>
    </div>
  );
}
