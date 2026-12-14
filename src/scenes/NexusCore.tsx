import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function NexusCore() {
  const group = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Mesh[]>([]);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.15;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;

    rings.current.forEach((ring, i) => {
      if (ring) {
        ring.rotation.z = state.clock.elapsedTime * (0.2 + i * 0.05);
        ring.rotation.x = Math.sin(state.clock.elapsedTime * 0.3 + i) * 0.2;
      }
    });
  });

  return (
    <group ref={group}>
      {/* Inner core */}
      <mesh>
        <sphereGeometry args={[0.6, 64, 64]} />
        <meshPhysicalMaterial
          color="#B5FF45"
          emissive="#B5FF45"
          emissiveIntensity={0.6}
          roughness={0.1}
          metalness={0.3}
          transmission={0.4}
          thickness={0.5}
        />
      </mesh>

      {/* Metallic shells */}
      <mesh>
        <icosahedronGeometry args={[1.2, 1]} />
        <meshStandardMaterial
          color="#A2ABB5"
          metalness={0.9}
          roughness={0.25}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Rings */}
      {[1.8, 2.4, 3.1].map((radius, i) => (
        <mesh
          key={i}
          ref={(el) => { if (el) rings.current[i] = el; }}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[radius, 0.03, 16, 100]} />
          <meshStandardMaterial
            color="#A2ABB5"
            metalness={1}
            roughness={0.15}
          />
        </mesh>
      ))}

      {/* Outer stabilizers */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={`stab-${i}`} position={[Math.cos(i * Math.PI / 2) * 2.2, Math.sin(i * Math.PI / 2) * 2.2, 0]}>
          <boxGeometry args={[0.15, 0.8, 0.15]} />
          <meshStandardMaterial color="#111318" metalness={0.8} roughness={0.4} />
        </mesh>
      ))}

      {/* Internal lights */}
      <pointLight position={[0, 0, 0]} intensity={2} color="#B5FF45" distance={4} />
    </group>
  );
}
