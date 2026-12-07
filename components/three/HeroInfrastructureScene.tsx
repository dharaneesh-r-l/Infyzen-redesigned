'use client'

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import Image from 'next/image'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { useSceneCapabilities } from './useWebGLSupport'

interface RackUnitSpec {
  position: [number, number, number]
  size: [number, number, number]
  rotationY: number
  hasGlassBay: boolean
  accentLevel: number
  equipment: RackModuleType[]
}

type RackModuleType = 'compute' | 'storage' | 'network' | 'blank'

interface HardwareDetail {
  position: [number, number, number]
  scale: [number, number, number]
  rotation?: [number, number, number]
  color?: string
}

interface SceneMaterials {
  shell: THREE.MeshStandardMaterial
  frame: THREE.MeshStandardMaterial
  compute: THREE.MeshStandardMaterial
  storage: THREE.MeshStandardMaterial
  network: THREE.MeshStandardMaterial
  blank: THREE.MeshStandardMaterial
  glass: THREE.MeshPhysicalMaterial
  vent: THREE.MeshStandardMaterial
  drive: THREE.MeshStandardMaterial
  port: THREE.MeshStandardMaterial
  connector: THREE.MeshStandardMaterial
  patchCable: THREE.MeshStandardMaterial
  screw: THREE.MeshStandardMaterial
  led: THREE.MeshStandardMaterial
}

interface SceneGeometry {
  box: THREE.BoxGeometry
  circle: THREE.CircleGeometry
  fanRing: THREE.TorusGeometry
}

function createSceneMaterials(): SceneMaterials {
  return {
    shell: new THREE.MeshStandardMaterial({
      color: '#343d45',
      metalness: 0.42,
      roughness: 0.62,
    }),
    frame: new THREE.MeshStandardMaterial({
      color: '#929ba2',
      metalness: 0.76,
      roughness: 0.38,
    }),
    compute: new THREE.MeshStandardMaterial({
      color: '#303a42',
      metalness: 0.38,
      roughness: 0.52,
    }),
    storage: new THREE.MeshStandardMaterial({
      color: '#3b454d',
      metalness: 0.42,
      roughness: 0.48,
    }),
    network: new THREE.MeshStandardMaterial({
      color: '#28343c',
      metalness: 0.44,
      roughness: 0.48,
    }),
    blank: new THREE.MeshStandardMaterial({
      color: '#2b343a',
      metalness: 0.42,
      roughness: 0.56,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: '#a3b0b8',
      metalness: 0.08,
      roughness: 0.2,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
      side: THREE.DoubleSide,
      clearcoat: 0.7,
      clearcoatRoughness: 0.2,
    }),
    vent: new THREE.MeshStandardMaterial({
      color: '#080c10',
      metalness: 0.22,
      roughness: 0.58,
    }),
    drive: new THREE.MeshStandardMaterial({
      color: '#090d11',
      metalness: 0.44,
      roughness: 0.3,
    }),
    port: new THREE.MeshStandardMaterial({
      color: '#080c10',
      metalness: 0.52,
      roughness: 0.28,
    }),
    connector: new THREE.MeshStandardMaterial({
      color: '#3c464e',
      metalness: 0.42,
      roughness: 0.4,
    }),
    patchCable: new THREE.MeshStandardMaterial({
      color: '#252d33',
      metalness: 0.12,
      roughness: 0.72,
    }),
    screw: new THREE.MeshStandardMaterial({
      color: '#c0c6c9',
      metalness: 0.84,
      roughness: 0.26,
    }),
    led: new THREE.MeshStandardMaterial({
      color: '#ecf2e3',
      emissive: '#78a91b',
      emissiveIntensity: 0.48,
      roughness: 0.24,
    }),
  }
}

function createSceneGeometry(): SceneGeometry {
  return {
    box: new THREE.BoxGeometry(1, 1, 1),
    circle: new THREE.CircleGeometry(1, 16),
    fanRing: new THREE.TorusGeometry(1, 0.07, 4, 16),
  }
}

