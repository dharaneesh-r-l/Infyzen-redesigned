'use client'

import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useSceneCapabilities } from './useWebGLSupport'

interface RackSpec {
  position: [number, number, number]
  size: [number, number, number]
  rotationY: number
  bladeCount: number
  accentIntensity: number
}

const SERVER_RACKS: RackSpec[] = [
  // Primary central infrastructure monolith
  { position: [2.35, 1.35, -0.4], size: [1.05, 3.3, 0.95], rotationY: -0.38, bladeCount: 7, accentIntensity: 1.4 },
  // Flanking secondary racks
  { position: [3.75, 1.05, -1.25], size: [0.88, 2.65, 0.85], rotationY: -0.42, bladeCount: 5, accentIntensity: 1.1 },
  { position: [1.15, 0.95, -1.65], size: [0.85, 2.4, 0.82], rotationY: -0.25, bladeCount: 5, accentIntensity: 1.0 },
  { position: [4.65, 0.8, 0.25], size: [0.78, 2.05, 0.78], rotationY: -0.55, bladeCount: 4, accentIntensity: 0.95 },
  { position: [2.85, 0.68, 1.35], size: [0.74, 1.75, 0.74], rotationY: -0.3, bladeCount: 4, accentIntensity: 0.9 },
]

const CONDUIT_POINTS: [number, number, number][][] = [
  [
    [-1.4, -0.25, 1.6],
    [0.5, 0.15, 0.8],
    [1.8, 0.85, 0.15],
    [2.35, 1.5, -0.4],
  ],
  [
    [2.35, 1.9, -0.4],
    [3.1, 2.25, -0.9],
    [3.75, 1.65, -1.25],
    [5.2, 0.4, -2.1],
  ],
  [
    [1.15, 1.4, -1.65],
    [1.75, 1.95, -1.1],
    [2.35, 1.45, -0.4],
    [2.85, 0.95, 1.35],
  ],
  [
    [0.1, -0.25, -1.9],
    [0.85, 0.45, -1.75],
    [1.15, 1.15, -1.65],
    [2.35, 2.35, -0.4],
  ],
  [
    [2.35, 0.6, -0.4],
    [3.55, 0.35, 0.05],
    [4.65, 1.1, 0.25],
    [5.8, 0.2, 1.1],
  ],
  [
    [2.85, 0.45, 1.35],
    [1.4, 0.1, 1.9],
    [-0.4, -0.22, 2.2],
  ],
]

