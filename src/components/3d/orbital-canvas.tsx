"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function makeOrbitalGeometry() {
  const geometry = new THREE.IcosahedronGeometry(1.15, 4);
  const positions = geometry.attributes.position;
  const vertex = new THREE.Vector3();
  for (let index = 0; index < positions.count; index += 1) {
    vertex.fromBufferAttribute(positions, index).normalize();
    const ridge = Math.sin(vertex.x * 9 + vertex.z * 6) * Math.cos(vertex.y * 8 - vertex.x * 3);
    const swell = Math.sin(vertex.y * 16 + vertex.z * 5) * 0.35;
    const radius = 1 + ridge * 0.018 + swell * 0.009;
    positions.setXYZ(index, vertex.x * radius * 1.15, vertex.y * radius * 1.15, vertex.z * radius * 1.15);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function DustField() {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const values = new Float32Array(3 * 240);
    let seed = 931;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let index = 0; index < 240; index += 1) {
      values[index * 3] = (random() - 0.5) * 5.8;
      values[index * 3 + 1] = (random() - 0.5) * 5.4;
      values[index * 3 + 2] = (random() - 0.5) * 3.5;
    }
    return values;
  }, []);
  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += delta * 0.009;
  });
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#c9c5ff" size={0.012} sizeAttenuation transparent opacity={0.64} depthWrite={false} />
    </points>
  );
}

function OrbitalCore() {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const geometry = useMemo(makeOrbitalGeometry, []);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.055;
    if (shell.current) shell.current.rotation.y -= delta * 0.025;
  });

  return (
    <group ref={group}>
      <mesh geometry={geometry}>
        <meshStandardMaterial color="#8170de" roughness={0.43} metalness={0.46} emissive="#291f64" emissiveIntensity={0.18} />
      </mesh>
      <mesh ref={shell} geometry={geometry} scale={1.006}>
        <meshBasicMaterial color="#c2baff" wireframe transparent opacity={0.14} depthWrite={false} />
      </mesh>
      <mesh rotation={[0.91, 0.12, -0.22]}>
        <torusGeometry args={[1.64, 0.008, 6, 180]} />
        <meshBasicMaterial color="#82efff" transparent opacity={0.77} />
      </mesh>
      <mesh rotation={[1.27, -0.28, 0.51]}>
        <torusGeometry args={[1.92, 0.004, 5, 180]} />
        <meshBasicMaterial color="#d7aaff" transparent opacity={0.44} />
      </mesh>
      <mesh rotation={[0.25, 0.22, 0.95]}>
        <torusGeometry args={[1.43, 0.005, 5, 160]} />
        <meshBasicMaterial color="#b6ff75" transparent opacity={0.48} />
      </mesh>
      <pointLight position={[2.4, 1.8, 3]} color="#9f8aff" intensity={7} distance={8} />
      <pointLight position={[-2.6, -1.2, -2]} color="#4de5ff" intensity={5} distance={7} />
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} color="#e1e4ff" />
      <OrbitalCore />
      <DustField />
    </>
  );
}

export default function OrbitalCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.4], fov: 40 }}
      dpr={[1, 1.4]}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      aria-hidden="true"
    >
      <Scene />
    </Canvas>
  );
}