const NETWORK_PORT_COUNT = 12
const PATCH_CABLE_PORTS = [2, 8]

function getNetworkPortX(moduleWidth: number, column: number) {
  const span = moduleWidth * 0.66
  return -span / 2 + (span * column) / (NETWORK_PORT_COUNT - 1)
}

function StudioEnvironment({ enabled }: { enabled: boolean }) {
  const { gl, scene } = useThree()

  useEffect(() => {
    if (!enabled) return

    const generator = new THREE.PMREMGenerator(gl)
    const room = new RoomEnvironment()
    const environment = generator.fromScene(room, 0.04)
    const previousEnvironment = scene.environment
    scene.environment = environment.texture

    return () => {
      scene.environment = previousEnvironment
      environment.dispose()
      room.dispose()
      generator.dispose()
    }
  }, [enabled, gl, scene])

  return null
}

const ENTERPRISE_RACKS: RackUnitSpec[] = [
  {
    position: [2.45, 1.55, -0.35],
    size: [1.18, 3.6, 1.05],
    rotationY: -0.36,
    hasGlassBay: true,
    accentLevel: 1.15,
    equipment: [
      'compute',
      'storage',
      'compute',
      'network',
      'compute',
      'blank',
      'network',
      'storage',
      'compute',
    ],
  },
  {
    position: [3.95, 1.25, -1.35],
    size: [0.95, 2.95, 0.9],
    rotationY: -0.44,
    hasGlassBay: true,
    accentLevel: 0.85,
    equipment: [
      'storage',
      'storage',
      'compute',
      'compute',
      'network',
      'compute',
      'blank',
    ],
  },
  {
    position: [1.05, 1.1, -1.75],
    size: [0.92, 2.65, 0.88],
    rotationY: -0.22,
    hasGlassBay: false,
    accentLevel: 0.75,
    equipment: [
      'network',
      'network',
      'compute',
      'blank',
      'compute',
      'network',
    ],
  },
  {
    position: [4.85, 0.9, 0.35],
    size: [0.84, 2.2, 0.82],
    rotationY: -0.56,
    hasGlassBay: false,
    accentLevel: 0.65,
    equipment: ['compute', 'blank', 'network', 'compute', 'storage'],
  },
  {
    position: [2.9, 0.78, 1.45],
    size: [0.8, 1.95, 0.78],
    rotationY: -0.28,
    hasGlassBay: true,
    accentLevel: 0.7,
    equipment: ['compute', 'storage', 'network', 'compute', 'blank'],
  },
]

const CONDUIT_PATHS: [number, number, number][][] = [
  [
    [1.82, 3.42, -0.7],
    [1.82, 3.56, -0.7],
    [2.18, 3.56, -0.7],
    [2.45, 3.03, -0.35],
  ],
  [
    [3.15, 2.9, -1.7],
    [3.28, 3.16, -1.7],
    [3.75, 3.16, -1.5],
    [3.95, 2.72, -1.35],
  ],
  [
    [0.82, 2.25, -1.75],
    [0.86, 2.48, -1.75],
    [1.04, 2.48, -1.75],
    [1.05, 2.24, -1.75],
  ],
]

function DetailInstances({
  details,
  geometry,
  material,
}: {
  details: HardwareDetail[]
  geometry: THREE.BufferGeometry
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
      if (detail.color) mesh.setColorAt(index, new THREE.Color(detail.color))
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    mesh.computeBoundingSphere()
  }, [details, dummy])

  if (details.length === 0) return null

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, details.length]}
      castShadow={false}
      receiveShadow={false}
    />
  )
}

