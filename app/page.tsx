// src/app/page.tsx
"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Experience from "@/components/Experience";
import SunnyFieldScene from "./new/Sunny";

export default function Home() {
  return <SunnyFieldScene />;

  return (
    <div className="h-screen w-full bg-black">
      <Canvas camera={{ position: [90, 10, 190], fov: 15 }}>
        <Experience />
        {/* Helper controls for debugging */}
        <OrbitControls />
      </Canvas>
      <div className="bg-amber-100 absolute top-2 left-2">
        <button className="py-2 px-3 bg-blue-600 font-semibold cursor-pointer">
          Launch
        </button>
      </div>
    </div>
  );
}
