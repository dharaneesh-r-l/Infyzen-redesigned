'use client'

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useSceneCapabilities } from './useWebGLSupport'

type Position = [number, number, number]
type MaterialName =
  | 'graphite'
  | 'chassis'
  | 'metal'
  | 'dark'
  | 'rubber'
  | 'screen'
  | 'lime'
  | 'green'
  | 'amber'
  | 'blue'
  | 'dome'

interface SceneAssets {
  box: THREE.BoxGeometry
  cylinder: THREE.CylinderGeometry
  sphere: THREE.SphereGeometry
  domeGeometry: THREE.SphereGeometry
  torus: THREE.TorusGeometry
  materials: Record<MaterialName, THREE.Material>
}

interface Detail {
  position: Position
  scale: Position
  rotation?: Position
}

function createSceneAssets(): SceneAssets {
  return {
    box: new THREE.BoxGeometry(1, 1, 1),
    cylinder: new THREE.CylinderGeometry(0.5, 0.5, 1, 24),
    sphere: new THREE.SphereGeometry(0.5, 24, 16),
    domeGeometry: new THREE.SphereGeometry(
      0.5,
      24,
      16,
      0,
      Math.PI * 2,
      0,
      Math.PI / 2,
    ),
    torus: new THREE.TorusGeometry(0.5, 0.025, 8, 32),
    materials: {
      graphite: new THREE.MeshStandardMaterial({
        color: '#354148',
        metalness: 0.62,
        roughness: 0.38,
      }),
      chassis: new THREE.MeshStandardMaterial({
        color: '#465158',
        metalness: 0.58,
        roughness: 0.36,
      }),
      metal: new THREE.MeshStandardMaterial({
        color: '#a0aaae',
        metalness: 0.78,
        roughness: 0.3,
      }),
      dark: new THREE.MeshStandardMaterial({
        color: '#11171b',
        metalness: 0.28,
        roughness: 0.48,
      }),
      rubber: new THREE.MeshStandardMaterial({
        color: '#080c0f',
        metalness: 0.08,
        roughness: 0.68,
      }),
      screen: new THREE.MeshStandardMaterial({
        color: '#12232b',
        emissive: '#102129',
        emissiveIntensity: 0.26,
        metalness: 0.18,
        roughness: 0.24,
      }),
      lime: new THREE.MeshStandardMaterial({
        color: '#9fbe59',
        emissive: '#526b25',
        emissiveIntensity: 0.42,
        metalness: 0.34,
        roughness: 0.34,
      }),
      green: new THREE.MeshStandardMaterial({
        color: '#91b75a',
        emissive: '#496822',
        emissiveIntensity: 0.24,
        roughness: 0.38,
      }),
      amber: new THREE.MeshStandardMaterial({
        color: '#c49b62',
        emissive: '#6f4a20',
        emissiveIntensity: 0.18,
        roughness: 0.4,
      }),
      blue: new THREE.MeshStandardMaterial({
        color: '#7197a5',
        emissive: '#335866',
        emissiveIntensity: 0.18,
        roughness: 0.4,
      }),
      dome: new THREE.MeshPhysicalMaterial({
        color: '#28343a',
        metalness: 0.28,
        roughness: 0.2,
        transparent: true,
        opacity: 0.72,
        clearcoat: 0.8,
        clearcoatRoughness: 0.18,
        side: THREE.DoubleSide,
      }),
    },
  }
}

function BoxPart({
  assets,
  position,
  scale,
  material,
  rotation = [0, 0, 0],
}: {
  assets: SceneAssets
  position: Position
  scale: Position
  material: THREE.Material
  rotation?: Position
}) {
  return (
    <mesh
      geometry={assets.box}
      material={material}
      position={position}
      scale={scale}
      rotation={rotation}
    />
  )
}

function CylinderPart({
  assets,
  position,
  scale,
  material,
  rotation = [0, 0, 0],
}: {
  assets: SceneAssets
  position: Position
  scale: Position
  material: THREE.Material
  rotation?: Position
}) {
  return (
    <mesh
      geometry={assets.cylinder}
      material={material}
      position={position}
      scale={scale}
      rotation={rotation}
    />
  )
}

