'use client'

import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useSceneCapabilities } from './useWebGLSupport'

function TopologyCluster({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const rootRef = useRef<THREE.Group>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)
  const packetsRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const nodePositions = useMemo(() => {
    const pts: [number, number, number][] = []
    for (let i = 0; i < 9; i++) {
      const angle = (i / 9) * Math.PI * 2
      const radius = i % 2 === 0 ? 1.85 : 1.4
      const y = Math.sin(angle * 2) * 0.45
      pts.push([Math.cos(angle) * radius, y, Math.sin(angle) * radius])
    }
    return pts
  }, [])

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime()
    const damp = 1 - Math.exp(-4 * delta)

    if (rootRef.current) {
      const targetRx = -pointer.current.y * 0.25
      const targetRy = pointer.current.x * 0.35 + t * 0.12
      rootRef.current.rotation.x += (targetRx - rootRef.current.rotation.x) * damp
      rootRef.current.rotation.y += (targetRy - rootRef.current.rotation.y) * damp
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.22
    if (ring2Ref.current) ring2Ref.current.rotation.z = -t * 0.18
    if (ring3Ref.current) ring3Ref.current.rotation.z = t * 0.14

    if (packetsRef.current) {
      for (let i = 0; i < 18; i++) {
        const angle = t * (0.45 + (i % 3) * 0.15) + (i / 18) * Math.PI * 2
        const r = i % 3 === 0 ? 1.85 : i % 3 === 1 ? 1.45 : 1.15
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
        <octahedronGeometry args={[0.68, 0]} />
        <meshStandardMaterial color="#1b232b" metalness={0.85} roughness={0.22} />
      </mesh>
      <mesh scale={1.06}>
        <octahedronGeometry args={[0.68, 0]} />
        <meshBasicMaterial color="#9bd400" wireframe transparent opacity={0.45} />
      </mesh>

      {/* Orbital Infrastructure Rings */}
      <mesh ref={ring1Ref} rotation={[1.15, 0.2, 0]}>
        <torusGeometry args={[1.85, 0.014, 12, 72]} />
        <meshStandardMaterial color="#9bd400" emissive="#9bd400" emissiveIntensity={0.6} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[1.25, -0.45, 0.5]}>
        <torusGeometry args={[1.45, 0.012, 12, 64]} />
        <meshStandardMaterial color="#586a76" emissive="#3d5260" emissiveIntensity={0.35} />
      </mesh>
      <mesh ref={ring3Ref} rotation={[0.95, 0.35, -0.3]}>
        <torusGeometry args={[1.15, 0.01, 10, 56]} />
        <meshStandardMaterial color="#9bd400" emissive="#9bd400" emissiveIntensity={0.35} />
      </mesh>

      {/* Peripheral System Nodes */}
      {nodePositions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <boxGeometry args={[0.12, 0.12, 0.12]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#9bd400' : '#d8e2e6'}
            emissive={i % 2 === 0 ? '#9bd400' : '#4a6475'}
            emissiveIntensity={i % 2 === 0 ? 0.9 : 0.3}
            metalness={0.6}
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* Live Data Packets */}
      <instancedMesh ref={packetsRef} args={[undefined, undefined, 18]}>
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshBasicMaterial color="#b6ec24" toneMapped={false} />
      </instancedMesh>
    </group>
  )
}

export default function NetworkTopology3D() {
  const { containerRef, canRender3D, inView, isMobile } = useSceneCapabilities()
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
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[4, 5, 4]} intensity={1.4} color="#ffffff" />
          <pointLight position={[-3, -2, 3]} intensity={2.2} color="#9bd400" />
          <TopologyCluster pointer={pointer} />
        </Canvas>
      ) : (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            placeItems: 'center',
            color: '#9bd400',
            fontFamily: 'var(--font-display)',
            fontSize: '32px',
            fontWeight: 700,
          }}
        >
          IF
        </div>
      )}

      <div className="network-hud-label hud-a">
        NETWORK <b>ONLINE</b>
      </div>
      <div className="network-hud-label hud-b">
        SECURITY <b>ACTIVE</b>
      </div>
      <div className="network-hud-label hud-c">
        CLOUD <b>CONNECTED</b>
      </div>
    </div>
  )
}
