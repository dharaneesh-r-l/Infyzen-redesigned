'use client'

import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { useSceneCapabilities } from './useWebGLSupport'

interface RackUnitSpec {
  position: [number, number, number]
  size: [number, number, number]
  rotationY: number
  bladeCount: number
  hasGlassBay: boolean
  accentLevel: number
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
  // Primary central infrastructure rack
  {
    position: [2.45, 1.55, -0.35],
    size: [1.18, 3.6, 1.05],
    rotationY: -0.36,
    bladeCount: 9,
    hasGlassBay: true,
    accentLevel: 1.15,
  },
  // Secondary flanking racks
  {
    position: [3.95, 1.25, -1.35],
    size: [0.95, 2.95, 0.9],
    rotationY: -0.44,
    bladeCount: 7,
    hasGlassBay: true,
    accentLevel: 0.85,
  },
  {
    position: [1.05, 1.1, -1.75],
    size: [0.92, 2.65, 0.88],
    rotationY: -0.22,
    bladeCount: 6,
    hasGlassBay: false,
    accentLevel: 0.75,
  },
  {
    position: [4.85, 0.9, 0.35],
    size: [0.84, 2.2, 0.82],
    rotationY: -0.56,
    bladeCount: 5,
    hasGlassBay: false,
    accentLevel: 0.65,
  },
  {
    position: [2.9, 0.78, 1.45],
    size: [0.8, 1.95, 0.78],
    rotationY: -0.28,
    bladeCount: 5,
    hasGlassBay: true,
    accentLevel: 0.7,
  },
]

const CONDUIT_PATHS: [number, number, number][][] = [
  [
    [-1.8, -0.22, 1.75],
    [0.45, 0.1, 0.95],
    [1.85, 0.85, 0.15],
    [2.45, 1.45, -0.35],
  ],
  [
    [2.45, 2.1, -0.35],
    [3.25, 2.4, -0.95],
    [3.95, 1.75, -1.35],
    [5.4, 0.35, -2.2],
  ],
  [
    [1.05, 1.55, -1.75],
    [1.75, 2.05, -1.1],
    [2.45, 1.55, -0.35],
    [2.9, 0.95, 1.45],
  ],
  [
    [0.05, -0.22, -2.0],
    [0.75, 0.45, -1.85],
    [1.05, 1.25, -1.75],
    [2.45, 2.55, -0.35],
  ],
  [
    [2.45, 0.55, -0.35],
    [3.65, 0.32, 0.1],
    [4.85, 1.15, 0.35],
    [6.0, 0.18, 1.15],
  ],
]