function InstancedDetails({
  assets,
  details,
  material,
}: {
  assets: SceneAssets
  details: Detail[]
  material: THREE.Material
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useLayoutEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return

    details.forEach((detail, index) => {
      dummy.position.set(...detail.position)
      dummy.scale.set(...detail.scale)
      dummy.rotation.set(...(detail.rotation ?? [0, 0, 0]))
      dummy.updateMatrix()
      mesh.setMatrixAt(index, dummy.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
    mesh.computeBoundingSphere()
  }, [details, dummy])

  if (details.length === 0) return null

  return (
    <instancedMesh
      ref={meshRef}
      args={[assets.box, material, details.length]}
      castShadow={false}
      receiveShadow={false}
    />
  )
}

function Cable({
  points,
  radius,
  material,
}: {
  points: Position[]
  radius: number
  material: THREE.Material
}) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      points.map((point) => new THREE.Vector3(...point)),
    )
    return new THREE.TubeGeometry(curve, 18, radius, 5, false)
  }, [points, radius])

  useEffect(() => () => geometry.dispose(), [geometry])

  return <mesh geometry={geometry} material={material} />
}

function ServerUnit({
  assets,
  y,
  storage = false,
}: {
  assets: SceneAssets
  y: number
  storage?: boolean
}) {
  const { graphite, chassis, dark, metal, green, blue } = assets.materials
  const ventDetails: Detail[] = Array.from({ length: 10 }, (_, index) => ({
    position: [-0.53 + index * 0.075, y + 0.045, 0.474],
    scale: [0.045, 0.018, 0.012],
  }))
  const bays: Detail[] = Array.from(
    { length: storage ? 8 : 4 },
    (_, index) => ({
      position: [
        storage ? -0.46 + index * 0.13 : 0.25 + index * 0.13,
        y - 0.055,
        0.476,
      ],
      scale: [storage ? 0.095 : 0.09, 0.12, 0.025],
    }),
  )

  return (
    <group>
      <BoxPart
        assets={assets}
        position={[0, y, 0]}
        scale={[1.65, 0.42, 0.9]}
        material={graphite}
      />
      <BoxPart
        assets={assets}
        position={[0, y, 0.453]}
        scale={[1.56, 0.34, 0.035]}
        material={chassis}
      />
      {[-0.82, 0.82].map((x) => (
        <BoxPart
          key={x}
          assets={assets}
          position={[x, y, 0.46]}
          scale={[0.055, 0.3, 0.08]}
          material={metal}
        />
      ))}
      <InstancedDetails assets={assets} details={ventDetails} material={metal} />
      <InstancedDetails assets={assets} details={bays} material={dark} />
      <InstancedDetails
        assets={assets}
        details={[
          { position: [0.69, y + 0.085, 0.482], scale: [0.025, 0.025, 0.018] },
          { position: [0.69, y + 0.025, 0.482], scale: [0.025, 0.025, 0.018] },
        ]}
        material={green}
      />
      <InstancedDetails
        assets={assets}
        details={[
          { position: [-0.68, y - 0.105, 0.482], scale: [0.045, 0.022, 0.018] },
        ]}
        material={blue}
      />
    </group>
  )
}

function CloudInfrastructure({ assets }: { assets: SceneAssets }) {
  const { chassis, metal } = assets.materials
  return (
    <group>
      <ServerUnit assets={assets} y={0.59} />
      <ServerUnit assets={assets} y={0.08} />
      <ServerUnit assets={assets} y={-0.47} storage />
      <BoxPart
        assets={assets}
        position={[0, -0.83, -0.02]}
        scale={[1.72, 0.1, 0.96]}
        material={chassis}
      />
      {[-0.65, 0.65].map((x) => (
        <BoxPart
          key={x}
          assets={assets}
          position={[x, 0.04, -0.42]}
          scale={[0.045, 1.58, 0.05]}
          material={metal}
        />
      ))}
    </group>
  )
}