function EnterpriseRackUnit({
  spec,
  materials,
  geometry,
}: {
  spec: RackUnitSpec
  materials: SceneMaterials
  geometry: SceneGeometry
}) {
  const [w, h, d] = spec.size
  const moduleWidth = w * 0.82
  const modulePitch = (h * 0.82) / spec.equipment.length
  const moduleHeight = modulePitch * 0.88
  const frontZ = d * 0.5 + 0.026

  const patchCableGeometries = useMemo(() => {
    if (spec.hasGlassBay) return []

    return spec.equipment.flatMap((type, index) => {
      if (type !== 'network') return []

      const y = -h * 0.41 + modulePitch * (index + 0.5)
      return PATCH_CABLE_PORTS.map((portIndex) => {
        const x = getNetworkPortX(moduleWidth, portIndex)
        const side = portIndex < NETWORK_PORT_COUNT / 2 ? -1 : 1
        const channelX = side * w * 0.535
        const points = [
          new THREE.Vector3(x, y, frontZ + 0.044),
          new THREE.Vector3(x + side * 0.025, y + 0.025, frontZ + 0.07),
          new THREE.Vector3(channelX, y + 0.01, frontZ + 0.062),
          new THREE.Vector3(channelX, y - 0.095, frontZ + 0.062),
        ]
        return new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3(points),
          12,
          0.007,
          5,
          false,
        )
      })
    })
  }, [frontZ, h, modulePitch, moduleWidth, spec.equipment, spec.hasGlassBay])

  useEffect(() => {
    return () => patchCableGeometries.forEach((cable) => cable.dispose())
  }, [patchCableGeometries])

  const details = useMemo(() => {
    const vents: HardwareDetail[] = []
    const fanFaces: HardwareDetail[] = []
    const fanRings: HardwareDetail[] = []
    const fanHubs: HardwareDetail[] = []
    const fanSpokes: HardwareDetail[] = []
    const drives: HardwareDetail[] = []
    const driveFrames: HardwareDetail[] = []
    const driveHandles: HardwareDetail[] = []
    const railPerforations: HardwareDetail[] = []
    const portFrames: HardwareDetail[] = []
    const ports: HardwareDetail[] = []
    const connectors: HardwareDetail[] = []
    const uplinkFrames: HardwareDetail[] = []
    const uplinks: HardwareDetail[] = []
    const leds: HardwareDetail[] = []
    const screws: HardwareDetail[] = []
    const cableManagerSlots: HardwareDetail[] = []

    spec.equipment.forEach((type, index) => {
      const y = -h * 0.41 + modulePitch * (index + 0.5)
      for (const side of [-1, 1]) {
        for (const row of [-1, 0, 1]) {
          railPerforations.push({
            position: [
              side * w * 0.44,
              y + row * moduleHeight * 0.29,
              frontZ + 0.043,
            ],
            scale: [w * 0.011, moduleHeight * 0.055, 0.003],
          })
        }
      }

      if (!spec.hasGlassBay && type === 'network') {
        for (const side of [-1, 1]) {
          for (const offset of [-0.22, 0.22]) {
            cableManagerSlots.push({
              position: [
                side * w * 0.535,
                y + offset * moduleHeight,
                d * 0.5 + 0.074,
              ],
              scale: [w * 0.035, moduleHeight * 0.08, 0.003],
            })
          }
        }
      }

      if (type === 'blank') return

      const ventCount = type === 'storage' ? 14 : 0
      const ventStart = -moduleWidth * 0.43
      const ventSpan = moduleWidth * 0.36

      for (let column = 0; column < ventCount; column++) {
        const x = ventStart + (ventSpan * column) / (ventCount - 1)
        for (const row of [-1, 1]) {
          vents.push({
            position: [x, y + row * moduleHeight * 0.22, frontZ + 0.025],
            scale: [moduleWidth * 0.018, moduleHeight * 0.035, 0.004],
          })
        }
      }

      if (type === 'compute') {
        const fanRadius = Math.min(moduleHeight * 0.22, moduleWidth * 0.072)
        for (let fan = 0; fan < 3; fan++) {
          const x = moduleWidth * (-0.33 + fan * 0.15)
          fanFaces.push({
            position: [x, y, frontZ + 0.027],
            scale: [fanRadius, fanRadius, 1],
          })
          fanRings.push({
            position: [x, y, frontZ + 0.031],
            scale: [fanRadius, fanRadius, fanRadius],
          })
          fanHubs.push({
            position: [x, y, frontZ + 0.036],
            scale: [fanRadius * 0.2, fanRadius * 0.2, 1],
          })
          for (let spoke = 0; spoke < 3; spoke++) {
            const angle = (spoke * Math.PI * 2) / 3
            const spokeCenter = fanRadius * 0.55
            fanSpokes.push({
              position: [
                x + Math.cos(angle) * spokeCenter,
                y + Math.sin(angle) * spokeCenter,
                frontZ + 0.034,
              ],
              scale: [fanRadius * 0.72, fanRadius * 0.045, 0.004],
              rotation: [0, 0, angle],
            })
          }
        }
      }

      if (type === 'storage' || type === 'compute') {
        const driveColumns = type === 'storage' ? 4 : 2
        const driveRows = type === 'storage' ? 2 : 1
        const driveWidth = moduleWidth * (type === 'storage' ? 0.087 : 0.102)
        const driveHeight = moduleHeight * (type === 'storage' ? 0.29 : 0.42)

        for (let row = 0; row < driveRows; row++) {
          for (let column = 0; column < driveColumns; column++) {
            const x =
              moduleWidth * (type === 'storage' ? 0.13 : 0.12) +
              column * moduleWidth * (type === 'storage' ? 0.09 : 0.13)
            const driveY =
              y + (row - (driveRows - 1) / 2) * moduleHeight * 0.4
            driveFrames.push({
              position: [x, driveY, frontZ + 0.024],
              scale: [driveWidth * 1.14, driveHeight * 1.2, 0.004],
            })
            drives.push({
              position: [x, driveY, frontZ + 0.029],
              scale: [driveWidth, driveHeight, 0.012],
            })
            driveHandles.push({
              position: [
                x + driveWidth * 0.23,
                driveY,
                frontZ + 0.037,
              ],
              scale: [driveWidth * 0.16, driveHeight * 0.5, 0.004],
            })
          }
        }
      }

      if (type === 'network') {
        for (let column = 0; column < NETWORK_PORT_COUNT; column++) {
          const x = getNetworkPortX(moduleWidth, column)
          const portWidth = moduleWidth * 0.036
          portFrames.push({
            position: [x, y, frontZ + 0.028],
            scale: [portWidth * 1.18, moduleHeight * 0.3, 0.008],
          })
          ports.push({
            position: [x, y, frontZ + 0.034],
            scale: [portWidth * 0.78, moduleHeight * 0.23, 0.014],
          })
          if (!spec.hasGlassBay && PATCH_CABLE_PORTS.includes(column)) {
            connectors.push({
              position: [x, y, frontZ + 0.048],
              scale: [portWidth * 0.92, moduleHeight * 0.26, 0.018],
            })
          }
          if (column % 3 === 0) {
            leds.push({
              position: [x, y + moduleHeight * 0.28, frontZ + 0.04],
              scale: [0.012, 0.009, 0.006],
              color: '#83a65a',
            })
          }
        }

        for (const row of [-1, 1]) {
          const x = moduleWidth * 0.405
          const uplinkY = y + row * moduleHeight * 0.19
          uplinkFrames.push({
            position: [x, uplinkY, frontZ + 0.028],
            scale: [moduleWidth * 0.052, moduleHeight * 0.38, 0.008],
          })
          uplinks.push({
            position: [x, uplinkY, frontZ + 0.034],
            scale: [moduleWidth * 0.036, moduleHeight * 0.28, 0.014],
          })
        }
      } else {
        leds.push({
          position: [moduleWidth * 0.42, y, frontZ + 0.04],
          scale: [0.012, 0.012, 0.006],
          color: spec.accentLevel > 0.9 ? '#a4bf70' : '#8dabb5',
        })
      }

      for (const x of [-1, 1]) {
        for (const row of [-1, 1]) {
          screws.push({
            position: [
              x * moduleWidth * 0.47,
              y + row * moduleHeight * 0.36,
              frontZ + 0.026,
            ],
            scale: [0.009, 0.009, 0.004],
          })
        }
      }
    })

    return {
      vents,
      fanFaces,
      fanRings,
      fanHubs,
      fanSpokes,
      drives,
      driveFrames,
      driveHandles,
      railPerforations,
      portFrames,
      ports,
      connectors,
      uplinkFrames,
      uplinks,
      leds,
      screws,
      cableManagerSlots,
    }
  }, [d, frontZ, h, moduleHeight, modulePitch, moduleWidth, spec.accentLevel, spec.equipment, spec.hasGlassBay, w])

  return (
    <group position={spec.position} rotation={[0, spec.rotationY, 0]}>
      <mesh
        geometry={geometry.box}
        material={materials.shell}
        castShadow
        receiveShadow
        position={[0, -(h * 0.5 + 0.055), 0]}
        scale={[w * 1.1, 0.11, d * 1.08]}
      />

      <mesh
        geometry={geometry.box}
        material={materials.shell}
        castShadow
        receiveShadow
        position={[-w * 0.48, 0, 0]}
        scale={[w * 0.04, h, d]}
      />
      <mesh
        geometry={geometry.box}
        material={materials.shell}
        castShadow
        receiveShadow
        position={[w * 0.48, 0, 0]}
        scale={[w * 0.04, h, d]}
      />
      <mesh
        geometry={geometry.box}
        material={materials.shell}
        castShadow
        position={[0, 0, -d * 0.48]}
        scale={[w * 0.94, h * 0.98, d * 0.04]}
      />

      {[-1, 1].map((side) => (
        <mesh
          key={`rail-${side}`}
          geometry={geometry.box}
          material={materials.frame}
          castShadow
          position={[side * w * 0.44, 0, d * 0.5 + 0.044]}
          scale={[w * 0.035, h * 0.91, 0.052]}
        />
      ))}

      {spec.equipment.map((type, index) => {
        const y = -h * 0.41 + modulePitch * (index + 0.5)
        const material = materials[type]
        return (
          <mesh
            key={`${type}-${index}`}
            geometry={geometry.box}
            material={material}
            castShadow
            receiveShadow
            position={[0, y, frontZ]}
            scale={[moduleWidth, moduleHeight, 0.045]}
          />
        )
      })}

      <mesh
        geometry={geometry.box}
        material={materials.shell}
        castShadow
        position={[0, h * 0.5 + 0.012, 0]}
        scale={[w * 1.04, 0.045, d * 1.04]}
      />

      {spec.hasGlassBay && (
        <>
          <mesh
            geometry={geometry.box}
            material={materials.glass}
            position={[0, 0, d * 0.5 + 0.092]}
            scale={[w * 0.88, h * 0.9, 0.012]}
          />
          {[-1, 1].map((side) => (
            <mesh
              key={`door-frame-${side}`}
              geometry={geometry.box}
              material={materials.frame}
              position={[side * w * 0.45, 0, d * 0.5 + 0.105]}
              scale={[w * 0.018, h * 0.91, 0.018]}
            />
          ))}
          <mesh
            geometry={geometry.box}
            material={materials.connector}
            position={[w * 0.35, 0, d * 0.5 + 0.118]}
            scale={[w * 0.026, h * 0.2, 0.012]}
          />
          <mesh
            geometry={geometry.box}
            material={materials.frame}
            position={[w * 0.35, 0, d * 0.5 + 0.128]}
            scale={[w * 0.012, h * 0.14, 0.012]}
          />
          {[-1, 1].map((side) => (
            <mesh
              key={`door-hinge-${side}`}
              geometry={geometry.box}
              material={materials.frame}
              position={[-w * 0.45, side * h * 0.34, d * 0.5 + 0.12]}
              scale={[w * 0.022, h * 0.045, 0.022]}
            />
          ))}
        </>
      )}

      {!spec.hasGlassBay && spec.equipment.includes('network') && (
        <>
          {[-1, 1].map((side) => (
            <mesh
              key={`cable-manager-${side}`}
              geometry={geometry.box}
              material={materials.connector}
              position={[side * w * 0.535, 0, d * 0.5 + 0.04]}
              scale={[w * 0.07, h * 0.86, 0.07]}
            />
          ))}
          <DetailInstances
            details={details.cableManagerSlots}
            geometry={geometry.box}
            material={materials.vent}
          />
        </>
      )}

      <DetailInstances details={details.vents} geometry={geometry.box} material={materials.vent} />
      <DetailInstances details={details.fanFaces} geometry={geometry.circle} material={materials.vent} />
      <DetailInstances details={details.fanRings} geometry={geometry.fanRing} material={materials.frame} />
      <DetailInstances details={details.fanSpokes} geometry={geometry.box} material={materials.frame} />
      <DetailInstances details={details.fanHubs} geometry={geometry.circle} material={materials.connector} />
      <DetailInstances details={details.drives} geometry={geometry.box} material={materials.drive} />
      <DetailInstances details={details.driveFrames} geometry={geometry.box} material={materials.frame} />
      <DetailInstances details={details.driveHandles} geometry={geometry.box} material={materials.frame} />
      <DetailInstances details={details.railPerforations} geometry={geometry.box} material={materials.vent} />
      <DetailInstances details={details.portFrames} geometry={geometry.box} material={materials.frame} />
      <DetailInstances details={details.ports} geometry={geometry.box} material={materials.port} />
      <DetailInstances details={details.connectors} geometry={geometry.box} material={materials.connector} />
      <DetailInstances details={details.uplinkFrames} geometry={geometry.box} material={materials.frame} />
      <DetailInstances details={details.uplinks} geometry={geometry.box} material={materials.connector} />
      <DetailInstances details={details.leds} geometry={geometry.box} material={materials.led} />
      <DetailInstances details={details.screws} geometry={geometry.box} material={materials.screw} />
      {patchCableGeometries.map((cable, index) => (
        <mesh
          key={`patch-cable-${index}`}
          geometry={cable}
          material={materials.patchCable}
        />
      ))}
    </group>
  )
}

