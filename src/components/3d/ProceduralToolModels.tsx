import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// High-Fidelity Metallic Industrial PBR Materials
const chromePillarMaterial = new THREE.MeshStandardMaterial({
  color: '#F8FAFC',
  metalness: 0.98,
  roughness: 0.05,
  envMapIntensity: 2.5,
});

const groundToolSteelMaterial = new THREE.MeshStandardMaterial({
  color: '#E2E8F0',
  metalness: 0.95,
  roughness: 0.14,
  envMapIntensity: 2.0,
});

const darkDieShoeMaterial = new THREE.MeshStandardMaterial({
  color: '#1B222E',
  metalness: 0.90,
  roughness: 0.28,
  envMapIntensity: 1.3,
});

const phosphorBronzeMaterial = new THREE.MeshStandardMaterial({
  color: '#B58832',
  metalness: 0.82,
  roughness: 0.20,
});

const fastenerDarkMaterial = new THREE.MeshStandardMaterial({
  color: '#0F172A',
  metalness: 0.94,
  roughness: 0.35,
});

// 1. Detailed Multi-Station Industrial Progressive Die Assembly (Clean Machined PBR Steel)
export const PressTool3DModel: React.FC<{ autoRotate?: boolean }> = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    // Subtle motion if needed
  });

  return (
    <group ref={groupRef} position={[0, -0.05, 0]} scale={0.88}>
      {/* ================= LOWER DIE SHOE ASSEMBLY ================= */}

      {/* Extended Heavy Lower Die Shoe Base Plate */}
      <group position={[0, -1.2, 0]}>
        <mesh material={darkDieShoeMaterial}>
          <boxGeometry args={[4.6, 0.4, 2.8]} />
        </mesh>
        {/* Side T-Bolt Clamping Flanges / Slots */}
        {[-2.2, 2.2].map((x, i) => (
          <group key={i} position={[x, -0.05, 0]}>
            <mesh material={darkDieShoeMaterial}>
              <boxGeometry args={[0.35, 0.3, 1.6]} />
            </mesh>
          </group>
        ))}
        {/* Underside Slug Chute Apertures */}
        {[-1.2, 0, 1.2].map((x, i) => (
          <mesh key={i} position={[x, -0.02, 0]} material={fastenerDarkMaterial}>
            <boxGeometry args={[0.9, 0.42, 1.2]} />
          </mesh>
        ))}
      </group>

      {/* Die Bed Riser Rails */}
      <group position={[0, -0.86, 0]}>
        <mesh position={[-1.5, 0, 0]} material={darkDieShoeMaterial}>
          <boxGeometry args={[1.0, 0.28, 2.4]} />
        </mesh>
        <mesh position={[0, 0, 0]} material={darkDieShoeMaterial}>
          <boxGeometry args={[1.0, 0.28, 2.4]} />
        </mesh>
        <mesh position={[1.5, 0, 0]} material={darkDieShoeMaterial}>
          <boxGeometry args={[1.0, 0.28, 2.4]} />
        </mesh>
      </group>

      {/* Ground D2 Tool Steel Die Block (6 Progressive Tooling Stations) */}
      <group position={[0, -0.48, 0]}>
        <mesh material={groundToolSteelMaterial}>
          <boxGeometry args={[3.6, 0.48, 2.1]} />
        </mesh>

        {/* Stock Guide Rails along front and back edges */}
        <mesh position={[0, 0.27, -0.98]} material={groundToolSteelMaterial}>
          <boxGeometry args={[3.6, 0.08, 0.12]} />
        </mesh>
        <mesh position={[0, 0.27, 0.98]} material={groundToolSteelMaterial}>
          <boxGeometry args={[3.6, 0.08, 0.12]} />
        </mesh>

        {/* Station 1: Notch Aperture & Pilot Pin Cavity */}
        <mesh position={[-1.35, 0, 0]} material={fastenerDarkMaterial}>
          <cylinderGeometry args={[0.14, 0.14, 0.5, 24]} />
        </mesh>

        {/* Station 2: Piercing Die Inserts */}
        {[
          [-0.8, -0.4],
          [-0.8, 0.4],
          [-0.55, -0.4],
          [-0.55, 0.4],
        ].map(([x, z], i) => (
          <mesh key={i} position={[x, 0, z]} material={fastenerDarkMaterial}>
            <cylinderGeometry args={[0.09, 0.09, 0.5, 24]} />
          </mesh>
        ))}

        {/* Station 3: Idler Transition Hole */}
        <mesh position={[-0.1, 0, 0]} material={fastenerDarkMaterial}>
          <cylinderGeometry args={[0.1, 0.1, 0.5, 24]} />
        </mesh>

        {/* Station 4: Main Progressive Blanking Die Cavity */}
        <mesh position={[0.45, 0, 0]} material={fastenerDarkMaterial}>
          <boxGeometry args={[0.65, 0.5, 1.1]} />
        </mesh>

        {/* Station 5: Form Die Insert Block */}
        <mesh position={[1.05, 0.06, 0]} material={darkDieShoeMaterial}>
          <boxGeometry args={[0.48, 0.4, 0.9]} />
        </mesh>

        {/* Station 6: Cut-Off Die Insert */}
        <mesh position={[1.55, 0.06, 0]} material={fastenerDarkMaterial}>
          <boxGeometry args={[0.32, 0.4, 0.9]} />
        </mesh>

        {/* Fastener Grid (Socket Head Cap Screws & Dowel Pins) */}
        {[
          [-1.6, -0.8],
          [-0.8, -0.8],
          [0, -0.8],
          [0.8, -0.8],
          [1.6, -0.8],
          [-1.6, 0.8],
          [-0.8, 0.8],
          [0, 0.8],
          [0.8, 0.8],
          [1.6, 0.8],
        ].map(([x, z], i) => (
          <mesh key={i} position={[x, 0.25, z]} material={fastenerDarkMaterial}>
            <cylinderGeometry args={[0.08, 0.08, 0.08, 16]} />
          </mesh>
        ))}
      </group>

      {/* ================= STRIPPER & PUNCH ASSEMBLY ================= */}

      {/* Floating Spring-Loaded Stripper Plate */}
      <group position={[0, 0.18, 0]}>
        <mesh material={groundToolSteelMaterial}>
          <boxGeometry args={[3.6, 0.22, 2.1]} />
        </mesh>

        {/* Stripper Spring Coils around Stripper Bolts */}
        {[
          [-1.4, -0.8],
          [-0.7, -0.8],
          [0.7, -0.8],
          [1.4, -0.8],
          [-1.4, 0.8],
          [-0.7, 0.8],
          [0.7, 0.8],
          [1.4, 0.8],
        ].map(([x, z], i) => (
          <group key={i} position={[x, 0.14, z]}>
            {/* Machined Steel Spring Housing */}
            <mesh material={fastenerDarkMaterial}>
              <cylinderGeometry args={[0.13, 0.13, 0.24, 16]} />
            </mesh>
            {/* Flush Steel Retainer Cap */}
            <mesh position={[0, 0.14, 0]} material={groundToolSteelMaterial}>
              <cylinderGeometry args={[0.14, 0.14, 0.06, 16]} />
            </mesh>
            {/* Stripper Bolt Pin */}
            <mesh position={[0, 0.18, 0]} material={chromePillarMaterial}>
              <cylinderGeometry args={[0.05, 0.05, 0.32, 16]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Progressive Punch Inserts Passing Through Stripper */}
      <group position={[0, 0.5, 0]}>
        {/* Pilot Punch */}
        <mesh position={[-1.35, -0.16, 0]} material={chromePillarMaterial}>
          <cylinderGeometry args={[0.13, 0.13, 0.74, 24]} />
        </mesh>
        {/* Piercing Punches */}
        {[
          [-0.8, -0.4],
          [-0.8, 0.4],
          [-0.55, -0.4],
          [-0.55, 0.4],
        ].map(([x, z], i) => (
          <mesh key={i} position={[x, -0.16, z]} material={chromePillarMaterial}>
            <cylinderGeometry args={[0.08, 0.08, 0.74, 24]} />
          </mesh>
        ))}
        {/* Blanking Punch Block */}
        <mesh position={[0.45, -0.16, 0]} material={groundToolSteelMaterial}>
          <boxGeometry args={[0.61, 0.74, 1.04]} />
        </mesh>
        {/* Form Punch Insert */}
        <mesh position={[1.05, -0.16, 0]} material={groundToolSteelMaterial}>
          <boxGeometry args={[0.44, 0.74, 0.84]} />
        </mesh>
        {/* Cut-Off Punch */}
        <mesh position={[1.55, -0.16, 0]} material={groundToolSteelMaterial}>
          <boxGeometry args={[0.28, 0.74, 0.84]} />
        </mesh>
      </group>

      {/* Punch Retainer Plate & Backup Plate */}
      <group position={[0, 0.9, 0]}>
        <mesh material={groundToolSteelMaterial}>
          <boxGeometry args={[3.6, 0.3, 2.1]} />
        </mesh>
      </group>

      {/* Upper Die Shoe Plate */}
      <group position={[0, 1.3, 0]}>
        <mesh material={darkDieShoeMaterial}>
          <boxGeometry args={[4.6, 0.4, 2.8]} />
        </mesh>
        {/* Press Adapter Shank on Top Center */}
        <mesh position={[0, 0.4, 0]} material={groundToolSteelMaterial}>
          <cylinderGeometry args={[0.4, 0.45, 0.5, 32]} />
        </mesh>
      </group>

      {/* ================= 6 PRECISION GUIDE PILLARS & BRONZE BUSHINGS ================= */}
      {[
        [-2.0, -1.1],
        [0, -1.1],
        [2.0, -1.1],
        [-2.0, 1.1],
        [0, 1.1],
        [2.0, 1.1],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0.1, z]}>
          {/* Mirror Chrome Guide Pillar */}
          <mesh material={chromePillarMaterial}>
            <cylinderGeometry args={[0.2, 0.2, 2.9, 32]} />
          </mesh>
          {/* Lower Pillar Base Flange Mount */}
          <mesh position={[0, -1.08, 0]} material={fastenerDarkMaterial}>
            <cylinderGeometry args={[0.3, 0.3, 0.28, 32]} />
          </mesh>
          {/* Hardened Phosphor Bronze Bushing in Upper Shoe */}
          <mesh position={[0, 1.05, 0]} material={phosphorBronzeMaterial}>
            <cylinderGeometry args={[0.31, 0.31, 0.6, 32]} />
          </mesh>
          {/* Bushing Retainer Collar */}
          <mesh position={[0, 1.32, 0]} material={fastenerDarkMaterial}>
            <cylinderGeometry args={[0.33, 0.33, 0.05, 32]} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// 2. Milling & Turning Jig Fixture
export const JigFixture3DModel: React.FC = () => {
  return (
    <group position={[0, -0.2, 0]} scale={1.3}>
      <mesh position={[0, -0.6, 0]} material={darkDieShoeMaterial}>
        <boxGeometry args={[3.0, 0.3, 2.0]} />
      </mesh>
      <mesh position={[0, -0.1, 0]} material={phosphorBronzeMaterial}>
        <boxGeometry args={[1.4, 0.7, 1.0]} />
      </mesh>
      <mesh position={[-1.0, -0.2, 0]} material={groundToolSteelMaterial}>
        <boxGeometry args={[0.5, 0.5, 1.6]} />
      </mesh>
      <mesh position={[1.0, -0.2, 0]} material={groundToolSteelMaterial}>
        <boxGeometry args={[0.5, 0.5, 1.6]} />
      </mesh>
      <group position={[0, 0.6, 0]}>
        <mesh position={[0, 0, 0]} material={groundToolSteelMaterial}>
          <boxGeometry args={[0.4, 0.8, 0.4]} />
        </mesh>
        <mesh position={[0, 0.3, 0.5]} rotation={[0.4, 0, 0]} material={groundToolSteelMaterial}>
          <cylinderGeometry args={[0.08, 0.08, 1.2, 16]} />
        </mesh>
        <mesh position={[0, 0.7, 1.0]} material={darkDieShoeMaterial}>
          <sphereGeometry args={[0.18, 16, 16]} />
        </mesh>
      </group>
    </group>
  );
};

// 3. Precision Drilling Fixture
export const DrillingFixture3DModel: React.FC = () => {
  return (
    <group position={[0, -0.2, 0]} scale={1.3}>
      <mesh position={[0, -0.5, 0]} material={darkDieShoeMaterial}>
        <cylinderGeometry args={[1.5, 1.6, 0.4, 32]} />
      </mesh>
      <mesh position={[0, -0.1, 0]} material={groundToolSteelMaterial}>
        <cylinderGeometry args={[1.1, 1.1, 0.4, 32]} />
      </mesh>
      <mesh position={[0, 0.4, 0]} material={groundToolSteelMaterial}>
        <cylinderGeometry args={[1.5, 1.5, 0.25, 32]} />
      </mesh>
      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x = Math.cos(rad) * 0.8;
        const z = Math.sin(rad) * 0.8;
        return (
          <group key={i} position={[x, 0.4, z]}>
            <mesh material={phosphorBronzeMaterial}>
              <cylinderGeometry args={[0.18, 0.18, 0.35, 16]} />
            </mesh>
            <mesh material={darkDieShoeMaterial}>
              <cylinderGeometry args={[0.1, 0.1, 0.38, 16]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

// 4. Robotic Welding Fixture
export const WeldingFixture3DModel: React.FC = () => {
  return (
    <group position={[0, -0.3, 0]} scale={1.2}>
      <mesh position={[0, -0.6, 0]} material={darkDieShoeMaterial}>
        <boxGeometry args={[3.2, 0.3, 2.2]} />
      </mesh>
      <mesh position={[-0.7, -0.4, 0]} material={phosphorBronzeMaterial}>
        <boxGeometry args={[1.0, 0.15, 1.4]} />
      </mesh>
      <mesh position={[0.7, -0.4, 0]} material={phosphorBronzeMaterial}>
        <boxGeometry args={[1.0, 0.15, 1.4]} />
      </mesh>
      <mesh position={[0, -0.1, 0]} rotation={[0, 0, Math.PI / 2]} material={groundToolSteelMaterial}>
        <cylinderGeometry args={[0.25, 0.25, 2.8, 32]} />
      </mesh>
      {[-1.0, 1.0].map((x, i) => (
        <group key={i} position={[x, 0.3, 0]}>
          <mesh material={darkDieShoeMaterial}>
            <cylinderGeometry args={[0.2, 0.2, 0.9, 16]} />
          </mesh>
          <mesh position={[0, 0.5, 0]} material={groundToolSteelMaterial}>
            <boxGeometry args={[0.6, 0.15, 0.3]} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// 5. Stamped Sheet Metal Bracket
export const SheetMetal3DModel: React.FC = () => {
  return (
    <group position={[0, -0.1, 0]} scale={1.4}>
      <mesh position={[0, -0.4, 0]} material={groundToolSteelMaterial}>
        <boxGeometry args={[2.2, 0.12, 1.4]} />
      </mesh>
      <mesh position={[-1.0, 0.2, 0]} material={groundToolSteelMaterial}>
        <boxGeometry args={[0.12, 1.1, 1.4]} />
      </mesh>
      <mesh position={[1.0, 0.2, 0]} material={groundToolSteelMaterial}>
        <boxGeometry args={[0.12, 1.1, 1.4]} />
      </mesh>
      {[-0.5, 0.5].map((x, i) => (
        <mesh key={i} position={[x, -0.4, 0]} material={darkDieShoeMaterial}>
          <cylinderGeometry args={[0.16, 0.16, 0.15, 16]} />
        </mesh>
      ))}
    </group>
  );
};

// 6. CNC Machine Spare Shaft
export const MachineSpare3DModel: React.FC = () => {
  return (
    <group position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]} scale={1.2}>
      <mesh position={[-1.2, 0, 0]} material={groundToolSteelMaterial}>
        <cylinderGeometry args={[0.3, 0.3, 1.0, 32]} />
      </mesh>
      <mesh position={[-0.4, 0, 0]} material={chromePillarMaterial}>
        <cylinderGeometry args={[0.45, 0.45, 0.6, 32]} />
      </mesh>
      <mesh position={[0.4, 0, 0]} material={darkDieShoeMaterial}>
        <cylinderGeometry args={[0.75, 0.75, 1.0, 32]} />
      </mesh>
      <mesh position={[1.2, 0, 0]} material={groundToolSteelMaterial}>
        <cylinderGeometry args={[0.35, 0.35, 0.6, 32]} />
      </mesh>
    </group>
  );
};
