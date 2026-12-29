"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import type { OrbitalRigState } from "./sphere-rig";

type PersistentSphereCanvasProps = {
  rigRef: MutableRefObject<OrbitalRigState>;
  isMobile: boolean;
  onContextLost: () => void;
};

const FRESNEL_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRESNEL_FRAGMENT = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uIntensity;
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.75);
    float wave = 0.5 + 0.5 * sin(uTime * 0.65 + normal.y * 3.0 + normal.x * 2.0);
    vec3 color = mix(uColorA, uColorB, wave * 0.72 + fresnel * 0.28);
    gl_FragColor = vec4(color, fresnel * 0.72 * uIntensity);
  }
`;

function makeSculptedSphereGeometry() {
  const geometry = new THREE.SphereGeometry(1.16, 48, 36);
  const positions = geometry.attributes.position;
  const vertex = new THREE.Vector3();

  for (let i = 0; i < positions.count; i += 1) {
    vertex.fromBufferAttribute(positions, i).normalize();
    const ridge =
      Math.sin(vertex.x * 8.2 + vertex.z * 5.4) *
      Math.cos(vertex.y * 7.6 - vertex.x * 2.8);
    const swell = Math.sin(vertex.y * 14.0 + vertex.z * 4.5) * 0.4;
    const radius = 1 + ridge * 0.022 + swell * 0.01;
    positions.setXYZ(
      i,
      vertex.x * radius * 1.16,
      vertex.y * radius * 1.16,
      vertex.z * radius * 1.16,
    );
  }

  geometry.computeVertexNormals();
  return geometry;
}

function CosmicDust({
  rigRef,
  isMobile,
}: {
  rigRef: MutableRefObject<OrbitalRigState>;
  isMobile: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = isMobile ? 80 : 180;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const violet = new THREE.Color("#815CFF");
    const blue = new THREE.Color("#36A8FF");
    const white = new THREE.Color("#E8EEFF");
    let seed = 4219;

    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i += 1) {
      pos[i * 3] = (rand() - 0.5) * 11.5;
      pos[i * 3 + 1] = (rand() - 0.5) * 7.2;
      pos[i * 3 + 2] = (rand() - 0.5) * 5.2 - 0.8;

      const pick = rand();
      const tint = pick < 0.38 ? violet : pick < 0.72 ? blue : white;
      col[i * 3] = tint.r;
      col[i * 3 + 1] = tint.g;
      col[i * 3 + 2] = tint.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    const rig = rigRef.current;
    pointsRef.current.rotation.y += delta * 0.012;
    pointsRef.current.rotation.x = THREE.MathUtils.damp(
      pointsRef.current.rotation.x,
      rig.progress * 0.32 + rig.pointerY * 0.05,
      3.5,
      delta,
    );
    pointsRef.current.position.x = THREE.MathUtils.damp(
      pointsRef.current.position.x,
      -rig.pointerX * 0.16,
      3,
      delta,
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={isMobile ? 0.024 : 0.02}
        vertexColors
        sizeAttenuation
        transparent
        opacity={0.7}
        depthWrite={false}
      />
    </points>
  );
}

function OrbitalSphere({ rigRef }: { rigRef: MutableRefObject<OrbitalRigState> }) {
  const rootRef = useRef<THREE.Group>(null);
  const coreSpinRef = useRef<THREE.Group>(null);
  const coreMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const wireMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const ringOneRef = useRef<THREE.Group>(null);
  const ringTwoRef = useRef<THREE.Group>(null);
  const ringThreeRef = useRef<THREE.Group>(null);
  const innerPulseRef = useRef<THREE.Mesh>(null);

  const coreGeometry = useMemo(makeSculptedSphereGeometry, []);

  const fresnelMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: FRESNEL_VERTEX,
        fragmentShader: FRESNEL_FRAGMENT,
        uniforms: {
          uColorA: { value: new THREE.Color("#815CFF") },
          uColorB: { value: new THREE.Color("#36A8FF") },
          uIntensity: { value: 1.0 },
          uTime: { value: 0 },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      coreGeometry.dispose();
      fresnelMaterial.dispose();
    };
  }, [coreGeometry, fresnelMaterial]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const rig = rigRef.current;
    const elapsed = state.clock.elapsedTime;

    fresnelMaterial.uniforms.uTime.value = elapsed;
    fresnelMaterial.uniforms.uIntensity.value = THREE.MathUtils.damp(
      fresnelMaterial.uniforms.uIntensity.value,
      rig.glowIntensity,
      4,
      dt,
    );

    if (rootRef.current) {
      rootRef.current.position.x = THREE.MathUtils.damp(
        rootRef.current.position.x,
        rig.x + rig.pointerX * 0.2,
        4.2,
        dt,
      );
      rootRef.current.position.y = THREE.MathUtils.damp(
        rootRef.current.position.y,
        rig.y + Math.sin(elapsed * 0.55) * 0.065 + rig.pointerY * 0.14,
        4.2,
        dt,
      );
      rootRef.current.position.z = THREE.MathUtils.damp(
        rootRef.current.position.z,
        rig.z,
        4.2,
        dt,
      );
      const nextScale = THREE.MathUtils.damp(rootRef.current.scale.x, rig.scale, 4.2, dt);
      rootRef.current.scale.setScalar(nextScale);
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        rig.rotX + rig.pointerY * 0.18,
        4.2,
        dt,
      );
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        rig.rotY + elapsed * 0.09 + rig.pointerX * 0.26,
        3.6,
        dt,
      );
      rootRef.current.rotation.z = THREE.MathUtils.damp(
        rootRef.current.rotation.z,
        rig.rotZ,
        4.2,
        dt,
      );
    }

    if (coreSpinRef.current) {
      coreSpinRef.current.rotation.y += dt * 0.08;
    }

    if (coreMatRef.current) {
      coreMatRef.current.opacity = THREE.MathUtils.damp(
        coreMatRef.current.opacity,
        rig.coreOpacity,
        4.5,
        dt,
      );
    }

    if (wireRef.current && wireMatRef.current) {
      wireRef.current.rotation.y -= dt * 0.045;
      wireRef.current.rotation.z += dt * 0.015;
      const wireScale = 1.07 + Math.sin(elapsed * 0.9) * 0.018 + (rig.ringSpread - 1) * 0.16;
      wireRef.current.scale.setScalar(THREE.MathUtils.damp(wireRef.current.scale.x, wireScale, 4, dt));
      wireMatRef.current.opacity = THREE.MathUtils.damp(
        wireMatRef.current.opacity,
        rig.wireframeOpacity,
        4,
        dt,
      );
    }

    if (innerPulseRef.current) {
      const pulse = 0.72 + Math.sin(elapsed * 1.15) * 0.04;
      innerPulseRef.current.scale.setScalar(pulse);
    }

    const spread = rig.ringSpread;
    if (ringOneRef.current) {
      ringOneRef.current.scale.setScalar(
        THREE.MathUtils.damp(ringOneRef.current.scale.x, spread, 4, dt),
      );
      ringOneRef.current.rotation.z += dt * 0.14;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.scale.setScalar(
        THREE.MathUtils.damp(ringTwoRef.current.scale.x, 0.96 + (spread - 1) * 1.25, 4, dt),
      );
      ringTwoRef.current.rotation.z -= dt * 0.095;
    }
    if (ringThreeRef.current) {
      ringThreeRef.current.scale.setScalar(
        THREE.MathUtils.damp(ringThreeRef.current.scale.x, 1 + (spread - 1) * 0.75, 4, dt),
      );
      ringThreeRef.current.rotation.z += dt * 0.07;
    }
  });

  return (
    <group ref={rootRef} position={[1.72, 0.06, 0]} scale={1.12}>
      <group ref={coreSpinRef}>
        <mesh geometry={coreGeometry}>
          <meshPhysicalMaterial
            ref={coreMatRef}
            color="#32266F"
            emissive="#503BC0"
            emissiveIntensity={0.58}
            roughness={0.34}
            metalness={0.48}
            clearcoat={0.7}
            clearcoatRoughness={0.22}
            transparent
            opacity={0.96}
          />
        </mesh>

        {/* Inner glowing plasma core */}
        <mesh ref={innerPulseRef}>
          <sphereGeometry args={[0.92, 24, 24]} />
          <meshBasicMaterial color="#815CFF" transparent opacity={0.14} depthWrite={false} />
        </mesh>

        {/* Fresnel holographic halo */}
        <mesh material={fresnelMaterial} scale={1.06}>
          <sphereGeometry args={[1.18, 36, 36]} />
        </mesh>
      </group>

      {/* Geodesic outer wireframe shell */}
      <mesh ref={wireRef} scale={1.08}>
        <icosahedronGeometry args={[1.22, 2]} />
        <meshBasicMaterial
          ref={wireMatRef}
          color="#8F7BE8"
          wireframe
          transparent
          opacity={0.22}
          depthWrite={false}
        />
      </mesh>

      {/* Ring 1 — Electric blue primary orbit + satellite node */}
      <group ref={ringOneRef} rotation={[1.08, 0.24, -0.32]}>
        <mesh>
          <torusGeometry args={[1.66, 0.009, 8, 160]} />
          <meshBasicMaterial color="#36A8FF" transparent opacity={0.82} />
        </mesh>
        <mesh position={[1.66, 0, 0]}>
          <sphereGeometry args={[0.044, 14, 14]} />
          <meshBasicMaterial color="#80CEFF" />
        </mesh>
      </group>

      {/* Ring 2 — Violet wide orbit + node */}
      <group ref={ringTwoRef} rotation={[1.34, -0.45, 0.56]}>
        <mesh>
          <torusGeometry args={[1.98, 0.006, 8, 160]} />
          <meshBasicMaterial color="#815CFF" transparent opacity={0.58} />
        </mesh>
        <mesh position={[-1.98, 0, 0]}>
          <sphereGeometry args={[0.036, 12, 12]} />
          <meshBasicMaterial color="#B59DFF" />
        </mesh>
      </group>

      {/* Ring 3 — Tight diagonal precision orbit */}
      <group ref={ringThreeRef} rotation={[0.38, 0.52, 0.92]}>
        <mesh>
          <torusGeometry args={[1.45, 0.005, 6, 140]} />
          <meshBasicMaterial color="#C8E4FF" transparent opacity={0.44} />
        </mesh>
        <mesh position={[0, 1.45, 0]}>
          <sphereGeometry args={[0.028, 10, 10]} />
          <meshBasicMaterial color="#36A8FF" />
        </mesh>
      </group>

      {/* Atmospheric point lights following the sphere */}
      <pointLight position={[2.5, 2.0, 3.0]} color="#815CFF" intensity={11} distance={9} />
      <pointLight position={[-2.6, -1.2, 2.2]} color="#36A8FF" intensity={9} distance={9} />
    </group>
  );
}

export default function PersistentSphereCanvas({
  rigRef,
  isMobile,
  onContextLost,
}: PersistentSphereCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.6], fov: 42 }}
      dpr={isMobile ? [1, 1.05] : [1, 1.25]}
      gl={{
        alpha: true,
        antialias: false,
        powerPreference: "default",
      }}
      onCreated={({ gl }) => {
        const handleLost = (event: Event) => {
          event.preventDefault();
          onContextLost();
        };
        gl.domElement.addEventListener("webglcontextlost", handleLost, false);
      }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 5, 6]} intensity={1.35} color="#EEF3FF" />
      <directionalLight position={[-5, -2, -3]} intensity={0.7} color="#36A8FF" />
      <OrbitalSphere rigRef={rigRef} />
      <CosmicDust rigRef={rigRef} isMobile={isMobile} />
    </Canvas>
  );
}
