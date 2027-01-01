import { useState } from "react";

import { Canvas } from "@react-three/fiber";

import {
  Float,
  OrbitControls,
  RoundedBox,
  Edges,
  Environment,
  Lightformer,
} from "@react-three/drei";

import "../../styles/crystal-vault.css";

// ==========================================
// BUDGETBUDDY HOLO 3.0 — CRYSTAL EDITION
// Interactive 3D Crystal Vault 2.0
// ==========================================

type CompartmentId =
  | "balance"
  | "income"
  | "expenses"
  | "savings";

type VaultProps = {
  balance: number;
  income: number;
  expenses: number;
  savings: number;
  motion: boolean;
  onExplore: (path: string) => void;
};

type Compartment = {
  id: CompartmentId;
  name: string;
  value: number;
  color: string;
  description: string;
  path: string;
};

type GeometryProps = {
  compartments: Compartment[];
  selected: CompartmentId;
  onSelect: (id: CompartmentId) => void;
  motion: boolean;
};

// ==========================================
// FINANCIAL VALUE FORMATTER
// ==========================================

const formatMoney = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

// ==========================================
// INTERACTIVE CRYSTAL COMPARTMENTS
// ==========================================

function VaultGeometry({
  compartments,
  selected,
  onSelect,
  motion,
}: GeometryProps) {
  const [hovered, setHovered] =
    useState<CompartmentId | null>(null);

  return (
    <group>

      {/* PORCELAIN FOUNDATION */}

      <RoundedBox
        args={[3.2, 0.22, 3.2]}
        radius={0.08}
        position={[0, -1.85, 0]}
      >
        <meshStandardMaterial
          color="#e8e7df"
          metalness={0.2}
          roughness={0.3}
        />

        <Edges color="#b49a65" />
      </RoundedBox>

      {/* CHAMPAGNE GOLD PLATFORM */}

      <RoundedBox
        args={[2.9, 0.12, 2.9]}
        radius={0.05}
        position={[0, -1.68, 0]}
      >
        <meshStandardMaterial
          color="#d4b77d"
          metalness={0.75}
          roughness={0.25}
        />
      </RoundedBox>

      {/* FINANCIAL CRYSTAL STRUCTURE */}

      <Float
        enabled={motion}
        speed={1.5}
        rotationIntensity={0}
        floatIntensity={0.8}
        floatingRange={[-0.2, 0.2]}
      >
        <group>

          {compartments.map(
            (compartment, index) => {
              const active =
                selected === compartment.id;

              const isHovered =
                hovered === compartment.id;

              const highlighted =
                active || isHovered;

              return (
                <group
                  key={compartment.id}
                  position={[
                    0,
                    1.15 - index * 0.75,
                    0,
                  ]}
                  scale={
                    highlighted ? 1.06 : 1
                  }
                  onPointerOver={(event) => {
                    event.stopPropagation();

                    setHovered(compartment.id);
                  }}
                  onPointerOut={() =>
                    setHovered(null)
                  }
                  onClick={(event) => {
                    event.stopPropagation();

                    // Avoid selecting while dragging
                    if (event.delta > 5) return;

                    onSelect(compartment.id);
                  }}
                >

                  {/* FACETED GEMSTONE */}

                  <mesh
                    rotation={[
                      0,
                      Math.PI / 4,
                      0,
                    ]}
                    scale={[1, 0.34, 1]}
                  >
                    <octahedronGeometry
                      args={[1.4, 0]}
                    />

                    <meshPhysicalMaterial
                      color={compartment.color}
                      metalness={0.35}
                      roughness={0.2}
                      clearcoat={0.8}
                      clearcoatRoughness={0.15}
                      flatShading
                      emissive={compartment.color}
                      emissiveIntensity={
                        highlighted ? 0.12 : 0
                      }
                    />

                    <Edges
                      color={
                        highlighted
                          ? "#fff1c9"
                          : "#d4b77d"
                      }
                    />
                  </mesh>

                  {/* GOLD COMPARTMENT TRIM */}

                  <mesh
                    rotation={[
                      Math.PI / 2,
                      0,
                      0,
                    ]}
                  >
                    <torusGeometry
                      args={[0.99, 0.018, 6, 4]}
                    />

                    <meshStandardMaterial
                      color="#d4b77d"
                      metalness={0.8}
                      roughness={0.25}
                    />
                  </mesh>

                </group>
              );
            },
          )}

        </group>
      </Float>

    </group>
  );
}

// ==========================================
// MAIN 3D CRYSTAL ENVIRONMENT
// ==========================================