function StrategyWorkstation({ assets }: { assets: SceneAssets }) {
  const { graphite, chassis, dark, metal, screen, lime, green, blue } =
    assets.materials
  const diagramNodes: Detail[] = [
    { position: [-0.32, 0.28, 0.313], scale: [0.22, 0.12, 0.014] },
    { position: [0.03, 0.28, 0.313], scale: [0.22, 0.12, 0.014] },
    { position: [0.38, 0.28, 0.313], scale: [0.22, 0.12, 0.014] },
    { position: [-0.15, 0.02, 0.313], scale: [0.23, 0.12, 0.014] },
    { position: [0.22, 0.02, 0.313], scale: [0.23, 0.12, 0.014] },
  ]

  return (
    <group>
      <BoxPart
        assets={assets}
        position={[0, -0.61, 0]}
        scale={[2.05, 0.12, 0.76]}
        material={chassis}
      />
      <BoxPart
        assets={assets}
        position={[0.15, 0.12, -0.03]}
        scale={[1.46, 0.94, 0.1]}
        material={graphite}
      />
      <BoxPart
        assets={assets}
        position={[0.15, 0.12, 0.03]}
        scale={[1.36, 0.83, 0.025]}
        material={dark}
      />
      <BoxPart
        assets={assets}
        position={[0.15, 0.12, 0.047]}
        scale={[1.27, 0.73, 0.012]}
        material={screen}
      />
      <InstancedDetails assets={assets} details={diagramNodes} material={lime} />
      <InstancedDetails
        assets={assets}
        details={[
          { position: [-0.14, 0.28, 0.323], scale: [0.18, 0.012, 0.008] },
          { position: [0.21, 0.28, 0.323], scale: [0.18, 0.012, 0.008] },
          { position: [0.04, 0.15, 0.323], scale: [0.012, 0.12, 0.008] },
          { position: [0.04, 0.02, 0.323], scale: [0.36, 0.012, 0.008] },
        ]}
        material={blue}
      />
      <BoxPart
        assets={assets}
        position={[0.15, -0.43, -0.02]}
        scale={[0.14, 0.34, 0.18]}
        material={metal}
      />
      <BoxPart
        assets={assets}
        position={[0.15, -0.53, 0.02]}
        scale={[0.54, 0.055, 0.34]}
        material={graphite}
      />
      <BoxPart
        assets={assets}
        position={[-0.79, -0.18, 0.02]}
        scale={[0.42, 0.78, 0.58]}
        material={graphite}
      />
      <BoxPart
        assets={assets}
        position={[-0.79, -0.16, 0.316]}
        scale={[0.32, 0.58, 0.025]}
        material={chassis}
      />
      <InstancedDetails
        assets={assets}
        details={Array.from({ length: 8 }, (_, index) => ({
          position: [-0.89 + (index % 2) * 0.19, 0.06 - Math.floor(index / 2) * 0.1, 0.334],
          scale: [0.075, 0.035, 0.012],
        }))}
        material={dark}
      />
      <InstancedDetails
        assets={assets}
        details={[
          { position: [-0.79, -0.49, 0.337], scale: [0.035, 0.035, 0.012] },
        ]}
        material={green}
      />
      <BoxPart
        assets={assets}
        position={[0.12, -0.61, 0.18]}
        scale={[0.62, 0.035, 0.24]}
        material={dark}
      />
    </group>
  )
}

