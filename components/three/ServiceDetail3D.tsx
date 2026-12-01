'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useSceneCapabilities } from './useWebGLSupport'

function ServiceSculpture({ slug }: { slug: string }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()
    groupRef.current.rotation.y += delta * 0.25
    groupRef.current.position.y = Math.sin(t * 1.1) * 0.1
  })

  const isSecurity = slug.includes('firewall') || slug.includes('security') || slug.includes('biometric')
  const isCloudOrInfra = slug.includes('cloud') || slug.includes('infrastructure') || slug.includes('strategy')

  return (
    <group ref={groupRef} position={[1.4, 0, 0]}>
      {isSecurity ? (
        <>
          <mesh rotation={[0.3, 0.2, 0]}>
            <icosahedronGeometry args={[1.05, 1]} />
            <meshStandardMaterial color="#1a2229" metalness={0.85} roughness={0.22} />
          </mesh>
          <mesh rotation={[0.3, 0.2, 0]} scale={1.12}>
            <icosahedronGeometry args={[1.05, 1]} />
            <meshBasicMaterial color="#9bd400" wireframe transparent opacity={0.45} />
          </mesh>
          <mesh rotation={[1.2, 0.3, 0]}>
            <torusGeometry args={[1.55, 0.018, 10, 64]} />
            <meshStandardMaterial color="#9bd400" emissive="#9bd400" emissiveIntensity={0.8} />
          </mesh>
        </>
      ) : isCloudOrInfra ? (
        <>
          {[-0.55, 0, 0.55].map((y, idx) => (
            <group key={idx} position={[0, y, 0]}>
              <mesh>
                <boxGeometry args={[1.7 - idx * 0.16, 0.16, 1.7 - idx * 0.16]} />
                <meshStandardMaterial color="#1d262f" metalness={0.8} roughness={0.25} />
              </mesh>
              <mesh position={[0, 0.09, 0]}>
                <boxGeometry args={[1.72 - idx * 0.16, 0.02, 1.72 - idx * 0.16]} />
                <meshStandardMaterial
                  color="#9bd400"
                  emissive="#9bd400"
                  emissiveIntensity={0.65 - idx * 0.12}
                />
              </mesh>
            </group>
          ))}
        </>
      ) : (
        <>
          <mesh rotation={[0.4, 0.4, 0]}>
            <torusKnotGeometry args={[0.82, 0.14, 96, 16]} />
            <meshStandardMaterial color="#1f2932" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh rotation={[0.4, 0.4, 0]} scale={1.03}>
            <torusKnotGeometry args={[0.82, 0.14, 72, 12]} />
            <meshBasicMaterial color="#9bd400" wireframe transparent opacity={0.35} />
          </mesh>
        </>
      )}
    </group>
  )
}

export default function ServiceDetail3D({ slug }: { slug: string }) {
  const { containerRef, canRender3D, inView, isMobile } = useSceneCapabilities()

  if (!canRender3D || isMobile) return null

  return (
    <div
      ref={containerRef}
      style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.25]}
        frameloop={inView ? 'always' : 'demand'}
        camera={{ position: [0, 0.2, 4.6], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 5, 4]} intensity={1.3} color="#ffffff" />
        <pointLight position={[2, 1, 2]} intensity={2.4} color="#9bd400" />
        <ServiceSculpture slug={slug} />
      </Canvas>
    </div>
  )
}