function EnterpriseRackUnit({
  spec,
  index,
}: {
  spec: RackUnitSpec
  index: number
}) {
  const channelsRef = useRef<THREE.Group>(null)
  const [w, h, d] = spec.size

  const bladeOffsets = useMemo(() => {
    const offsets: number[] = []
    const step = (h * 0.76) / Math.max(1, spec.bladeCount - 1)
    const start = -(h * 0.36)
    for (let i = 0; i < spec.bladeCount; i++) {
      offsets.push(start + i * step)
    }
    return offsets
  }, [h, spec.bladeCount])

  useFrame(({ clock }) => {
    if (!channelsRef.current) return
    const t = clock.getElapsedTime()
    channelsRef.current.children.forEach((child, i) => {
      const mesh = child as THREE.Mesh
      const mat = mesh.material as THREE.MeshStandardMaterial
      const wave = 0.74 + 0.26 * Math.sin(t * 1.1 + index * 0.9 + i * 0.55)
      mat.emissiveIntensity = spec.accentLevel * wave
    })
  })

  return (
    <group position={spec.position} rotation={[0, spec.rotationY, 0]}>
      {/* Grounded plinth base */}
      <mesh castShadow receiveShadow position={[0, -(h * 0.5 + 0.05), 0]}>
        <boxGeometry args={[w * 1.12, 0.09, d * 1.12]} />
        <meshStandardMaterial color="#10151a" metalness={0.78} roughness={0.38} />
      </mesh>

      {/* Main brushed-graphite chassis */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color="#1a2128" metalness={0.86} roughness={0.26} />
      </mesh>

      {/* Vertical anodized steel corner pilasters */}
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => (
          <mesh
            castShadow
            receiveShadow
            key={`${sx}-${sz}`}
            position={[sx * (w * 0.49), 0, sz * (d * 0.49)]}
          >
            <boxGeometry args={[0.045, h + 0.04, 0.045]} />
            <meshStandardMaterial color="#3c4a58" metalness={0.92} roughness={0.18} />
          </mesh>
        )),
      )}

      {/* Translucent smoked-glass front bay */}
      {spec.hasGlassBay && (
        <mesh position={[0, 0, d * 0.5 + 0.008]}>
          <planeGeometry args={[w * 0.82, h * 0.88]} />
          <meshStandardMaterial
            color="#0e141a"
            metalness={0.55}
            roughness={0.14}
            transparent
            opacity={0.84}
          />
        </mesh>
      )}

      {/* Crown architectural cap + subtle lime bus bar */}
      <mesh castShadow receiveShadow position={[0, h * 0.5 + 0.025, 0]}>
        <boxGeometry args={[w * 1.03, 0.04, d * 1.03]} />
        <meshStandardMaterial color="#2d3844" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, h * 0.5 + 0.048, d * 0.46]}>
        <boxGeometry args={[w * 0.76, 0.012, 0.016]} />
        <meshStandardMaterial
          color="#9bd400"
          emissive="#9bd400"
          emissiveIntensity={0.65}
        />
      </mesh>

      {/* Recessed rack blade indicators */}
      <group ref={channelsRef}>
        {bladeOffsets.map((yOffset, i) => (
          <mesh key={i} position={[0, yOffset, d * 0.5 + 0.016]}>
            <boxGeometry args={[w * 0.7, 0.018, 0.012]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? '#9bd400' : '#4e6171'}
              emissive={i % 3 === 0 ? '#9bd400' : '#354857'}
              emissiveIntensity={i % 3 === 0 ? spec.accentLevel : 0.35}
              roughness={0.24}
              metalness={0.32}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function StructuralPortalFrames() {
  const frames = useMemo(() => [-1.8, 0.2, 2.2], [])
  return (
    <group position={[2.6, 0, -0.3]} rotation={[0, -0.35, 0]}>
      {/* Overhead longitudinal cable tray spine */}
      <mesh position={[0, 3.84, 0]}>
        <boxGeometry args={[0.28, 0.04, 4.6]} />
        <meshStandardMaterial color="#232d37" metalness={0.88} roughness={0.26} />
      </mesh>
      {frames.map((z, i) => (
        <group key={i} position={[0, 1.85, z]}>
          <mesh position={[0, 1.95, 0]}>
            <boxGeometry args={[5.6, 0.045, 0.06]} />
            <meshStandardMaterial color="#2b3640" metalness={0.88} roughness={0.24} />
          </mesh>
          <mesh position={[-2.78, -0.1, 0]}>
            <boxGeometry args={[0.05, 4.1, 0.06]} />
            <meshStandardMaterial color="#25303a" metalness={0.85} roughness={0.28} />
          </mesh>
          <mesh position={[2.78, -0.1, 0]}>
            <boxGeometry args={[0.05, 4.1, 0.06]} />
            <meshStandardMaterial color="#25303a" metalness={0.85} roughness={0.28} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function FiberConduitsAndPulses() {
  const pulseCount = 24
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
        (curve) => new THREE.TubeGeometry(curve, 40, 0.011, 6, false),
      ),
    [curves],
  )

  const seeds = useMemo(
    () =>
      Array.from({ length: pulseCount }, (_, i) => ({
        curveIndex: i % curves.length,
        offset: i / pulseCount + (i % 3) * 0.09,
        speed: 0.085 + (i % 4) * 0.025,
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
    const t = clock.getElapsedTime()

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
            color={idx % 2 === 0 ? '#3e5418' : '#2b3946'}
            emissive={idx % 2 === 0 ? '#9bd400' : '#385064'}
            emissiveIntensity={idx % 2 === 0 ? 0.34 : 0.16}
            roughness={0.35}
            metalness={0.65}
          />
        </mesh>
      ))}

      <instancedMesh
        ref={instancedRef}
        args={[undefined, undefined, pulseCount]}
      >
        <capsuleGeometry args={[0.018, 0.11, 4, 6]} />
        <meshBasicMaterial color="#b6ec24" toneMapped={false} />
      </instancedMesh>
    </group>
  )
}

function ArchitecturalDatumPlane() {
  return (
    <group position={[2.1, -0.34, -0.2]}>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[28, 28]} />
        <meshStandardMaterial color="#11161b" roughness={0.82} metalness={0.28} />
      </mesh>
      <gridHelper
        args={[26, 36, '#2f4018', '#1e2730']}
        position={[0, 0.01, 0]}
      />
    </group>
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
  const { containerRef, canRender3D, inView, isMobile } =
    useSceneCapabilities()

  return (
    <div ref={containerRef} className="hero-canvas-layer" aria-hidden="true">
      <div className="hero-fallback-bg" />
      {canRender3D && (
        <Canvas
          shadows={!isMobile}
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
          <StudioEnvironment enabled={!isMobile} />
          <fog attach="fog" args={['#12171c', 6.5, 16.5]} />
          <ambientLight intensity={0.3} color="#c4d3df" />
          <directionalLight
            castShadow={!isMobile}
            position={[-4, 8, 5]}
            intensity={1.65}
            color="#eaf2f8"
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-camera-far={24}
            shadow-bias={-0.0001}
          />
          <directionalLight position={[6, 4, -4]} intensity={0.95} color="#9bd400" />
          <directionalLight position={[0, 3, -6]} intensity={0.65} color="#5c7a94" />
          <pointLight position={[2.5, 2.6, 1.1]} intensity={2.5} distance={8} color="#9bd400" />

          <CameraChoreography isMobile={isMobile} />
          <ArchitecturalDatumPlane />
          <StructuralPortalFrames />

          <group>
            {ENTERPRISE_RACKS.map((rack, index) => (
              <EnterpriseRackUnit key={index} spec={rack} index={index} />
            ))}
            <FiberConduitsAndPulses />
          </group>
        </Canvas>
      )}
    </div>
  )
}
