'use client'

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import type { ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { useSceneCapabilities } from './useWebGLSupport'

type Position = [number, number, number]

interface HardwareDetail {
  position: Position
  scale: Position
  rotation?: Position
  color?: string
}

interface CablePath {
  points: Position[]
  color: string
}

interface SceneMaterials {
  rack: THREE.MeshStandardMaterial
  chassis: THREE.MeshStandardMaterial
  face: THREE.MeshStandardMaterial
  frame: THREE.MeshStandardMaterial
  dark: THREE.MeshStandardMaterial
  port: THREE.MeshStandardMaterial
  vent: THREE.MeshStandardMaterial
  label: THREE.MeshStandardMaterial
  greenLed: THREE.MeshStandardMaterial
  amberLed: THREE.MeshStandardMaterial
  blueLed: THREE.MeshStandardMaterial
}

interface SceneGeometry {
  box: THREE.BoxGeometry
  circle: THREE.CircleGeometry
}

function createSceneMaterials(): SceneMaterials {
  return {
    rack: new THREE.MeshStandardMaterial({
      color: '#273239',
      metalness: 0.58,
      roughness: 0.54,
    }),
    chassis: new THREE.MeshStandardMaterial({
      color: '#303c44',
      metalness: 0.56,
      roughness: 0.46,
    }),
    face: new THREE.MeshStandardMaterial({
      color: '#45525a',
      metalness: 0.48,
      roughness: 0.46,
    }),
    frame: new THREE.MeshStandardMaterial({
      color: '#a2adb2',
      metalness: 0.78,
      roughness: 0.36,
    }),
    dark: new THREE.MeshStandardMaterial({
      color: '#131a1f',
      metalness: 0.28,
      roughness: 0.52,
    }),
    port: new THREE.MeshStandardMaterial({
      color: '#080d11',
      metalness: 0.2,
      roughness: 0.42,
    }),
    vent: new THREE.MeshStandardMaterial({
      color: '#0c1115',
      metalness: 0.18,
      roughness: 0.62,
    }),
    label: new THREE.MeshStandardMaterial({
      color: '#7c898f',
      metalness: 0.42,
      roughness: 0.54,
    }),
    greenLed: new THREE.MeshStandardMaterial({
      color: '#a3c95b',
      emissive: '#587a1d',
      emissiveIntensity: 0.3,
      roughness: 0.32,
    }),
    amberLed: new THREE.MeshStandardMaterial({
      color: '#c6a06a',
      emissive: '#76512d',
      emissiveIntensity: 0.22,
      roughness: 0.36,
    }),
    blueLed: new THREE.MeshStandardMaterial({
      color: '#83aab4',
      emissive: '#426d78',
      emissiveIntensity: 0.22,
      roughness: 0.36,
    }),
  }
}

function createSceneGeometry(): SceneGeometry {
  return {
    box: new THREE.BoxGeometry(1, 1, 1),
    circle: new THREE.CircleGeometry(1, 12),
  }
}

function InstancedDetails({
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

function CableBundle({
  paths,
  radius,
}: {
  paths: CablePath[]
  radius: number
}) {
  const geometry = useMemo(() => {
    const cableGeometries = paths.map((path) => {
      const curve = new THREE.CatmullRomCurve3(
        path.points.map((point) => new THREE.Vector3(...point)),
      )
      const cable = new THREE.TubeGeometry(curve, 20, radius, 5, false)
      const color = new THREE.Color(path.color)
      const colors = new Float32Array(
        cable.getAttribute('position').count * 3,
      )
      for (let index = 0; index < colors.length; index += 3) {
        colors[index] = color.r
        colors[index + 1] = color.g
        colors[index + 2] = color.b
      }
      cable.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
      return cable
    })

    try {
      const merged = mergeGeometries(cableGeometries, false)
      if (!merged) throw new Error('Unable to combine networking cable geometry.')
      return merged
    } finally {
      cableGeometries.forEach((cable) => cable.dispose())
    }
  }, [paths, radius])

  useEffect(() => () => geometry.dispose(), [geometry])

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        vertexColors
        metalness={0.14}
        roughness={0.54}
      />
    </mesh>
  )
}

function Chassis({
  y,
  height,
  materials,
  geometry,
  children,
}: {
  y: number
  height: number
  materials: SceneMaterials
  geometry: SceneGeometry
  children: ReactNode
}) {
  const mountingScrews = useMemo(
    () =>
      [-1, 1].flatMap((side) =>
        [-1, 1].map((row) => ({
          position: [side * 0.575, row * height * 0.27, 0.397] as Position,
          scale: [0.008, 0.008, 1] as Position,
        })),
      ),
    [height],
  )

  return (
    <group position={[0, y, 0]}>
      <mesh
        geometry={geometry.box}
        material={materials.chassis}
        castShadow
        position={[0, 0, -0.055]}
        scale={[1.15, height, 0.86]}
      />
      <mesh
        geometry={geometry.box}
        material={materials.face}
        position={[0, 0, 0.356]}
        scale={[1.1, height * 0.78, 0.018]}
      />
      {[-1, 1].map((side) => (
        <mesh
          key={`mount-ear-${side}`}
          geometry={geometry.box}
          material={materials.frame}
          position={[side * 0.585, 0, 0.377]}
          scale={[0.045, height * 0.92, 0.032]}
        />
      ))}
      <InstancedDetails
        details={mountingScrews}
        geometry={geometry.circle}
        material={materials.dark}
      />
      {children}
    </group>
  )
}

function PatchPanel({
  y,
  materials,
  geometry,
}: {
  y: number
  materials: SceneMaterials
  geometry: SceneGeometry
}) {
  const { frames, ports, labels } = useMemo(() => {
    const frames: HardwareDetail[] = []
    const ports: HardwareDetail[] = []
    const labels: HardwareDetail[] = []

    for (let column = 0; column < 24; column++) {
      const x = -0.47 + (column * 0.94) / 23
      frames.push({
        position: [x, 0.008, 0.371],
        scale: [0.033, 0.052, 0.008],
      })
      ports.push({
        position: [x, 0.008, 0.378],
        scale: [0.025, 0.038, 0.012],
      })
      labels.push({
        position: [x, -0.044, 0.371],
        scale: [0.022, 0.006, 0.004],
      })
    }

    return { frames, ports, labels }
  }, [])

  return (
    <Chassis
      y={y}
      height={0.15}
      materials={materials}
      geometry={geometry}
    >
      <InstancedDetails details={frames} geometry={geometry.box} material={materials.frame} />
      <InstancedDetails details={ports} geometry={geometry.box} material={materials.port} />
      <InstancedDetails details={labels} geometry={geometry.box} material={materials.label} />
    </Chassis>
  )
}

function NetworkSwitch({
  y,
  portCount,
  materials,
  geometry,
}: {
  y: number
  portCount: 24 | 16
  materials: SceneMaterials
  geometry: SceneGeometry
}) {
  const { portFrames, ports, greenIndicators, amberIndicators, sfpFrames, sfpPorts, vents } =
    useMemo(() => {
      const columns = portCount === 24 ? 12 : 8
      const rows = 2
      const portFrames: HardwareDetail[] = []
      const ports: HardwareDetail[] = []
      const greenIndicators: HardwareDetail[] = []
      const amberIndicators: HardwareDetail[] = []
      const sfpFrames: HardwareDetail[] = []
      const sfpPorts: HardwareDetail[] = []
      const vents: HardwareDetail[] = []
      const portWidth = portCount === 24 ? 0.038 : 0.056

      for (let row = 0; row < rows; row++) {
        const rowY = row === 0 ? 0.026 : -0.026
        for (let column = 0; column < columns; column++) {
          const x = -0.42 + (column * 0.72) / (columns - 1)
          portFrames.push({
            position: [x, rowY, 0.373],
            scale: [portWidth * 1.2, 0.043, 0.008],
          })
          ports.push({
            position: [x, rowY, 0.381],
            scale: [portWidth * 0.78, 0.031, 0.012],
          })
          const indicator = {
            position: [x + portWidth * 0.68, rowY, 0.386] as Position,
            scale: [0.007, 0.007, 0.004] as Position,
          }
          if ((column + row) % 4 === 0) amberIndicators.push(indicator)
          else greenIndicators.push(indicator)
        }
      }

      for (const row of [-1, 1]) {
        for (const column of [0, 1]) {
          const x = 0.43 + column * 0.085
          const rowY = row * 0.026
          sfpFrames.push({
            position: [x, rowY, 0.373],
            scale: [0.066, 0.044, 0.008],
          })
          sfpPorts.push({
            position: [x, rowY, 0.382],
            scale: [0.05, 0.03, 0.012],
          })
        }
      }

      for (let index = 0; index < 5; index++) {
        vents.push({
          position: [-0.515, -0.045 + index * 0.022, 0.374],
          scale: [0.062, 0.008, 0.004],
        })
      }

      return {
        portFrames,
        ports,
        greenIndicators,
        amberIndicators,
        sfpFrames,
        sfpPorts,
        vents,
      }
    }, [portCount])

  return (
    <Chassis
      y={y}
      height={0.16}
      materials={materials}
      geometry={geometry}
    >
      <InstancedDetails details={vents} geometry={geometry.box} material={materials.vent} />
      <InstancedDetails details={portFrames} geometry={geometry.box} material={materials.frame} />
      <InstancedDetails details={ports} geometry={geometry.box} material={materials.port} />
      <InstancedDetails details={greenIndicators} geometry={geometry.circle} material={materials.greenLed} />
      <InstancedDetails details={amberIndicators} geometry={geometry.circle} material={materials.amberLed} />
      <InstancedDetails details={sfpFrames} geometry={geometry.box} material={materials.frame} />
      <InstancedDetails details={sfpPorts} geometry={geometry.box} material={materials.port} />
    </Chassis>
  )
}

function FibreShelf({
  y,
  materials,
  geometry,
}: {
  y: number
  materials: SceneMaterials
  geometry: SceneGeometry
}) {
  const { frames, couplers, greenEnds, blueEnds } = useMemo(() => {
    const frames: HardwareDetail[] = []
    const couplers: HardwareDetail[] = []
    const greenEnds: HardwareDetail[] = []
    const blueEnds: HardwareDetail[] = []

    for (let index = 0; index < 12; index++) {
      const x = -0.42 + (index * 0.84) / 11
      frames.push({
        position: [x, 0, 0.372],
        scale: [0.05, 0.06, 0.008],
      })
      couplers.push({
        position: [x, 0, 0.381],
        scale: [0.038, 0.044, 0.012],
      })
      greenEnds.push({
        position: [x - 0.009, 0, 0.389],
        scale: [0.007, 0.014, 0.004],
      })
      blueEnds.push({
        position: [x + 0.009, 0, 0.389],
        scale: [0.007, 0.014, 0.004],
      })
    }

    return { frames, couplers, greenEnds, blueEnds }
  }, [])

  return (
    <Chassis
      y={y}
      height={0.16}
      materials={materials}
      geometry={geometry}
    >
      <InstancedDetails details={frames} geometry={geometry.box} material={materials.frame} />
      <InstancedDetails details={couplers} geometry={geometry.box} material={materials.port} />
      <InstancedDetails details={greenEnds} geometry={geometry.box} material={materials.greenLed} />
      <InstancedDetails details={blueEnds} geometry={geometry.box} material={materials.blueLed} />
    </Chassis>
  )
}

function FirewallAppliance({
  y,
  materials,
  geometry,
}: {
  y: number
  materials: SceneMaterials
  geometry: SceneGeometry
}) {
  const { portFrames, ports, vents, greenIndicators, amberIndicators } = useMemo(() => {
    const portFrames: HardwareDetail[] = []
    const ports: HardwareDetail[] = []
    const vents: HardwareDetail[] = []
    const greenIndicators: HardwareDetail[] = []
    const amberIndicators: HardwareDetail[] = []

    for (let index = 0; index < 8; index++) {
      const x = 0.02 + index * 0.061
      portFrames.push({
        position: [x, 0.008, 0.373],
        scale: [0.05, 0.045, 0.008],
      })
      ports.push({
        position: [x, 0.008, 0.381],
        scale: [0.038, 0.031, 0.012],
      })
      const indicator = {
        position: [x + 0.027, 0.008, 0.387] as Position,
        scale: [0.007, 0.007, 0.004] as Position,
      }
      if (index > 5) amberIndicators.push(indicator)
      else greenIndicators.push(indicator)
    }

    for (let row = 0; row < 4; row++) {
      for (let column = 0; column < 6; column++) {
        vents.push({
          position: [-0.47 + column * 0.035, -0.045 + row * 0.025, 0.374],
          scale: [0.022, 0.006, 0.004],
        })
      }
    }

    return { portFrames, ports, vents, greenIndicators, amberIndicators }
  }, [])

  return (
    <Chassis
      y={y}
      height={0.19}
      materials={materials}
      geometry={geometry}
    >
      <mesh
        geometry={geometry.box}
        material={materials.dark}
        position={[-0.37, 0, 0.374]}
        scale={[0.13, 0.07, 0.008]}
      />
      <InstancedDetails details={vents} geometry={geometry.box} material={materials.vent} />
      <InstancedDetails details={portFrames} geometry={geometry.box} material={materials.frame} />
      <InstancedDetails details={ports} geometry={geometry.box} material={materials.port} />
      <InstancedDetails details={greenIndicators} geometry={geometry.circle} material={materials.greenLed} />
      <InstancedDetails details={amberIndicators} geometry={geometry.circle} material={materials.amberLed} />
    </Chassis>
  )
}

function EdgeRouter({
  y,
  materials,
  geometry,
}: {
  y: number
  materials: SceneMaterials
  geometry: SceneGeometry
}) {
  const { portFrames, ports, vents, indicators } = useMemo(() => {
    const portFrames: HardwareDetail[] = []
    const ports: HardwareDetail[] = []
    const vents: HardwareDetail[] = []
    const indicators: HardwareDetail[] = []

    for (let index = 0; index < 4; index++) {
      const x = 0.18 + index * 0.09
      portFrames.push({
        position: [x, -0.008, 0.373],
        scale: [0.064, 0.052, 0.008],
      })
      ports.push({
        position: [x, -0.008, 0.381],
        scale: [0.05, 0.038, 0.012],
      })
      indicators.push({
        position: [x + 0.035, -0.008, 0.387],
        scale: [0.007, 0.007, 0.004],
      })
    }

    for (let row = 0; row < 3; row++) {
      for (let column = 0; column < 8; column++) {
        vents.push({
          position: [-0.48 + column * 0.034, -0.035 + row * 0.03, 0.374],
          scale: [0.022, 0.007, 0.004],
        })
      }
    }

    return { portFrames, ports, vents, indicators }
  }, [])

  return (
    <Chassis
      y={y}
      height={0.15}
      materials={materials}
      geometry={geometry}
    >
      <mesh
        geometry={geometry.box}
        material={materials.dark}
        position={[-0.22, 0, 0.374]}
        scale={[0.14, 0.065, 0.008]}
      />
      <InstancedDetails details={vents} geometry={geometry.box} material={materials.vent} />
      <InstancedDetails details={portFrames} geometry={geometry.box} material={materials.frame} />
      <InstancedDetails details={ports} geometry={geometry.box} material={materials.port} />
      <InstancedDetails details={indicators} geometry={geometry.circle} material={materials.blueLed} />
    </Chassis>
  )
}

function CableManagers({
  materials,
  geometry,
}: {
  materials: SceneMaterials
  geometry: SceneGeometry
}) {
  const slots = useMemo(() => {
    const details: HardwareDetail[] = []
    for (const side of [-1, 1]) {
      for (let index = 0; index < 14; index++) {
        details.push({
          position: [side * 0.625, -0.98 + index * 0.15, 0.536],
          scale: [0.046, 0.018, 0.004],
        })
      }
    }
    return details
  }, [])

  return (
    <>
      {[-1, 1].map((side) => (
        <mesh
          key={`cable-manager-${side}`}
          geometry={geometry.box}
          material={materials.dark}
          castShadow
          position={[side * 0.625, 0, 0.49]}
          scale={[0.08, 2.16, 0.09]}
        />
      ))}
      <InstancedDetails details={slots} geometry={geometry.box} material={materials.vent} />
    </>
  )
}

function RackFrame({
  materials,
  geometry,
}: {
  materials: SceneMaterials
  geometry: SceneGeometry
}) {
  const mountingHoles = useMemo(() => {
    const details: HardwareDetail[] = []
    for (const side of [-1, 1]) {
      for (let unit = 0; unit < 42; unit++) {
        const centerY = -1.19 + unit * 0.0575
        for (const offset of [-0.014, 0, 0.014]) {
          details.push({
            position: [side * 0.69, centerY + offset, 0.496],
            scale: [0.009, 0.005, 0.003],
          })
        }
      }
    }
    return details
  }, [])

  return (
    <group>
      {[-1, 1].map((side) => (
        <group key={`rack-side-${side}`}>
          <mesh
            geometry={geometry.box}
            material={materials.frame}
            castShadow
            position={[side * 0.69, 0, 0.46]}
            scale={[0.055, 2.48, 0.07]}
          />
          <mesh
            geometry={geometry.box}
            material={materials.frame}
            castShadow
            position={[side * 0.69, 0, -0.46]}
            scale={[0.05, 2.48, 0.065]}
          />
          <mesh
            geometry={geometry.box}
            material={materials.rack}
            position={[side * 0.74, 0, 0]}
            scale={[0.025, 2.38, 0.86]}
          />
        </group>
      ))}
      {[-1, 1].map((end) =>
        [-1, 1].map((depthSide) => (
          <mesh
            key={`rack-crossbar-${end}-${depthSide}`}
            geometry={geometry.box}
            material={materials.rack}
            castShadow
            position={[0, end * 1.22, depthSide * 0.46]}
            scale={[1.44, 0.07, 0.07]}
          />
        )),
      )}
      <mesh
        geometry={geometry.box}
        material={materials.rack}
        castShadow
        position={[0, -1.28, 0]}
        scale={[1.52, 0.11, 1.02]}
      />
      <mesh
        geometry={geometry.box}
        material={materials.rack}
        castShadow
        position={[0, 1.27, 0]}
        scale={[1.52, 0.08, 1.02]}
      />
      <InstancedDetails
        details={mountingHoles}
        geometry={geometry.box}
        material={materials.dark}
      />
    </group>
  )
}

function makePatchCableRun(
  patchPanelY: number,
  switchY: number,
  count: number,
  switchColumns: number,
  colorOffset: number,
): CablePath[] {
  const colors = ['#758187', '#879399', '#68787e', '#718a7b', '#a0aeac']

  return Array.from({ length: count }, (_, index) => {
    const patchIndex = Math.round(
      (index * 23) / Math.max(1, count - 1),
    )
    const patchX = -0.47 + (patchIndex * 0.94) / 23
    const switchX =
      -0.42 + ((index % switchColumns) * 0.72) / (switchColumns - 1)
    const switchPortY = switchY + 0.026
    return {
      points: [
        [patchX, patchPanelY, 0.39],
        [patchX, patchPanelY - 0.07, 0.52],
        [switchX, switchY + 0.09, 0.54],
        [switchX, switchPortY, 0.39],
      ],
      color: colors[(index + colorOffset) % colors.length],
    }
  })
}

function Architecture({
  pointer,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>
}) {
  const rootRef = useRef<THREE.Group>(null)
  const elapsed = useRef(0)
  const materials = useMemo(createSceneMaterials, [])
  const geometry = useMemo(createSceneGeometry, [])
  const upperCables = useMemo(
    () => makePatchCableRun(0.76, 0.52, 12, 12, 0),
    [],
  )
  const lowerCables = useMemo(
    () => makePatchCableRun(0.23, -0.01, 8, 8, 2),
    [],
  )
  const fibreCables = useMemo<CablePath[]>(
    () => [
      {
        points: [
          [0.34, 0.99, 0.39],
          [0.57, 0.88, 0.57],
          [0.62, 0.67, 0.57],
          [0.43, 0.546, 0.39],
        ],
        color: '#77958c',
      },
      {
        points: [
          [0.42, 0.99, 0.39],
          [0.6, 0.87, 0.58],
          [0.62, 0.65, 0.58],
          [0.515, 0.494, 0.39],
        ],
        color: '#829da7',
      },
    ],
    [],
  )

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((material) => material.dispose())
      Object.values(geometry).forEach((item) => item.dispose())
    }
  }, [geometry, materials])

  useFrame((_, delta) => {
    const damp = 1 - Math.exp(-3.2 * delta)
    if (rootRef.current) {
      rootRef.current.rotation.y +=
        (-pointer.current.x * 0.12 - rootRef.current.rotation.y) * damp
      rootRef.current.rotation.x +=
        (-pointer.current.y * 0.06 - rootRef.current.rotation.x) * damp
    }
    elapsed.current += delta
    materials.greenLed.emissiveIntensity =
      0.28 + Math.sin(elapsed.current * 1.1) * 0.035
  })

  return (
    <group ref={rootRef} position={[0, -0.04, 0]}>
      <mesh
        receiveShadow
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.34, 0]}
      >
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial
          color="#11171b"
          metalness={0.12}
          roughness={0.82}
        />
      </mesh>
      <mesh position={[0, 0.72, -1.16]}>
        <planeGeometry args={[20, 12]} />
        <meshStandardMaterial
          color="#141b20"
          metalness={0.16}
          roughness={0.86}
        />
      </mesh>

      <group scale={[0.82, 1, 1]}>
        <RackFrame materials={materials} geometry={geometry} />
        <CableManagers materials={materials} geometry={geometry} />
        <FibreShelf y={0.99} materials={materials} geometry={geometry} />
        <PatchPanel y={0.76} materials={materials} geometry={geometry} />
        <NetworkSwitch
          y={0.52}
          portCount={24}
          materials={materials}
          geometry={geometry}
        />
        <PatchPanel y={0.23} materials={materials} geometry={geometry} />
        <NetworkSwitch
          y={-0.01}
          portCount={16}
          materials={materials}
          geometry={geometry}
        />
        <FirewallAppliance y={-0.3} materials={materials} geometry={geometry} />
        <EdgeRouter y={-0.59} materials={materials} geometry={geometry} />
        <CableBundle paths={upperCables} radius={0.006} />
        <CableBundle paths={lowerCables} radius={0.006} />
        <CableBundle paths={fibreCables} radius={0.003} />
      </group>
    </group>
  )
}

