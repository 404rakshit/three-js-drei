"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { OrbitControls, Sphere } from "@react-three/drei";

// --- CONFIGURATION ---
const COLS = 20; // Width segments
const ROWS = 20; // Height segments
const DAMPING = 0.98; // Air resistance (lower = more drag)
const SPACING = 0.25; // Distance between nodes
const MANNEQUIN_RADIUS = 2; // Radius of the collision sphere

// --- TYPES ---
type Particle = {
  pos: THREE.Vector3;
  oldPos: THREE.Vector3;
  originalPos: THREE.Vector3;
  pinned: boolean; // If true, the particle won't move (like holding the cloth)
};

const Cloth = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  // 1. Initialize Particles
  // We use useMemo so we don't recreate the grid on every render
  const particles = useMemo(() => {
    const p: Particle[] = [];
    for (let y = 0; y <= ROWS; y++) {
      for (let x = 0; x <= COLS; x++) {
        // Center the cloth above the mannequin
        const xPos = (x - COLS / 2) * SPACING;
        const yPos = 6 - y * SPACING; // Start 6 units up
        const zPos = 0;

        const pos = new THREE.Vector3(xPos, yPos, zPos);

        // Pin the top row so the cloth hangs instead of falling endlessly
        // OR pin only the center to make it look like a cape
        const isPinned = y === 0;

        p.push({
          pos: pos.clone(),
          oldPos: pos.clone(),
          originalPos: pos.clone(),
          pinned: isPinned,
        });
      }
    }
    return p;
  }, []);

  // 2. Setup Geometry
  // We create a buffer geometry to hold the positions
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(1, 1, COLS, ROWS);
    // We will manually update the position attribute every frame
    return geo;
  }, []);

  // Helper: Pulls two particles together or pushes them apart
  const resolveConstraint = (
    p1: Particle,
    p2: Particle,
    targetDist: number
  ) => {
    const diff = p1.pos.clone().sub(p2.pos);
    const dist = diff.length();

    if (dist === 0) return; // Prevent division by zero

    const correction = diff.multiplyScalar((1 - targetDist / dist) * 0.5);

    if (!p1.pinned) p1.pos.sub(correction);
    if (!p2.pinned) p2.pos.add(correction);
  };

  // 3. The Physics Loop
  useFrame((state, delta) => {
    // Clamp delta to prevent explosion on tab switch
    const dt = Math.min(delta, 0.03);

    // A. INTEGRATION (Move points based on velocity)
    particles.forEach((p) => {
      if (p.pinned) return;

      // Velocity = Current Position - Old Position
      const velocity = p.pos.clone().sub(p.oldPos).multiplyScalar(DAMPING);

      p.oldPos.copy(p.pos); // Save current as old

      // Add Gravity
      const gravity = new THREE.Vector3(0, -9.8 * dt * dt, 0);

      // New Position = Current + Velocity + Gravity
      p.pos.add(velocity).add(gravity);
    });

    // B. CONSTRAINTS (Keep particles a fixed distance apart)
    // We run this multiple times to make the cloth "stiffer"
    const iterations = 5;
    for (let i = 0; i < iterations; i++) {
      // 1. Structural Constraints (The grid connections)
      for (let y = 0; y <= ROWS; y++) {
        for (let x = 0; x <= COLS; x++) {
          const idx = y * (COLS + 1) + x;

          // Constrain to right neighbor
          if (x < COLS)
            resolveConstraint(particles[idx], particles[idx + 1], SPACING);
          // Constrain to bottom neighbor
          if (y < ROWS)
            resolveConstraint(
              particles[idx],
              particles[idx + COLS + 1],
              SPACING
            );
        }
      }

      // 2. Collision Constraint (The Mannequin)
      // We assume the mannequin head is at (0, 0, 0)
      const center = new THREE.Vector3(0, 0, 0);
      particles.forEach((p) => {
        const dist = p.pos.distanceTo(center);
        // If particle is inside the sphere, push it out
        if (dist < MANNEQUIN_RADIUS + 0.1) {
          // 0.1 is padding
          const direction = p.pos.clone().sub(center).normalize();
          p.pos.copy(
            center.clone().add(direction.multiplyScalar(MANNEQUIN_RADIUS + 0.1))
          );
        }
      });
    }

    // C. UPDATE VISUALS
    // Map particle positions back to the Three.js geometry
    const positions = meshRef.current!.geometry.attributes.position;
    for (let i = 0; i < particles.length; i++) {
      positions.setXYZ(
        i,
        particles[i].pos.x,
        particles[i].pos.y,
        particles[i].pos.z
      );
    }
    positions.needsUpdate = true;
    meshRef.current!.geometry.computeVertexNormals(); // Re-calculate lighting
  });

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshStandardMaterial
        color="#ff6b6b"
        side={THREE.DoubleSide}
        wireframe={false}
      />
    </mesh>
  );
};

// --- MAIN COMPONENT ---
export default function ClothSim() {
  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <Canvas camera={{ position: [5, 5, 10] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />

        {/* This Sphere represents the Mannequin Head */}
        <Sphere args={[MANNEQUIN_RADIUS, 32, 32]} position={[0, 0, 0]}>
          <meshStandardMaterial color="blue" />
        </Sphere>

        <Cloth />

        <OrbitControls />
        <gridHelper args={[20, 20]} position={[0, -4, 0]} />
      </Canvas>
    </div>
  );
}
