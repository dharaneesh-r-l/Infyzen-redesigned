'use client'

import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useSceneCapabilities } from './useWebGLSupport'

function TopologyCluster({
  pointer,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>
}) {
  const rootRef = useRef<THREE.Group>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)
  const packetsRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const nodePositions = useMemo(() => {
    const pts: [number, number, number][] = []
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      const radius = i % 2 === 0 ? 1.82 : 1.38
      const y = Math.sin(angle * 2) * 0.42
      pts.push([Math.cos(angle) * radius, y, Math.sin(angle) * radius])
    }
    return pts
  }, [])

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime()
    const damp = 1 - Math.exp(-3.5 * delta)

    if (rootRef.current) {
      const targetRx = -pointer.current.y * 0.22
      const targetRy = pointer.current.x * 0.3 + t * 0.08
      rootRef.current.rotation.x +=
        (targetRx - rootRef.current.rotation.x) * damp
      rootRef.current.rotation.y +=
        (targetRy - rootRef.current.rotation.y) * damp
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.16
    if (ring2Ref.current) ring2Ref.current.rotation.z = -t * 0.12
    if (ring3Ref.current) ring3Ref.current.rotation.z = t * 0.1

    if (packetsRef.current) {
      for (let i = 0; i < 12; i++) {
        const angle = t * (0.32 + (i % 3) * 0.1) + (i / 12) * Math.PI * 2
        const r = i % 3 === 0 ? 1.82 : i % 3 === 1 ? 1.42 : 1.12
        const tilt = i % 3 === 0 ? 0.42 : i % 3 === 1 ? -0.52 : 0.18
        const x = Math.cos(angle) * r
        const y = Math.sin(angle) * r * Math.sin(tilt)
        const z = Math.sin(angle) * r * Math.cos(tilt)
        dummy.position.set(x, y, z)
        dummy.scale.setScalar(i % 2 === 0 ? 1 : 0.72)
        dummy.updateMatrix()
        packetsRef.current.setMatrixAt(i, dummy.matrix)
      }
      packetsRef.current.instanceMatrix.needsUpdate = true
    }
  })

  return (
    <group ref={rootRef}>
      {/* Central faceted architectural core */}
      <mesh>
        <octahedronGeometry args={[0.66, 0]} />
        <meshStandardMaterial
          color="#1b232b"
          metalness={0.88}
          roughness={0.22}
        />
      </mesh>
      <mesh scale={1.06}>
        <octahedronGeometry args={[0.66, 0]} />
        <meshBasicMaterial
          color="#9bd400"
          wireframe
          transparent
          opacity={0.38}
        />
      </mesh>

      {/* Orbital Infrastructure Rings */}
      <mesh ref={ring1Ref} rotation={[1.15, 0.2, 0]}>
        <torusGeometry args={[1.82, 0.012, 10, 64]} />
        <meshStandardMaterial
          color="#9bd400"
          emissive="#9bd400"
          emissiveIntensity={0.48}
        />
      </mesh>
      <mesh ref={ring2Ref} rotation={[1.25, -0.45, 0.5]}>
        <torusGeometry args={[1.42, 0.01, 10, 56]} />
        <meshStandardMaterial
          color="#586a76"
          emissive="#3d5260"
          emissiveIntensity={0.28}
        />
      </mesh>
      <mesh ref={ring3Ref} rotation={[0.95, 0.35, -0.3]}>
        <torusGeometry args={[1.12, 0.009, 8, 48]} />
        <meshStandardMaterial
          color="#9bd400"
          emissive="#9bd400"
          emissiveIntensity={0.28}
        />
      </mesh>

      {/* Peripheral System Nodes */}
      {nodePositions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <boxGeometry args={[0.11, 0.11, 0.11]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#9bd400' : '#d8e2e6'}
            emissive={i % 2 === 0 ? '#9bd400' : '#4a6475'}
            emissiveIntensity={i % 2 === 0 ? 0.72 : 0.24}
            metalness={0.65}
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* Restrained Data Pulses */}
      <instancedMesh ref={packetsRef} args={[undefined, undefined, 12]}>
        <boxGeometry args={[0.06, 0.06, 0.06]} />
        <meshBasicMaterial color="#b6ec24" toneMapped={false} />
      </instancedMesh>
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
    >
      {canRender3D ? (
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          frameloop={inView ? 'always' : 'demand'}
          camera={{ position: [0, 0.35, 4.9], fov: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <ambientLight intensity={0.55} />
          <directionalLight
            position={[4, 5, 4]}
            intensity={1.35}
            color="#ffffff"
          />
          <pointLight position={[-3, -2, 3]} intensity={2.0} color="#9bd400" />
          <TopologyCluster pointer={pointer} />
        </Canvas>
      ) : (
        <div className="network-fallback-mark">
          <span>INFYZEN</span>
          <small>ARCHITECTURE</small>
        </div>
      )}

      <div className="network-hud-label hud-a">
        LAYER 01 <b>CONNECTIVITY</b>
      </div>
      <div className="network-hud-label hud-b">
        LAYER 02 <b>PERIMETER</b>
      </div>
      <div className="network-hud-label hud-c">
        LAYER 03 <b>CLOUD &amp; IOT</b>
      </div>
    </div>
  )
}
