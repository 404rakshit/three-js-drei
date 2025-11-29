import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Stars, Cloud, CameraShake } from "@react-three/drei";
import * as THREE from "three";
import RocketModel from "./Rocket"; // The component you generated in Phase 2

export default function Experience() {
  const rocketRef = useRef<THREE.Group>(null);
  //   const cameraRef = useRef<THREE.Group>(null);

  const [launched] = useState(false);
  const [velocity, setVelocity] = useState(400);

  // The Physics Loop
  useFrame((state, delta) => {
    if (!rocketRef.current) return;

    if (launched) {
      // 1. Acceleration Math
      // Slowly increase velocity (simulating thrust vs gravity)
      const newVelocity = velocity + delta * 2; // Adjust '2' for thrust power
      setVelocity(newVelocity);

      // 2. Move Rocket
      rocketRef.current.position.y += newVelocity * delta;

      // 3. Move Camera (Track the rocket)
      // We start following only after it clears the tower (e.g., y > 20)
      if (rocketRef.current.position.y > 10) {
        state.camera.position.y = rocketRef.current.position.y + 10;
        state.camera.lookAt(rocketRef.current.position);
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={2} />

      {/* Background Environment */}
      <Stars radius={100} depth={50} count={5000} factor={4} fade speed={1} />

      {/* The Rocket Group */}
      <group ref={rocketRef}>
        <RocketModel />

        {/* Launch Effects attached to the rocket */}
        {launched && (
          <group position={[0, -5, 0]}>
            {/* Simple particle simulation using Clouds or Sprites */}
            <Cloud
              opacity={0.5}
              speed={0.4}
              //   width={10}
              //   depth={1.5}
              segments={20}
              color="#888888"
            />
          </group>
        )}
      </group>

      {/* Ground/Launchpad */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Screen Shake - intensifies during launch */}
      <CameraShake
        maxYaw={0.05}
        maxPitch={0.05}
        maxRoll={0.05}
        yawFrequency={launched ? 2 : 0}
        pitchFrequency={launched ? 2 : 0}
        intensity={launched ? 1 : 0}
      />

      {/* UI Overlay to Trigger Launch */}
      {/* <html>
        <div className="absolute bottom-10 left-10 text-white">
          {!launched && (
            <button
              className="bg-red-600 px-8 py-4 rounded font-bold text-xl hover:bg-red-700 transition"
              onClick={() => setLaunched(true)}
            >
              INITIATE LAUNCH
            </button>
          )}
        </div>
      </html> */}
    </>
  );
}