function StatusLightActivity({ material }: { material: THREE.MeshStandardMaterial }) {
  useFrame(({ clock }) => {
    material.emissiveIntensity = 0.42 + Math.sin(clock.elapsedTime * 1.1) * 0.07
  })

  return null
}

function StructuralPortalFrames() {
  const traySections = useMemo(() => [-1.8, -0.9, 0, 0.9, 1.8], [])
  return (
    <group position={[2.6, 0, -0.3]} rotation={[0, -0.35, 0]}>
      {[-1, 1].map((side) => (
        <mesh key={`tray-rail-${side}`} position={[side * 0.24, 3.78, 0]}>
          <boxGeometry args={[0.035, 0.045, 4.8]} />
          <meshStandardMaterial
            color="#303a43"
            metalness={0.62}
            roughness={0.42}
          />
        </mesh>
      ))}
      {traySections.map((z) => (
        <mesh key={`tray-rung-${z}`} position={[0, 3.78, z]}>
          <boxGeometry args={[0.52, 0.025, 0.035]} />
          <meshStandardMaterial
            color="#303a43"
            metalness={0.62}
            roughness={0.42}
          />
        </mesh>
      ))}
      {[-1, 1].map((side) =>
        [-1.7, 1.7].map((z) => (
          <mesh
            key={`tray-hanger-${side}-${z}`}
            position={[side * 0.24, 3.52, z]}
          >
            <boxGeometry args={[0.022, 0.5, 0.022]} />
            <meshStandardMaterial
              color="#29333c"
              metalness={0.58}
              roughness={0.46}
            />
          </mesh>
        )),
      )}
    </group>
  )
}

