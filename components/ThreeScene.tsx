
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, ThreeElements } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Fix for JSX.IntrinsicElements errors for Three.js elements
// We explicitly define the missing intrinsic elements (group, ambientLight, pointLight) 
// in the global JSX namespace to ensure they are recognized by the TypeScript compiler.
declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {
      group: any;
      ambientLight: any;
      pointLight: any;
    }
  }
  namespace React {
    namespace JSX {
      interface IntrinsicElements extends ThreeElements {
        group: any;
        ambientLight: any;
        pointLight: any;
      }
    }
  }
}

const ParticleField = () => {
  const points = useMemo(() => {
    const p = new Float32Array(300 * 3);
    for (let i = 0; i < 300; i++) {
      p[i * 3] = (Math.random() - 0.5) * 10;
      p[i * 3 + 1] = (Math.random() - 0.5) * 10;
      p[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return p;
  }, []);

  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <Points ref={ref} positions={points} stride={3}>
      <PointMaterial
        transparent
        color="#1d4ed8"
        size={0.05}
        sizeAttenuation={true}
        depthWrite={false}
      />
    </Points>
  );
};

const FloatingShapes = () => {
  return (
    <group>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <Sphere args={[1, 64, 64]} position={[-2, 1, -2]}>
          <MeshDistortMaterial
            color="#93c5fd"
            speed={3}
            distort={0.4}
            transparent
            opacity={0.3}
          />
        </Sphere>
      </Float>
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <Sphere args={[0.5, 32, 32]} position={[3, -1, -1]}>
          <MeshDistortMaterial
            color="#3b82f6"
            speed={4}
            distort={0.3}
            transparent
            opacity={0.2}
          />
        </Sphere>
      </Float>
    </group>
  );
};

const ThreeScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <ParticleField />
        <FloatingShapes />
      </Canvas>
    </div>
  );
};

export default ThreeScene;
