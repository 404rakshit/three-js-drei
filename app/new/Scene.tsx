"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
// import { useRef } from "react";
import Rocket from "./RocketScene";

export default function Scene() {
  // Create the "string" to tie to the rocket
  // const rocketRef = useRef(null);

  return (
    <div style={{ height: "100vh", width: "100vw", background: "black" }}>
      <Canvas camera={{ position: [0, 10, 20] }}>
        {/* 1. LIGHTS */}
        {/* Ambient: General brightness so shadows aren't pitch black */}
        <ambientLight intensity={0.5} />
        {/* Directional: Like the sun, casts shadows */}
        <directionalLight position={[10, 10, 5]} intensity={1} />

        {/* 2. A FLOOR (Reference point) */}
        {/* Rotation -90 degrees on X to make it flat on the ground */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[5, 5]} />
          <meshStandardMaterial color="gray" />
        </mesh>

        {/* A cylinder: Top Radius, Bottom Radius, Height */}
        {/* <mesh ref={rocketRef} position={[0, 1, 0]}>
          <cylinderGeometry args={[1.5, 4, 4]} />
          <meshStandardMaterial color="blue" />
        </mesh> */}

        <Rocket />

        {/* 3. CONTROLS */}
        <OrbitControls />
      </Canvas>
    </div>
  );
}