function BiometricTerminal({ assets }: { assets: SceneAssets }) {
  const { graphite, chassis, dark, metal, screen, lime, green, blue } =
    assets.materials

  return (
    <group rotation={[0.04, -0.12, 0]}>
      <BoxPart
        assets={assets}
        position={[0, 0.02, 0]}
        scale={[0.86, 1.58, 0.34]}
        material={graphite}
      />
      <BoxPart
        assets={assets}
        position={[0, 0.02, 0.18]}
        scale={[0.76, 1.46, 0.045]}
        material={chassis}
      />
      <BoxPart
        assets={assets}
        position={[0, 0.43, 0.21]}
        scale={[0.62, 0.4, 0.035]}
        material={dark}
      />
      <BoxPart
        assets={assets}
        position={[0, 0.43, 0.233]}
        scale={[0.55, 0.33, 0.012]}
        material={screen}
      />
      <BoxPart
        assets={assets}
        position={[0, -0.14, 0.22]}
        scale={[0.57, 0.42, 0.045]}
        material={dark}
      />
      <BoxPart
        assets={assets}
        position={[0, -0.14, 0.248]}
        scale={[0.43, 0.29, 0.012]}
        material={metal}
      />
      <CylinderPart
        assets={assets}
        position={[0, -0.14, 0.262]}
        scale={[0.24, 0.016, 0.24]}
        material={graphite}
      />
      <InstancedDetails
        assets={assets}
        details={Array.from({ length: 9 }, (_, index) => ({
          position: [-0.17 + (index % 3) * 0.17, -0.49 - Math.floor(index / 3) * 0.075, 0.22],
          scale: [0.065, 0.04, 0.02],
        }))}
        material={dark}
      />
      <InstancedDetails
        assets={assets}
        details={[
          { position: [0.29, 0.43, 0.244], scale: [0.025, 0.025, 0.01] },
          { position: [0, 0.71, 0.22], scale: [0.06, 0.018, 0.016] },
        ]}
        material={green}
      />
      <BoxPart
        assets={assets}
        position={[0, -0.87, -0.03]}
        scale={[0.46, 0.12, 0.4]}
        material={metal}
      />
      <BoxPart
        assets={assets}
        position={[0, -0.98, -0.02]}
        scale={[0.74, 0.08, 0.48]}
        material={graphite}
      />
      <InstancedDetails
        assets={assets}
        details={[
          { position: [-0.28, 0.43, 0.245], scale: [0.025, 0.025, 0.01] },
        ]}
        material={blue}
      />
    </group>
  )
}

function FirewallAppliance({ assets }: { assets: SceneAssets }) {
  const { graphite, chassis, dark, metal, green, amber, blue } = assets.materials
  const ports: Detail[] = Array.from({ length: 8 }, (_, index) => ({
    position: [-0.49 + index * 0.14, -0.04, 0.459],
    scale: [0.095, 0.105, 0.028],
  }))
  const vents: Detail[] = Array.from({ length: 12 }, (_, index) => ({
    position: [-0.72 + index * 0.13, 0.125, 0.458],
    scale: [0.065, 0.018, 0.016],
  }))

  return (
    <group rotation={[0.02, -0.08, 0]}>
      <BoxPart
        assets={assets}
        position={[0, 0, 0]}
        scale={[1.86, 0.48, 0.88]}
        material={graphite}
      />
      <BoxPart
        assets={assets}
        position={[0, 0, 0.45]}
        scale={[1.74, 0.39, 0.035]}
        material={chassis}
      />
      {[-0.95, 0.95].map((x) => (
        <group key={x}>
          <BoxPart
            assets={assets}
            position={[x, 0, 0.37]}
            scale={[0.13, 0.46, 0.1]}
            material={metal}
          />
          {[-0.15, 0.15].map((y) => (
            <CylinderPart
              key={y}
              assets={assets}
              position={[x, y, 0.43]}
              scale={[0.025, 0.02, 0.025]}
              material={dark}
              rotation={[Math.PI / 2, 0, 0]}
            />
          ))}
        </group>
      ))}
      <InstancedDetails assets={assets} details={ports} material={dark} />
      <InstancedDetails assets={assets} details={vents} material={metal} />
      <InstancedDetails
        assets={assets}
        details={ports.map((port) => ({
          position: [port.position[0], 0.055, 0.461],
          scale: [0.018, 0.018, 0.012],
        }))}
        material={green}
      />
      <InstancedDetails
        assets={assets}
        details={[
          { position: [-0.74, -0.13, 0.469], scale: [0.035, 0.025, 0.014] },
          { position: [-0.66, -0.13, 0.469], scale: [0.035, 0.025, 0.014] },
        ]}
        material={blue}
      />
      <InstancedDetails
        assets={assets}
        details={[
          { position: [0.78, 0.17, 0.469], scale: [0.035, 0.025, 0.014] },
        ]}
        material={amber}
      />
    </group>
  )
}

