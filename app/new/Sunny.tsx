"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sky } from "@react-three/drei";
import * as THREE from "three";
import { useRef, useEffect } from "react";
import Scene from "./Scene";

// 1. Create a dedicated Player Component
function Player() {
  const playerRef = useRef<THREE.Mesh>(null);

  // A ref to store the current keys pressed (avoids re-renders)
  const keysPressed = useRef<{ [key: string]: boolean }>({});

  // Setup Event Listeners for Keyboard
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) =>
      (keysPressed.current[e.key.toLowerCase()] = true);
    const handleKeyUp = (e: KeyboardEvent) =>
      (keysPressed.current[e.key.toLowerCase()] = false);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  // The Game Loop: Runs 60 times a second
  useFrame((state, delta) => {
    if (!playerRef.current) return;

    // Movement speed (Units per second)
    const speed = 10;

    // Calculate distance to move this frame
    const moveDistance = speed * delta;

    // Check keys and update position directly
    if (keysPressed.current["w"] || keysPressed.current["arrowup"]) {
      playerRef.current.position.z -= moveDistance;
    }
    if (keysPressed.current["s"] || keysPressed.current["arrowdown"]) {
      playerRef.current.position.z += moveDistance;
    }
    if (keysPressed.current["a"] || keysPressed.current["arrowleft"]) {
      playerRef.current.position.x -= moveDistance;
    }
    if (keysPressed.current["d"] || keysPressed.current["arrowright"]) {
      playerRef.current.position.x += moveDistance;
    }

    state.camera.position

    
  });

  return (
    <mesh ref={playerRef} position={[0, 2, 0]} castShadow>
      <boxGeometry args={[2, 4, 2]} />
      <meshStandardMaterial color="red" />
    </mesh>
  );
}

// 2. Main Scene Wrapper
export default function SunnyFieldScene() {
  return (
    <div style={{ height: "100vh", width: "100vw" }}>
      <Canvas
        camera={{ position: [0, 2, 20], fov: 50 }}
        shadows
        // onCreated={({ scene }) => {
        //   scene.background = new THREE.Color("#87CEEB");
        //   scene.fog = new THREE.Fog("#87CEEB", 10, 50);
        // }}
      >
        <ambientLight intensity={0.4} color="#ffffff" />
        <directionalLight
          color="#ffffcc"
          intensity={2}
          position={[10, 20, 10]}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <Sky sunPosition={[10, 20, 10]} turbidity={0.1} rayleigh={0.5} />

        {/* Ground */}
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0, 0]}
          receiveShadow
        >
          <planeGeometry args={[100, 100]} />
          <meshStandardMaterial color="#4f8f00" roughness={0.8} />
        </mesh>

        {/* 3. Insert our new Player Component here */}
        <Player />

        <OrbitControls maxPolarAngle={Math.PI / 2} />
      </Canvas>
    </div>
  );
}