export default function NetworkTopology3D() {
  const { containerRef, canRender3D, inView, isMobile } =
    useSceneCapabilities()
  const pointer = useRef({ x: 0, y: 0 })

  return (
    <div
      ref={containerRef}
      className="network-art-stage"
      aria-hidden="true"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        pointer.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
        pointer.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      }}
      onPointerLeave={() => {
        pointer.current.x = 0
        pointer.current.y = 0
      }}
      style={
        canRender3D
          ? { zIndex: 2, opacity: 1, backgroundColor: '#101519' }
          : undefined
      }
    >
      {canRender3D ? (
        <Canvas
          shadows={!isMobile}
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          frameloop={inView ? 'always' : 'demand'}
          camera={{ position: [0, 0.18, 4.9], fov: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <color attach="background" args={['#101519']} />
          <StudioEnvironment enabled={!isMobile} />
          <ambientLight intensity={0.9} color="#c5d0d5" />
          <directionalLight
            castShadow={!isMobile}
            position={[-3, 5, 4]}
            intensity={2.8}
            color="#eef3f5"
            shadow-mapSize-width={512}
            shadow-mapSize-height={512}
            shadow-camera-far={12}
          />
          <directionalLight
            position={[3, 2, -3]}
            intensity={0.8}
            color="#a6b5bd"
          />
          <pointLight
            position={[0.2, 1.2, 2.4]}
            intensity={3.5}
            distance={7}
            color="#dce6ea"
          />
          <directionalLight
            position={[2, 3, 2]}
            intensity={0.12}
            color="#9bd400"
          />
          <Architecture pointer={pointer} />
        </Canvas>
      ) : (
        <div className="network-fallback-mark">
          <div className="fallback-rack fallback-rack-left" aria-hidden="true">
            {[0, 1, 2, 3].map((item) => <i key={item} />)}
          </div>
          <div className="fallback-perimeter" aria-hidden="true" />
          <div className="fallback-core" aria-hidden="true" />
          <div className="fallback-rack fallback-rack-right" aria-hidden="true">
            {[0, 1, 2].map((item) => <i key={item} />)}
          </div>
        </div>
      )}

      <div className="network-hud-label hud-a">
        ENDPOINTS <b>WORKSTATIONS</b>
      </div>
      <div className="network-hud-label hud-b">
        SECURITY <b>PERIMETER</b>
      </div>
      <div className="network-hud-label hud-c">
        CORE <b>CLOUD &amp; INFRASTRUCTURE</b>
      </div>
    </div>
  )
}
