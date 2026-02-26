"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function Headphones() {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(clock.elapsedTime * 0.5) * 0.3;
      group.current.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.1;
    }
  });

  return (
    <group ref={group}>
      {/* Headband */}
      <mesh position={[0, 1.2, 0]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[1, 0.08, 16, 32, Math.PI]} />
        <meshStandardMaterial color="#111" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Left ear cup */}
      <group position={[-1, 0.2, 0]}>
        <mesh>
          <cylinderGeometry args={[0.5, 0.5, 0.25, 32]} />
          <meshStandardMaterial color="#0a0a0a" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.13]}>
          <cylinderGeometry args={[0.42, 0.42, 0.02, 32]} />
          <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.5} metalness={1} roughness={0} />
        </mesh>
      </group>
      {/* Right ear cup */}
      <group position={[1, 0.2, 0]}>
        <mesh>
          <cylinderGeometry args={[0.5, 0.5, 0.25, 32]} />
          <meshStandardMaterial color="#0a0a0a" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.13]}>
          <cylinderGeometry args={[0.42, 0.42, 0.02, 32]} />
          <meshStandardMaterial color="#B026FF" emissive="#B026FF" emissiveIntensity={0.5} metalness={1} roughness={0} />
        </mesh>
      </group>
      {/* Neon ring accents */}
      <mesh position={[-1, 0.2, 0]}>
        <torusGeometry args={[0.52, 0.015, 16, 64]} />
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={2} />
      </mesh>
      <mesh position={[1, 0.2, 0]}>
        <torusGeometry args={[0.52, 0.015, 16, 64]} />
        <meshStandardMaterial color="#B026FF" emissive="#B026FF" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const count = 200;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#00F0FF" transparent opacity={0.6} />
    </points>
  );
}

export default function Hero3D() {
  return (
    <div className="w-full h-screen">
      <Canvas camera={{ position: [0, 0.5, 4], fov: 45 }}>
        <ambientLight intensity={0.2} />
        <pointLight position={[3, 3, 3]} intensity={1} color="#00F0FF" />
        <pointLight position={[-3, 2, -2]} intensity={0.8} color="#B026FF" />
        <Headphones />
        <Particles />
      </Canvas>
    </div>
  );
}
