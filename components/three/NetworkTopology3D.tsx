'use client'

import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useSceneCapabilities } from './useWebGLSupport'

function Rack({ position, rows = 4 }: { position: [number, number, number]; rows?: number }) {
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[0.72, 1.85, 0.58]} />
        <meshStandardMaterial color="#1b232b" metalness={0.82} roughness={0.24} />
      </mesh>
      {Array.from({ length: rows }).map((_, i) => (
        <mesh key={i} position={[0, 0.58 - i * 0.38, 0.295]}>
          <boxGeometry args={[0.56, 0.24, 0.018]} />
          <meshStandardMaterial
            color="#26313b"
            emissive={i === 1 ? '#9bd400' : '#3d4c58'}
            emissiveIntensity={i === 1 ? 0.38 : 0.12}
            metalness={0.74}
            roughness={0.28}
          />
        </mesh>
      ))}
    </group>
  )
}

function Architecture({
  pointer,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>
}) {
  const rootRef = useRef<THREE.Group>(null)
  const pulseRef = useRef<THREE.Mesh>(null)

  const paths = useMemo(
    () => [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.45, -0.8, 0),
        new THREE.Vector3(-1.25, -0.35, 0.1),
        new THREE.Vector3(-0.55, 0.15, 0),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.55, 0.15, 0),
        new THREE.Vector3(0.45, 0.15, 0),
        new THREE.Vector3(1.15, 0.15, 0),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(1.15, 0.15, 0),
        new THREE.Vector3(1.85, 0.75, 0),
        new THREE.Vector3(2.45, 1.05, 0),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.55, 0.15, 0),
        new THREE.Vector3(-0.3, 1.05, 0),
        new THREE.Vector3(0.15, 1.55, 0),
      ]),
    ],
    [],
  )

  useFrame(({ clock }, delta) => {
    const damp = 1 - Math.exp(-3.2 * delta)
    if (rootRef.current) {
      rootRef.current.rotation.y +=
        (-pointer.current.x * 0.12 - rootRef.current.rotation.y) * damp
      rootRef.current.rotation.x +=
        (-pointer.current.y * 0.06 - rootRef.current.rotation.x) * damp
    }
    if (pulseRef.current) {
      const t = (clock.getElapsedTime() * 0.12) % 1
      const point = paths[1].getPoint(t)
      pulseRef.current.position.copy(point)
    }
  })

  return (
    <group ref={rootRef} position={[0, -0.15, 0]} rotation={[0.04, -0.18, 0]}>
      <Rack position={[-1.95, -0.15, -0.15]} />
      <Rack position={[0.75, -0.15, -0.15]} />

      <group position={[-0.55, 0.15, 0]}>
        <mesh>
          <boxGeometry args={[0.72, 0.46, 0.32]} />
          <meshStandardMaterial color="#26323d" metalness={0.82} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0, 0.165]}>
          <boxGeometry args={[0.44, 0.035, 0.012]} />
          <meshStandardMaterial color="#9bd400" emissive="#9bd400" emissiveIntensity={0.7} />
        </mesh>
      </group>

      <group position={[1.15, 0.15, 0]}>
        <mesh>
          <boxGeometry args={[0.58, 0.58, 0.58]} />
          <meshStandardMaterial color="#202a33" metalness={0.86} roughness={0.2} />
        </mesh>
        <mesh scale={1.06}>
          <boxGeometry args={[0.58, 0.58, 0.58]} />
          <meshBasicMaterial color="#9bd400" wireframe transparent opacity={0.25} />
        </mesh>
      </group>

      <group position={[2.45, 1.05, 0]}>
        {[-0.42, 0, 0.42].map((x) => (
          <mesh key={x} position={[x, 0, 0]}>
            <boxGeometry args={[0.34, 1.22, 0.34]} />
            <meshStandardMaterial color="#26313a" metalness={0.82} roughness={0.24} />
          </mesh>
        ))}
        <mesh position={[0, 0.68, 0]}>
          <boxGeometry args={[1.18, 0.08, 0.34]} />
          <meshStandardMaterial color="#9bd400" emissive="#9bd400" emissiveIntensity={0.24} />
        </mesh>
      </group>

      {paths.map((path, i) => (
        <mesh key={i}>
          <tubeGeometry args={[path, 28, i === 1 ? 0.018 : 0.012, 5, false]} />
          <meshStandardMaterial
            color={i === 1 ? '#9bd400' : '#647782'}
            emissive={i === 1 ? '#9bd400' : '#26343d'}
            emissiveIntensity={i === 1 ? 0.45 : 0.12}
          />
        </mesh>
      ))}

      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.055, 10, 10]} />
        <meshBasicMaterial color="#c7ef43" toneMapped={false} />
      </mesh>

      <group position={[0.15, 1.55, 0]}>
        <mesh>
          <boxGeometry args={[1.05, 0.58, 0.36]} />
          <meshStandardMaterial color="#1e2831" metalness={0.82} roughness={0.22} />
        </mesh>
        {[-0.33, 0, 0.33].map((x) => (
          <mesh key={x} position={[x, 0, 0.19]}>
            <boxGeometry args={[0.22, 0.22, 0.012]} />
            <meshBasicMaterial color="#9bd400" transparent opacity={0.62} />
          </mesh>
        ))}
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