function FiberConduitsAndPulses() {
  const pulseCount = 8
  const instancedRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const tangent = useMemo(() => new THREE.Vector3(), [])
  const up = useMemo(() => new THREE.Vector3(0, 1, 0), [])
  const quat = useMemo(() => new THREE.Quaternion(), [])

  const curves = useMemo(
    () =>
      CONDUIT_PATHS.map(
        (pts) =>
          new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))),
      ),
    [],
  )

  const tubeGeometries = useMemo(
    () =>
      curves.map(
        (curve) => new THREE.TubeGeometry(curve, 36, 0.014, 6, false),
      ),
    [curves],
  )

  const seeds = useMemo(
    () =>
      Array.from({ length: pulseCount }, (_, i) => ({
        curveIndex: i % curves.length,
        offset: i / pulseCount + (i % 3) * 0.09,
        speed: 0.035 + (i % 3) * 0.008,
      })),
    [curves.length],
  )

  useEffect(() => {
    return () => {
      tubeGeometries.forEach((g) => g.dispose())
    }
  }, [tubeGeometries])

  useFrame(({ clock }) => {
    const mesh = instancedRef.current
    if (!mesh) return
    const t = clock.elapsedTime

    for (let i = 0; i < pulseCount; i++) {
      const seed = seeds[i]
      const u = (t * seed.speed + seed.offset) % 1
      const curve = curves[seed.curveIndex]
      const point = curve.getPointAt(u)
      tangent.copy(curve.getTangentAt(u)).normalize()
      quat.setFromUnitVectors(up, tangent)

      dummy.position.copy(point)
      dummy.quaternion.copy(quat)
      dummy.scale.set(1, 1, 1)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <group>
      {tubeGeometries.map((geo, idx) => (
        <mesh key={idx} geometry={geo}>
          <meshStandardMaterial
            color={idx % 2 === 0 ? '#303b42' : '#34414a'}
            roughness={0.62}
            metalness={0.28}
          />
        </mesh>
      ))}

      <instancedMesh
        ref={instancedRef}
        args={[undefined, undefined, pulseCount]}
      >
        <capsuleGeometry args={[0.009, 0.045, 3, 5]} />
        <meshStandardMaterial
          color="#a8c87a"
          emissive="#6c922e"
          emissiveIntensity={0.24}
          roughness={0.35}
        />
      </instancedMesh>
    </group>
  )
}

function ArchitecturalDatumPlane() {
  return (
    <group position={[2.1, -0.34, -0.2]}>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[28, 28]} />
        <meshStandardMaterial
          color="#151b20"
          metalness={0.16}
          roughness={0.72}
        />
      </mesh>
    </group>
  )
}