function SurveillanceCamera({ assets }: { assets: SceneAssets }) {
  const { graphite, chassis, dark, metal, dome, green } = assets.materials

  return (
    <group rotation={[0.12, -0.28, 0]}>
      <BoxPart
        assets={assets}
        position={[0, 0.65, -0.02]}
        scale={[0.92, 0.11, 0.64]}
        material={metal}
      />
      <BoxPart
        assets={assets}
        position={[0, 0.56, -0.02]}
        scale={[0.26, 0.22, 0.25]}
        material={graphite}
      />
      <mesh
        geometry={assets.domeGeometry}
        material={dome}
        position={[0, 0.02, 0]}
        scale={[1.34, 0.86, 1.16]}
      />
      <CylinderPart
        assets={assets}
        position={[0, 0.04, 0.44]}
        scale={[0.25, 0.16, 0.25]}
        material={graphite}
        rotation={[Math.PI / 2, 0, 0]}
      />
      <CylinderPart
        assets={assets}
        position={[0, 0.04, 0.54]}
        scale={[0.15, 0.05, 0.15]}
        material={dark}
        rotation={[Math.PI / 2, 0, 0]}
      />
      <mesh
        geometry={assets.torus}
        material={metal}
        position={[0, 0.04, 0.575]}
        scale={[0.28, 0.28, 0.28]}
      />
      <mesh
        geometry={assets.sphere}
        material={green}
        position={[0, 0.04, 0.582]}
        scale={[0.085, 0.085, 0.035]}
      />
      <BoxPart
        assets={assets}
        position={[0, -0.42, -0.02]}
        scale={[0.82, 0.08, 0.46]}
        material={chassis}
      />
    </group>
  )
}

function ConferenceRoomSystem({ assets }: { assets: SceneAssets }) {
  const { graphite, chassis, dark, metal, screen, green, blue } =
    assets.materials

  return (
    <group>
      <BoxPart
        assets={assets}
        position={[0, 0.04, -0.1]}
        scale={[1.78, 1.12, 0.1]}
        material={graphite}
      />
      <BoxPart
        assets={assets}
        position={[0, 0.04, -0.04]}
        scale={[1.67, 1.01, 0.022]}
        material={dark}
      />
      <BoxPart
        assets={assets}
        position={[0, 0.04, -0.022]}
        scale={[1.56, 0.9, 0.012]}
        material={screen}
      />
      <BoxPart
        assets={assets}
        position={[0, -0.58, -0.1]}
        scale={[0.14, 0.2, 0.18]}
        material={metal}
      />
      <BoxPart
        assets={assets}
        position={[0, -0.7, -0.04]}
        scale={[0.64, 0.06, 0.34]}
        material={graphite}
      />
      <BoxPart
        assets={assets}
        position={[0, 0.7, 0.04]}
        scale={[1.15, 0.19, 0.2]}
        material={chassis}
      />
      <CylinderPart
        assets={assets}
        position={[0, 0.7, 0.155]}
        scale={[0.07, 0.07, 0.07]}
        material={dark}
        rotation={[Math.PI / 2, 0, 0]}
      />
      <mesh
        geometry={assets.torus}
        material={metal}
        position={[0, 0.7, 0.2]}
        scale={[0.11, 0.11, 0.11]}
      />
      <mesh
        geometry={assets.sphere}
        material={blue}
        position={[0, 0.7, 0.21]}
        scale={[0.045, 0.045, 0.025]}
      />
      <InstancedDetails
        assets={assets}
        details={[-0.39, -0.2, 0.2, 0.39].map((x) => ({
          position: [x, 0.7, 0.112],
          scale: [0.025, 0.025, 0.018],
        }))}
        material={green}
      />
      <CylinderPart
        assets={assets}
        position={[0.59, -0.52, 0.24]}
        scale={[0.34, 0.12, 0.34]}
        material={graphite}
      />
      <CylinderPart
        assets={assets}
        position={[0.59, -0.455, 0.24]}
        scale={[0.27, 0.025, 0.27]}
        material={metal}
      />
      <InstancedDetails
        assets={assets}
        details={Array.from({ length: 5 }, (_, index) => ({
          position: [-0.15 + index * 0.075, -0.455, 0.24],
          scale: [0.018, 0.012, 0.018],
        }))}
        material={dark}
      />
      <BoxPart
        assets={assets}
        position={[-0.72, -0.54, 0.2]}
        scale={[0.24, 0.4, 0.2]}
        material={chassis}
      />
    </group>
  )
}

