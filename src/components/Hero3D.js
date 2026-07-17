'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, MeshDistortMaterial } from '@react-three/drei';
import { useRef } from 'react';

function GlowingSphere() {
  const meshRef = useRef();
  const sphereRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.08;
      meshRef.current.rotation.y = time * 0.12;
    }
    if (sphereRef.current) {
      sphereRef.current.rotation.y = -time * 0.05;
    }
  });

  return (
    <group>
      {/* Morphing Outer Wireframe Sphere */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <MeshDistortMaterial
          color="#00E5FF"
          attach="material"
          distort={0.4}
          speed={1.5}
          roughness={0.1}
          metalness={0.9}
          wireframe
        />
      </mesh>

      {/* Solid inner core glowing globe */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshStandardMaterial
          color="#8A2BE2"
          roughness={0.3}
          metalness={0.7}
          emissive="#8A2BE2"
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="w-full h-[320px] md:h-[480px] cursor-grab active:cursor-grabbing relative select-none">
      {/* Glow shadow projection */}
      <div className="absolute inset-0 bg-primary/5 rounded-full filter blur-[80px] pointer-events-none scale-75 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      
      <Canvas camera={{ position: [0, 0, 4], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 2, 2]} intensity={1.5} color="#FFFFFF" />
        <pointLight position={[10, 10, 10]} color="#00E5FF" intensity={2} />
        <pointLight position={[-10, -10, -10]} color="#8A2BE2" intensity={2.5} />
        <pointLight position={[0, -5, 0]} color="#00FFC8" intensity={1.5} />
        
        <GlowingSphere />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  );
}