function ServerMonolith({ spec, index }: { spec: RackSpec; index: number }) {
  const bladesRef = useRef<THREE.Group>(null)
  const [w, h, d] = spec.size

  const bladeOffsets = useMemo(() => {
    const offsets: number[] = []
    const step = (h * 0.72) / Math.max(1, spec.bladeCount - 1)
    const start = -(h * 0.34)
    for (let i = 0; i < spec.bladeCount; i++) {
      offsets.push(start + i * step)
    }
    return offsets
  }, [h, spec.bladeCount])

  useFrame(({ clock }) => {
    if (!bladesRef.current) return
    const t = clock.getElapsedTime()
    bladesRef.current.children.forEach((child, i) => {
      const mesh = child as THREE.Mesh
      const mat = mesh.material as THREE.MeshStandardMaterial
      const pulse = 0.65 + 0.35 * Math.sin(t * 1.8 + index * 1.1 + i * 0.7)
      mat.emissiveIntensity = spec.accentIntensity * pulse
    })
  })

  return (
    <group position={spec.position} rotation={[0, spec.rotationY, 0]}>
      {/* Main brushed obsidian-steel chassis */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial
          color="#1b232b"
          metalness={0.82}
          roughness={0.28}
        />
      </mesh>

      {/* Recessed front glass/dark bay */}
      <mesh position={[0, 0, d * 0.5 + 0.005]}>
        <planeGeometry args={[w * 0.84, h * 0.88]} />
        <meshStandardMaterial
          color="#11171d"
          metalness={0.65}
          roughness={0.22}
        />
      </mesh>

      {/* Architectural lime top crown trim */}
      <mesh position={[0, h * 0.5 + 0.012, 0]}>
        <boxGeometry args={[w * 0.96, 0.02, d * 0.96]} />
        <meshStandardMaterial
          color="#28343f"
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Illuminated fiber-optic server blades */}
      <group ref={bladesRef}>
        {bladeOffsets.map((yOffset, i) => (
          <mesh key={i} position={[0, yOffset, d * 0.5 + 0.015]}>
            <boxGeometry args={[w * 0.68, 0.026, 0.016]} />
            <meshStandardMaterial
              color="#9bd400"
              emissive="#9bd400"
              emissiveIntensity={spec.accentIntensity}
              roughness={0.2}
              metalness={0.1}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function NetworkConduitsAndPackets() {
  const packetCount = 36
  const instancedRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const curves = useMemo(
    () =>
      CONDUIT_POINTS.map(
        (pts) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))),
      ),
    [],
  )

  const tubeGeometries = useMemo(
    () => curves.map((curve) => new THREE.TubeGeometry(curve, 48, 0.014, 8, false)),
    [curves],
  )

  const packetSeeds = useMemo(
    () =>
      Array.from({ length: packetCount }, (_, i) => ({
        curveIndex: i % curves.length,
        offset: (i / packetCount) + (i % 3) * 0.11,
        speed: 0.14 + (i % 5) * 0.035,
        scale: i % 3 === 0 ? 1.25 : 0.85,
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

    for (let i = 0; i < packetCount; i++) {
      const seed = packetSeeds[i]
      const u = (t * seed.speed + seed.offset) % 1
      const point = curves[seed.curveIndex].getPointAt(u)
      dummy.position.copy(point)
      dummy.scale.setScalar(seed.scale)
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
            color={idx % 2 === 0 ? '#4d6b18' : '#2f3d4a'}
            emissive={idx % 2 === 0 ? '#9bd400' : '#3d586e'}
            emissiveIntensity={idx % 2 === 0 ? 0.45 : 0.22}
            roughness={0.35}
            metalness={0.5}
          />
        </mesh>
      ))}

      <instancedMesh ref={instancedRef} args={[undefined, undefined, packetCount]}>
        <sphereGeometry args={[0.042, 10, 10]} />
        <meshBasicMaterial color="#b6ec24" toneMapped={false} />
      </instancedMesh>
    </group>
  )
}

function ArchitecturalFloor() {
  return (
    <group position={[1.8, -0.3, -0.2]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[26, 26]} />
        <meshStandardMaterial color="#13181d" roughness={0.85} metalness={0.2} />
      </mesh>
      <gridHelper args={[24, 32, '#3a4f1b', '#222c36']} position={[0, 0.01, 0]} />
    </group>
  )
}

function CameraRig({ isMobile }: { isMobile: boolean }) {
  const { camera } = useThree()
  const pointer = useRef({ x: 0, y: 0 })
  const scrollProgress = useRef(0)

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    const onScroll = () => {
      const maxScroll = Math.max(window.innerHeight, 700)
      scrollProgress.current = Math.min(1, Math.max(0, window.scrollY / maxScroll))
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useFrame((_, delta) => {
    const baseX = isMobile ? 2.2 : 0.45
    const baseY = isMobile ? 2.5 : 2.15
    const baseZ = isMobile ? 7.4 : 6.4

    const targetX = baseX + pointer.current.x * 0.45 + scrollProgress.current * 0.85
    const targetY = baseY - pointer.current.y * 0.28 + scrollProgress.current * 0.65
    const targetZ = baseZ - scrollProgress.current * 1.4

    const damp = 1 - Math.exp(-3.2 * delta)
    camera.position.x += (targetX - camera.position.x) * damp
    camera.position.y += (targetY - camera.position.y) * damp
    camera.position.z += (targetZ - camera.position.z) * damp
    camera.lookAt(isMobile ? 2.4 : 2.2, 1.15, -0.35)
  })

  return null
}

export default function HeroInfrastructureScene() {
  const { containerRef, canRender3D, inView, isMobile } = useSceneCapabilities()

  return (
    <div ref={containerRef} className="hero-canvas-layer" aria-hidden="true">
      <div className="hero-fallback-bg" />
      {canRender3D && (
        <Canvas
          shadows={false}
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          frameloop={inView ? 'always' : 'demand'}
          camera={{ position: [0.45, 2.15, 6.4], fov: 42, near: 0.1, far: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <fog attach="fog" args={['#151a1f', 6.5, 16]} />
          <ambientLight intensity={0.45} color="#c8d6df" />
          <directionalLight position={[-4, 7, 5]} intensity={1.35} color="#e6f0f5" />
          <directionalLight position={[6, 4, -4]} intensity={1.1} color="#9bd400" />
          <pointLight position={[2.4, 2.4, 0.8]} intensity={3.2} distance={7.5} color="#9bd400" />

          <CameraRig isMobile={isMobile} />
          <ArchitecturalFloor />

          <group>
            {SERVER_RACKS.map((rack, index) => (
              <ServerMonolith key={index} spec={rack} index={index} />
            ))}
            <NetworkConduitsAndPackets />
          </group>
        </Canvas>
      )}
    </div>
  )
}