function SecurityManagementPanel({ assets }: { assets: SceneAssets }) {
  const { graphite, chassis, dark, metal, screen, green, amber, blue } =
    assets.materials
  const relayRows: Detail[] = Array.from({ length: 6 }, (_, index) => ({
    position: [0.14, 0.03 - index * 0.14, 0.251],
    scale: [0.28, 0.105, 0.04],
  }))
  const terminalPoints: Detail[] = Array.from({ length: 12 }, (_, index) => ({
    position: [
      0.03 + (index % 4) * 0.075,
      0.06 - Math.floor(index / 4) * 0.04,
      0.278,
    ],
    scale: [0.035, 0.018, 0.015],
  }))

  return (
    <group rotation={[0, -0.1, 0]}>
      <BoxPart
        assets={assets}
        position={[-0.08, 0, -0.05]}
        scale={[1.2, 1.7, 0.48]}
        material={graphite}
      />
      <BoxPart
        assets={assets}
        position={[-0.08, 0, 0.2]}
        scale={[1.08, 1.56, 0.04]}
        material={chassis}
      />
      <BoxPart
        assets={assets}
        position={[-0.08, 0.48, 0.23]}
        scale={[0.86, 0.42, 0.035]}
        material={dark}
      />
      <BoxPart
        assets={assets}
        position={[-0.08, 0.48, 0.253]}
        scale={[0.77, 0.33, 0.012]}
        material={screen}
      />
      <InstancedDetails
        assets={assets}
        details={[
          { position: [-0.31, 0.56, 0.264], scale: [0.13, 0.1, 0.01] },
          { position: [-0.1, 0.56, 0.264], scale: [0.13, 0.1, 0.01] },
          { position: [0.11, 0.56, 0.264], scale: [0.13, 0.1, 0.01] },
          { position: [0.29, 0.42, 0.264], scale: [0.22, 0.012, 0.01] },
        ]}
        material={blue}
      />
      <InstancedDetails assets={assets} details={relayRows} material={dark} />
      <InstancedDetails
        assets={assets}
        details={terminalPoints}
        material={metal}
      />
      <InstancedDetails
        assets={assets}
        details={relayRows.map((row) => ({
          position: [-0.03, row.position[1], 0.275],
          scale: [0.025, 0.025, 0.014],
        }))}
        material={green}
      />
      <BoxPart
        assets={assets}
        position={[0.63, -0.12, 0.08]}
        scale={[0.32, 0.78, 0.38]}
        material={graphite}
      />
      <BoxPart
        assets={assets}
        position={[0.63, -0.12, 0.28]}
        scale={[0.25, 0.68, 0.035]}
        material={dark}
      />
      <InstancedDetails
        assets={assets}
        details={Array.from({ length: 12 }, (_, index) => ({
          position: [0.56 + (index % 3) * 0.07, 0.12 - Math.floor(index / 3) * 0.13, 0.303],
          scale: [0.035, 0.035, 0.015],
        }))}
        material={metal}
      />
      <InstancedDetails
        assets={assets}
        details={[
          { position: [0.63, 0.39, 0.303], scale: [0.06, 0.025, 0.014] },
        ]}
        material={amber}
      />
      <BoxPart
        assets={assets}
        position={[-0.08, -0.91, -0.08]}
        scale={[1.34, 0.1, 0.6]}
        material={metal}
      />
    </group>
  )
}