function ServerRoomBackdrop() {
  const wallSeams = useMemo(() => [-3, -1.5, 0, 1.5, 3], [])

  return (
    <group>
      <mesh position={[2.5, 2, -4.4]}>
        <boxGeometry args={[12, 4.7, 0.16]} />
        <meshStandardMaterial
          color="#1c242a"
          metalness={0.28}
          roughness={0.74}
        />
      </mesh>
      {wallSeams.map((offset) => (
        <mesh key={offset} position={[2.5 + offset, 2, -4.29]}>
          <boxGeometry args={[0.012, 4.45, 0.018]} />
          <meshStandardMaterial color="#2a343b" roughness={0.58} />
        </mesh>
      ))}
      <mesh position={[2.5, 4.27, -1.7]}>
        <boxGeometry args={[5.2, 0.025, 0.09]} />
        <meshStandardMaterial
          color="#8798a4"
          emissive="#71828e"
          emissiveIntensity={0.16}
          roughness={0.48}
        />
      </mesh>
    </group>
  )
}

function ServerRoom() {
  const materials = useMemo(createSceneMaterials, [])
  const geometry = useMemo(createSceneGeometry, [])

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((material) => material.dispose())
      Object.values(geometry).forEach((item) => item.dispose())
    }
  }, [geometry, materials])

  return (
    <>
      <StatusLightActivity material={materials.led} />
      <ServerRoomBackdrop />
      <ArchitecturalDatumPlane />
      <StructuralPortalFrames />
      {ENTERPRISE_RACKS.map((rack) => (
        <EnterpriseRackUnit
          key={rack.position.join(',')}
          spec={rack}
          materials={materials}
          geometry={geometry}
        />
      ))}
      <FiberConduitsAndPulses />
    </>
  )
}

