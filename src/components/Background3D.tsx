"use client";

import { Canvas } from '@react-three/fiber';
import { Float } from '@react-three/drei';

function MonumentAbstract() {
  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[10, 15, 10]} intensity={1.5} color="#ffd1dc" />
      <directionalLight position={[-10, -10, -5]} intensity={1} color="#a1c9f2" />
      
      {/* Floating Archway */}
      <Float speed={1} rotationIntensity={0.5} floatIntensity={1}>
        <group position={[2, 0, -5]} rotation={[0, -Math.PI / 6, 0]}>
          <mesh position={[-1.5, 0, 0]}>
            <cylinderGeometry args={[0.3, 0.3, 4, 32]} />
            <meshStandardMaterial color="#ffd1dc" roughness={0.2} metalness={0.1} />
          </mesh>
          <mesh position={[1.5, 0, 0]}>
            <cylinderGeometry args={[0.3, 0.3, 4, 32]} />
            <meshStandardMaterial color="#ffd1dc" roughness={0.2} metalness={0.1} />
          </mesh>
          <mesh position={[0, 2, 0]} rotation={[0, 0, 0]}>
            <torusGeometry args={[1.5, 0.3, 32, 64, Math.PI]} />
            <meshStandardMaterial color="#ffd1dc" roughness={0.2} metalness={0.1} />
          </mesh>
        </group>
      </Float>

      {/* Floating Pillar and Dome */}
      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1.5}>
        <group position={[-4, -2, -7]} rotation={[0.2, Math.PI / 4, 0]}>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.8, 0.8, 3, 32]} />
            <meshStandardMaterial color="#ffdfba" roughness={0.3} metalness={0.2} />
          </mesh>
          <mesh position={[0, 1.5, 0]}>
            <sphereGeometry args={[0.8, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#bbf7d0" roughness={0.1} metalness={0.4} />
          </mesh>
        </group>
      </Float>

      {/* Abstract Step Monument */}
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={2}>
        <group position={[0, -3, -4]} rotation={[-0.1, Math.PI / 3, 0.1]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[3, 0.4, 3]} />
            <meshStandardMaterial color="#a1c9f2" />
          </mesh>
          <mesh position={[0, 0.4, 0]}>
            <boxGeometry args={[2, 0.4, 2]} />
            <meshStandardMaterial color="#a1c9f2" />
          </mesh>
          <mesh position={[0, 0.8, 0]}>
            <boxGeometry args={[1, 0.4, 1]} />
            <meshStandardMaterial color="#a1c9f2" />
          </mesh>
        </group>
      </Float>

      {/* Floating Sphere */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[-2, 3, -6]}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshStandardMaterial color="#fcf4a3" roughness={0.1} metalness={0.8} />
        </mesh>
      </Float>
    </>
  );
}

export default function Background3D() {
  return (
    <div className="canvas-container">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <color attach="background" args={['#020617']} />
        <MonumentAbstract />
      </Canvas>
    </div>
  );
}