function InfrastructureRack({ assets }: { assets: SceneAssets }) {
  const { graphite, chassis, metal, dark, green, blue } = assets.materials
  const equipmentRows = [-0.62, -0.2, 0.22, 0.62]
  const rackHoles = [-0.8, -0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8].flatMap(
    (y) => [-0.66, 0.66].map((x) => ({
      position: [x, y, 0.38] as Position,
      scale: [0.026, 0.045, 0.012] as Position,
    })),
  )

  return (
    <group rotation={[0.01, -0.12, 0]}>
      {[-0.76, 0.76].map((x) => (
        <group key={x}>
          <BoxPart
            assets={assets}
            position={[x, 0, -0.3]}
            scale={[0.09, 2.12, 0.09]}
            material={graphite}
          />
          <BoxPart
            assets={assets}
            position={[x, 0, 0.35]}
            scale={[0.075, 2.12, 0.09]}
            material={metal}
          />
        </group>
      ))}
      {[-1.02, 1.02].map((y) => (
        <BoxPart
          key={y}
          assets={assets}
          position={[0, y, -0.3]}
          scale={[1.6, 0.08, 0.09]}
          material={graphite}
        />
      ))}
      <BoxPart
        assets={assets}
        position={[0, 0, -0.34]}
        scale={[1.45, 1.92, 0.07]}
        material={dark}
      />
      {equipmentRows.map((y, index) => (
        <group key={y}>
          <BoxPart
            assets={assets}
            position={[0, y, 0.03]}
            scale={[1.28, index === 1 ? 0.32 : 0.28, 0.62]}
            material={index === 2 ? graphite : chassis}
          />
          <BoxPart
            assets={assets}
            position={[0, y, 0.351]}
            scale={[1.18, index === 1 ? 0.25 : 0.21, 0.035]}
            material={dark}
          />
          <InstancedDetails
            assets={assets}
            details={Array.from({ length: 8 }, (_, port) => ({
              position: [-0.48 + port * 0.13, y, 0.372],
              scale: [0.075, 0.105, 0.018],
            }))}
            material={graphite}
          />
          <InstancedDetails
            assets={assets}
            details={[
              { position: [-0.57, y + 0.07, 0.375], scale: [0.022, 0.022, 0.012] },
              { position: [0.56, y + 0.07, 0.375], scale: [0.022, 0.022, 0.012] },
            ]}
            material={green}
          />
        </group>
      ))}
      <InstancedDetails assets={assets} details={rackHoles} material={dark} />
      <BoxPart
        assets={assets}
        position={[0.57, -0.02, -0.03]}
        scale={[0.12, 1.65, 0.48]}
        material={graphite}
      />
      <InstancedDetails
        assets={assets}
        details={Array.from({ length: 10 }, (_, index) => ({
          position: [0.57, -0.7 + index * 0.15, 0.218],
          scale: [0.035, 0.045, 0.018],
        }))}
        material={blue}
      />
      {[-0.46, 0.42].map((x) => (
        <Cable
          key={x}
          points={[
            [x, 0.76, 0.42],
            [x + 0.1, 0.45, 0.47],
            [x + 0.02, 0.12, 0.46],
            [x - 0.04, -0.28, 0.45],
          ]}
          radius={0.014}
          material={x < 0 ? green : graphite}
        />
      ))}
    </group>
  )
}

function IndustrialController({ assets }: { assets: SceneAssets }) {
  const { graphite, chassis, dark, metal, screen, green, amber, blue } =
    assets.materials
  const modulePositions = [-0.72, -0.36, 0, 0.36, 0.72]
  const terminalBlocks: Detail[] = modulePositions.flatMap((x, index) =>
    Array.from({ length: 6 }, (_, row) => ({
      position: [x, 0.22 - row * 0.075, 0.265] as Position,
      scale: [0.25, 0.045, 0.1] as Position,
    })).slice(index === 2 ? 3 : 0),
  )

  return (
    <group rotation={[0.02, -0.08, 0]}>
      <BoxPart
        assets={assets}
        position={[0, -0.22, -0.05]}
        scale={[1.95, 0.12, 0.18]}
        material={metal}
      />
      {modulePositions.map((x, index) => (
        <group key={x}>
          <BoxPart
            assets={assets}
            position={[x, 0.14, 0]}
            scale={[0.32, index === 2 ? 0.92 : 0.76, 0.48]}
            material={index === 2 ? graphite : chassis}
          />
          <BoxPart
            assets={assets}
            position={[x, 0.14, 0.25]}
            scale={[0.27, index === 2 ? 0.84 : 0.68, 0.035]}
            material={dark}
          />
        </group>
      ))}
      <BoxPart
        assets={assets}
        position={[0, 0.32, 0.273]}
        scale={[0.2, 0.18, 0.018]}
        material={screen}
      />
      <InstancedDetails
        assets={assets}
        details={terminalBlocks}
        material={metal}
      />
      <InstancedDetails
        assets={assets}
        details={[-0.72, -0.36, 0.36, 0.72].map((x) => ({
          position: [x, 0.48, 0.269],
          scale: [0.045, 0.045, 0.018],
        }))}
        material={green}
      />
      <InstancedDetails
        assets={assets}
        details={[
          { position: [-0.04, 0.32, 0.286], scale: [0.018, 0.018, 0.01] },
          { position: [0.04, 0.32, 0.286], scale: [0.018, 0.018, 0.01] },
          { position: [0, 0.2, 0.282], scale: [0.04, 0.025, 0.012] },
        ]}
        material={blue}
      />
      <BoxPart
        assets={assets}
        position={[0.08, 0.76, -0.02]}
        scale={[0.56, 0.32, 0.46]}
        material={graphite}
      />
      <BoxPart
        assets={assets}
        position={[0.08, 0.76, 0.218]}
        scale={[0.45, 0.22, 0.025]}
        material={dark}
      />
      <InstancedDetails
        assets={assets}
        details={Array.from({ length: 4 }, (_, index) => ({
          position: [-0.06 + index * 0.09, 0.76, 0.235],
          scale: [0.045, 0.06, 0.012],
        }))}
        material={amber}
      />
      <Cable
        points={[
          [-0.72, -0.25, 0.08],
          [-0.76, -0.48, 0.25],
          [-0.58, -0.62, 0.3],
          [-0.35, -0.25, 0.08],
        ]}
        radius={0.012}
        material={blue}
      />
      <Cable
        points={[
          [0.72, -0.25, 0.08],
          [0.76, -0.48, 0.25],
          [0.58, -0.62, 0.3],
          [0.35, -0.25, 0.08],
        ]}
        radius={0.012}
        material={amber}
      />
    </group>
  )
}

