
import { useRef, useState } from "react";

import {
  Canvas,
  useFrame,
} from "@react-three/fiber";

import {
  Float,
  OrbitControls,
  RoundedBox,
  Edges,
  MeshTransmissionMaterial,
  ContactShadows,
  Environment,
  Lightformer,
} from "@react-three/drei";

import { Color, type Group } from "three";

import "../../styles/crystal-vault.css";

// ==========================================
// BUDGETBUDDY HOLO 3.0 — CRYSTAL EDITION
// Interactive 3D Crystal Vault
// ==========================================

type VaultProps = {
  balance: number;
  motion: boolean;
};

function VaultGeometry({
  balance,
  motion,
}: VaultProps) {
  const coreRef = useRef<Group>(null);

  const [hovered, setHovered] = useState(false);
  const [opened, setOpened] = useState(false);

  const crystalColor =
    balance >= 0 ? "#58bda4" : "#d99b76";

  useFrame((_, delta) => {
    if (!coreRef.current) return;

    const target = opened ? 1.12 : 1;

    const scale = motion
      ? coreRef.current.scale.x +
        (target - coreRef.current.scale.x) *
          Math.min(delta * 5, 1)
      : target;

    coreRef.current.scale.setScalar(scale);
  });

  return (
    <group>

      {/* PORCELAIN FOUNDATION */}

      <RoundedBox
        args={[3.7, 0.24, 3.7]}
        radius={0.08}
        position={[0, -1.85, 0]}
      >
        <meshStandardMaterial
          color="#e8e7df"
          metalness={0.25}
          roughness={0.25}
        />

        <Edges color="#b49a65" />
      </RoundedBox>

      {/* CHAMPAGNE GOLD PLATFORM */}

      <RoundedBox
        args={[3.25, 0.12, 3.25]}
        radius={0.05}
        position={[0, -1.67, 0]}
      >
        <meshStandardMaterial
          color="#d4b77d"
          metalness={0.85}
          roughness={0.2}
        />
      </RoundedBox>

      {/* FLOATING CRYSTAL VAULT */}

      <Float
        speed={motion ? 1.5 : 0}
        rotationIntensity={motion ? 0.12 : 0}
        floatIntensity={motion ? 0.35 : 0}
      >
        <group
          ref={coreRef}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          onClick={(event) => {
            event.stopPropagation();

            setOpened(
              (previous) => !previous,
            );
          }}
        >

          {/* TRANSPARENT CRYSTAL SHELL */}

          <RoundedBox
            args={[2.6, 2.6, 2.6]}
            radius={0.12}
            smoothness={4}
          >
            <MeshTransmissionMaterial
              color={balance >= 0 ? "#8edac0" : "#e5b28c"}
              transmission={1}
              thickness={0.65}
              roughness={0.025}
              ior={1.45}
              chromaticAberration={0.025}
              anisotropicBlur={0.02}
              samples={4}
              resolution={512}
              background={new Color("#edf3ef")}
            />

            <Edges
              color={
                hovered
                  ? "#fff1c9"
                  : "#d4b77d"
              }
              threshold={15}
            />
          </RoundedBox>

          {/* INTERNAL FINANCIAL LAYERS */}

          {Array.from({ length: 4 }).map(
            (_, index) => (
              <RoundedBox
                key={index}
                args={[1.95, 0.16, 1.95]}
                radius={0.04}
                position={[
                  0,
                  (index - 1.5) *
                    (opened ? 0.72 : 0.45),
                  0,
                ]}
              >
                <meshPhysicalMaterial
                  color={
                    index % 2 === 0
                      ? crystalColor
                      : "#d4b77d"
                  }
                  metalness={0.45}
                  roughness={0.15}
                  clearcoat={1}
                  transparent
                  opacity={0.85}
                />

                <Edges color="#f4dfad" />

              </RoundedBox>
            ),
          )}

          {/* CENTRAL CRYSTAL HEART */}

          <mesh rotation={[0.4, 0.4, 0]}>
            <octahedronGeometry
              args={[0.65, 0]}
            />

            <meshPhysicalMaterial
              color="#a4efda"
              metalness={0.35}
              roughness={0.08}
              clearcoat={1}
              emissive="#287d70"
              emissiveIntensity={
                hovered ? 0.65 : 0.15
              }
            />
          </mesh>

        </group>
      </Float>

      {/* FLOATING CRYSTAL FRAGMENTS */}

      {[
        [-2.1, 0.8, 0.2],
        [2.1, 0.4, -0.3],
        [0.5, 1.9, -0.9],
        [-1.6, -0.3, 1.4],
      ].map((position, index) => (
        <Float
          key={index}
          speed={
            motion ? 1.2 + index * 0.4 : 0
          }
          rotationIntensity={motion ? 1 : 0}
          floatIntensity={motion ? 0.7 : 0}
        >
          <mesh
            position={[
              position[0],
              position[1],
              position[2],
            ]}
            rotation={[0.3, index, 0.4]}
          >
            <octahedronGeometry
              args={[0.16 + index * 0.04, 0]}
            />

            <meshPhysicalMaterial
              color={
                index % 2 === 0
                  ? "#a7cedf"
                  : "#d4b77d"
              }
              metalness={0.5}
              roughness={0.12}
              clearcoat={1}
            />

          </mesh>
        </Float>
      ))}

    </group>
  );
}

// ==========================================
// MAIN 3D CRYSTAL ENVIRONMENT
// ==========================================

export default function CrystalVault({
  balance,
  motion,
}: VaultProps) {
  return (
    <div className="crystal-vault-scene">

      <Canvas
        camera={{
          position: [6, 4, 7],
          fov: 42,
        }}
        dpr={[1, 1.5]}
        gl={{ antialias: true }}
        fallback={
          <p>3D rendering is unavailable.</p>
        }
      >

        {/* SCENE LIGHTING */}

        <ambientLight intensity={0.8} />

        <directionalLight
          position={[5, 7, 5]}
          intensity={2}
          color="#fff2d7"
        />

        <pointLight
          position={[-4, 2, 3]}
          intensity={12}
          color="#a7cedf"
        />

        {/* PROCEDURAL STUDIO REFLECTIONS */}

        <Environment resolution={256}>

          <Lightformer
            intensity={3}
            color="#ffffff"
            position={[0, 5, -4]}
            scale={[10, 5, 1]}
          />

          <Lightformer
            intensity={2}
            color="#d4b77d"
            position={[5, 2, 0]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[5, 5, 1]}
          />

          <Lightformer
            intensity={2}
            color="#a7cedf"
            position={[-5, 2, 0]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[5, 5, 1]}
          />

        </Environment>

        {/* CRYSTAL OBJECT */}

        <VaultGeometry
          balance={balance}
          motion={motion}
        />

        {/* SOFT GROUND SHADOWS */}

        <ContactShadows
          position={[0, -2, 0]}
          opacity={0.35}
          scale={9}
          blur={2.5}
          far={5}
        />

        {/* INTERACTIVE CAMERA */}

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableDamping={motion}
          autoRotate={motion}
          autoRotateSpeed={0.45}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 2.1}
        />

      </Canvas>

      <div className="crystal-vault-instructions">
        Drag to rotate · Click vault to expand
      </div>

    </div>
  );
}