export default function CrystalVault({
  balance,
  income,
  expenses,
  savings,
  motion,
  onExplore,
}: VaultProps) {
  const [selected, setSelected] =
    useState<CompartmentId>("balance");

  const compartments: Compartment[] = [
    {
      id: "balance",
      name: "Balance",
      value: balance,
      color:
        balance >= 0
          ? "#58bda4"
          : "#d99b76",
      description:
        "Your recorded income minus expenses.",
      path: "/wallet",
    },
    {
      id: "income",
      name: "Income",
      value: income,
      color: "#d4b77d",
      description:
        "Your total recorded income.",
      path: "/transactions",
    },
    {
      id: "expenses",
      name: "Expenses",
      value: expenses,
      color: "#a7cedf",
      description:
        "Your total recorded spending.",
      path: "/transactions",
    },
    {
      id: "savings",
      name: "Savings",
      value: savings,
      color: "#9dc5a8",
      description:
        "Your current recorded goal savings.",
      path: "/savings",
    },
  ];

  const active =
    compartments.find(
      (item) => item.id === selected,
    ) ?? compartments[0];

  return (
    <div className="crystal-vault-v2">

      {/* INTERACTIVE 3D SCENE */}

      <div className="crystal-vault-scene">

        <Canvas
          camera={{
            position: [5.5, 3.2, 6.5],
            fov: 38,
          }}
          dpr={[1, 1.25]}
          frameloop={
            motion ? "always" : "demand"
          }
          gl={{
            antialias: true,
            powerPreference: "low-power",
          }}
          fallback={
            <p>3D rendering is unavailable.</p>
          }
        >

          {/* SCENE LIGHTING */}

          <ambientLight intensity={1} />

          <directionalLight
            position={[5, 7, 5]}
            intensity={2}
            color="#fff2d7"
          />

          <directionalLight
            position={[-4, 2, 3]}
            intensity={0.8}
            color="#a7cedf"
          />

          {/* LIGHTWEIGHT STUDIO REFLECTIONS */}

          <Environment
            resolution={128}
            frames={1}
          >
            <Lightformer
              intensity={2}
              color="#ffffff"
              position={[0, 5, -4]}
              scale={[8, 4, 1]}
            />

            <Lightformer
              intensity={1.5}
              color="#d4b77d"
              position={[5, 2, 0]}
              rotation={[
                0,
                -Math.PI / 2,
                0,
              ]}
              scale={[5, 5, 1]}
            />

            <Lightformer
              intensity={1.5}
              color="#a7cedf"
              position={[-5, 2, 0]}
              rotation={[
                0,
                Math.PI / 2,
                0,
              ]}
              scale={[5, 5, 1]}
            />
          </Environment>

          {/* CRYSTAL OBJECT */}

          <VaultGeometry
            compartments={compartments}
            selected={selected}
            onSelect={setSelected}
            motion={motion}
          />

          {/* INTERACTIVE CAMERA */}

          <OrbitControls
            enablePan={false}
            enableZoom={false}
            enableDamping={motion}
            autoRotate={false}
            rotateSpeed={0.65}
            minPolarAngle={Math.PI / 5}
            maxPolarAngle={Math.PI / 2.1}
          />

        </Canvas>

        <div className="crystal-vault-instructions">
          Drag to rotate · Select a crystal
        </div>

      </div>

      {/* ACCESSIBLE COMPARTMENT CONTROLS */}

      <div
        className="vault-compartment-controls"
        role="group"
        aria-label="Financial compartments"
      >
        {compartments.map((item) => (
          <button
            key={item.id}
            type="button"
            className={
              `vault-compartment-button ${
                selected === item.id
                  ? "active"
                  : ""
              }`
            }
            aria-pressed={
              selected === item.id
            }
            onClick={() =>
              setSelected(item.id)
            }
          >
            <span
              className="vault-compartment-gem"
              style={{
                backgroundColor: item.color,
              }}
              aria-hidden="true"
            />

            {item.name}

          </button>
        ))}
      </div>

      {/* SELECTED FINANCIAL COMPARTMENT */}

      <div className="vault-compartment-details">

        <div
          className="vault-compartment-information"
          aria-live="polite"
        >
          <span className="vault-compartment-label">
            {active.name}
          </span>

          <strong>
            {formatMoney(active.value)}
          </strong>

          <p>{active.description}</p>
        </div>

        <button
          type="button"
          className="vault-explore-button"
          onClick={() =>
            onExplore(active.path)
          }
        >
          View details ↗
        </button>

      </div>

    </div>
  );
}