function ServiceModel({
  slug,
  assets,
}: {
  slug: string
  assets: SceneAssets
}) {
  switch (slug) {
    case 'cloud-solutions':
      return <CloudInfrastructure assets={assets} />
    case 'it-strategy-solutions':
      return <StrategyWorkstation assets={assets} />
    case 'biometric-solutions':
      return <BiometricTerminal assets={assets} />
    case 'firewall-security':
      return <FirewallAppliance assets={assets} />
    case 'surveillance-system':
      return <SurveillanceCamera assets={assets} />
    case 'video-conferencing':
      return <ConferenceRoomSystem assets={assets} />
    case 'security-management':
      return <SecurityManagementPanel assets={assets} />
    case 'infrastructure-solutions':
      return <InfrastructureRack assets={assets} />
    case 'industrial-iot':
      return <IndustrialController assets={assets} />
    default:
      return null
  }
}

function ServiceSculpture({ slug }: { slug: string }) {
  const groupRef = useRef<THREE.Group>(null)
  const assets = useMemo(createSceneAssets, [])

  useEffect(
    () => () => {
      assets.box.dispose()
      assets.cylinder.dispose()
      assets.sphere.dispose()
      assets.domeGeometry.dispose()
      assets.torus.dispose()
      Object.values(assets.materials).forEach((material) => material.dispose())
    },
    [assets],
  )

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return
    const elapsed = clock.getElapsedTime()
    groupRef.current.rotation.y += delta * 0.065
    groupRef.current.position.y = Math.sin(elapsed * 0.6) * 0.018
  })

  return (
    <group ref={groupRef} position={[0.75, 0, 0]} scale={0.85}>
      <ServiceModel slug={slug} assets={assets} />
    </group>
  )
}

export default function ServiceDetail3D({ slug }: { slug: string }) {
  const { containerRef, canRender3D, inView, isMobile } =
    useSceneCapabilities()

  if (!canRender3D || isMobile) return null

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.25]}
        frameloop={inView ? 'always' : 'demand'}
        camera={{ position: [0, 0.2, 4.6], fov: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <ambientLight intensity={0.82} />
        <directionalLight
          position={[4, 5, 4]}
          intensity={1.9}
          color="#ffffff"
        />
        <directionalLight
          position={[-3, 1, 2]}
          intensity={0.9}
          color="#b6c0c2"
        />
        <pointLight position={[2, 1, 2]} intensity={0.78} color="#9bd400" />
        <ServiceSculpture slug={slug} />
      </Canvas>
    </div>
  )
}