function CameraChoreography({ isMobile }: { isMobile: boolean }) {
  const { camera } = useThree()
  const pointer = useRef({ x: 0, y: 0 })
  const scrollProgress = useRef(0)

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    const onScroll = () => {
      const maxScroll = Math.max(window.innerHeight, 720)
      scrollProgress.current = Math.min(
        1,
        Math.max(0, window.scrollY / maxScroll),
      )
    }

    onScroll()
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useFrame((_, delta) => {
    const baseX = isMobile ? 2.2 : 0.35
    const baseY = isMobile ? 2.45 : 2.05
    const baseZ = isMobile ? 7.5 : 6.45

    const s = scrollProgress.current
    const targetX = baseX + pointer.current.x * 0.34 + s * 1.1
    const targetY = baseY - pointer.current.y * 0.2 + s * 0.7
    const targetZ = baseZ - s * 1.5

    const damp = 1 - Math.exp(-3.0 * delta)
    camera.position.x += (targetX - camera.position.x) * damp
    camera.position.y += (targetY - camera.position.y) * damp
    camera.position.z += (targetZ - camera.position.z) * damp
    camera.lookAt(isMobile ? 2.45 : 2.35, 1.25 - s * 0.15, -0.35)
  })

  return null
}

export default function HeroInfrastructureScene() {
  const { containerRef, canRender3D, capabilitiesReady, inView, isMobile } =
    useSceneCapabilities()

  return (
    <div
      ref={containerRef}
      className="hero-canvas-layer"
      style={{ opacity: 1, mixBlendMode: 'normal' }}
      aria-hidden="true"
    >
      {capabilitiesReady && !canRender3D && (
        <div className="hero-image-layer">
          <Image
            src="/hero-infrastructure.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-image"
          />
        </div>
      )}
      {canRender3D && (
        <Canvas
          shadows={isMobile ? false : { type: THREE.PCFShadowMap }}
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          frameloop={inView ? 'always' : 'demand'}
          camera={{ position: [0.35, 2.05, 6.45], fov: 40, near: 0.1, far: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <color attach="background" args={['#151b20']} />
          <StudioEnvironment enabled={!isMobile} />
          <fog attach="fog" args={['#12171c', 6.5, 16.5]} />
          <ambientLight intensity={0.7} color="#c4d3df" />
          <directionalLight
            castShadow={!isMobile}
            position={[-4, 8, 5]}
            intensity={2.7}
            color="#eaf2f8"
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-camera-far={24}
            shadow-bias={-0.0001}
          />
          <directionalLight position={[6, 4, -4]} intensity={0.12} color="#9bd400" />
          <directionalLight position={[0, 3, -6]} intensity={0.82} color="#9aaab6" />
          <pointLight position={[1.3, 2.8, 2.4]} intensity={6} distance={9} color="#c9d5dd" />

          <CameraChoreography isMobile={isMobile} />
          <ServerRoom />
        </Canvas>
      )}
    </div>
  )
}
