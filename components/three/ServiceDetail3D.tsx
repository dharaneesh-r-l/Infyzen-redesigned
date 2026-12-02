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
    groupRef.current.rotation.y += delta * 0.2
    groupRef.current.position.y = Math.sin(t * 0.9) * 0.08
  })

  return (
    <group ref={groupRef} position={[1.45, 0, 0]}>
      {renderSculptureBySlug(slug)}
    </group>
  )
}

function renderSculptureBySlug(slug: string) {
  switch (slug) {
    case 'networking-solutions':
      return (
        <group>
          {[
            [0, 0, 0],
            [-0.95, 0.55, 0.3],
            [0.95, 0.55, -0.3],
            [-0.75, -0.65, -0.35],
            [0.75, -0.65, 0.35],
          ].map(([x, y, z], i) => (
            <mesh key={i} position={[x, y, z]}>
              <boxGeometry
                args={i === 0 ? [0.42, 0.42, 0.42] : [0.22, 0.22, 0.22]}
              />
              <meshStandardMaterial
                color={i === 0 ? '#9bd400' : '#25303a'}
                emissive={i === 0 ? '#9bd400' : '#4a6475'}
                emissiveIntensity={i === 0 ? 0.55 : 0.22}
                metalness={0.82}
                roughness={0.22}
              />
            </mesh>
          ))}
          <mesh rotation={[0.45, 0.3, 0]}>
            <torusGeometry args={[1.25, 0.012, 8, 56]} />
            <meshStandardMaterial
              color="#9bd400"
              emissive="#9bd400"
              emissiveIntensity={0.45}
            />
          </mesh>
        </group>
      )

    case 'cloud-solutions':
      return (
        <group>
          {[-0.6, 0, 0.6].map((y, idx) => (
            <group key={idx} position={[0, y, 0]}>
              <mesh>
                <boxGeometry args={[1.85 - idx * 0.22, 0.14, 1.85 - idx * 0.22]} />
                <meshStandardMaterial
                  color="#1b232b"
                  metalness={0.85}
                  roughness={0.24}
                />
              </mesh>
              <mesh position={[0, 0.08, 0]}>
                <boxGeometry args={[1.87 - idx * 0.22, 0.018, 1.87 - idx * 0.22]} />
                <meshStandardMaterial
                  color="#9bd400"
                  emissive="#9bd400"
                  emissiveIntensity={0.55 - idx * 0.12}
                />
              </mesh>
            </group>
          ))}
        </group>
      )

    case 'it-strategy-solutions':
      return (
        <group rotation={[0.25, 0.4, 0.15]}>
          {[0, 1, 2].map((i) => (
            <mesh
              key={i}
              position={[(i - 1) * 0.48, (i - 1) * 0.26, 0]}
              rotation={[0, i * 0.35, 0]}
            >
              <boxGeometry args={[1.25, 0.06, 0.72]} />
              <meshStandardMaterial
                color={i === 2 ? '#9bd400' : '#212b35'}
                emissive={i === 2 ? '#9bd400' : '#354857'}
                emissiveIntensity={i === 2 ? 0.5 : 0.2}
                metalness={0.85}
                roughness={0.22}
              />
            </mesh>
          ))}
        </group>
      )

    case 'biometric-solutions':
      return (
        <group rotation={[0.2, 0, 0]}>
          {[0.48, 0.82, 1.18].map((r, i) => (
            <mesh key={r} rotation={[i * 0.35, i * 0.2, 0]}>
              <torusGeometry args={[r, 0.022, 10, 56]} />
              <meshStandardMaterial
                color={i === 1 ? '#9bd400' : '#3d4c59'}
                emissive={i === 1 ? '#9bd400' : '#2a3742'}
                emissiveIntensity={i === 1 ? 0.65 : 0.2}
                metalness={0.85}
                roughness={0.2}
              />
            </mesh>
          ))}
          <mesh>
            <octahedronGeometry args={[0.24, 0]} />
            <meshStandardMaterial
              color="#9bd400"
              emissive="#9bd400"
              emissiveIntensity={0.5}
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>
        </group>
      )

    case 'firewall-security':
      return (
        <group>
          <mesh rotation={[0.25, 0.2, 0]}>
            <icosahedronGeometry args={[0.98, 0]} />
            <meshStandardMaterial
              color="#192128"
              metalness={0.88}
              roughness={0.22}
            />
          </mesh>
          <mesh rotation={[0.25, 0.2, 0]} scale={1.15}>
            <icosahedronGeometry args={[0.98, 0]} />
            <meshBasicMaterial
              color="#9bd400"
              wireframe
              transparent
              opacity={0.42}
            />
          </mesh>
        </group>
      )

    case 'surveillance-system':
      return (
        <group rotation={[0.35, -0.3, 0]}>
          <mesh>
            <cylinderGeometry args={[0.75, 0.92, 0.28, 24]} />
            <meshStandardMaterial
              color="#1f2832"
              metalness={0.88}
              roughness={0.22}
            />
          </mesh>
          <mesh position={[0, -0.22, 0]}>
            <sphereGeometry args={[0.56, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
            <meshStandardMaterial
              color="#12181e"
              metalness={0.9}
              roughness={0.14}
            />
          </mesh>
          <mesh position={[0, -0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.68, 0.016, 8, 48]} />
            <meshStandardMaterial
              color="#9bd400"
              emissive="#9bd400"
              emissiveIntensity={0.65}
            />
          </mesh>
        </group>
      )

    case 'video-conferencing':
      return (
        <group>
          {[-0.62, 0.62].map((x, i) => (
            <mesh key={i} position={[x, 0, 0]} rotation={[0, i === 0 ? 0.28 : -0.28, 0]}>
              <boxGeometry args={[0.82, 1.05, 0.06]} />
              <meshStandardMaterial
                color={i === 1 ? '#222d37' : '#192128'}
                metalness={0.86}
                roughness={0.24}
              />
            </mesh>
          ))}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.018, 0.018, 1.25, 8]} />
            <meshStandardMaterial
              color="#9bd400"
              emissive="#9bd400"
              emissiveIntensity={0.65}
            />
          </mesh>
        </group>
      )

    case 'security-management':
      return (
        <group>
          <mesh rotation={[0.3, 0.5, 0]}>
            <cylinderGeometry args={[0.92, 0.92, 0.92, 6]} />
            <meshStandardMaterial
              color="#1b232b"
              metalness={0.88}
              roughness={0.22}
            />
          </mesh>
          <mesh rotation={[0.3, 0.5, 0]} scale={1.12}>
            <cylinderGeometry args={[0.92, 0.92, 0.92, 6]} />
            <meshBasicMaterial
              color="#9bd400"
              wireframe
              transparent
              opacity={0.36}
            />
          </mesh>
        </group>
      )

    case 'infrastructure-solutions':
      return (
        <group>
          {[-0.68, 0, 0.68].map((x, i) => (
            <group key={i} position={[x, 0, 0]}>
              <mesh>
                <boxGeometry args={[0.46, 1.65 - Math.abs(i - 1) * 0.28, 0.55]} />
                <meshStandardMaterial
                  color="#1c242d"
                  metalness={0.86}
                  roughness={0.24}
                />
              </mesh>
              <mesh position={[0, 0.2, 0.29]}>
                <boxGeometry args={[0.32, 0.025, 0.02]} />
                <meshStandardMaterial
                  color="#9bd400"
                  emissive="#9bd400"
                  emissiveIntensity={0.65}
                />
              </mesh>
            </group>
          ))}
        </group>
      )

    case 'industrial-iot':
    default:
      return (
        <group rotation={[0.25, 0.25, 0]}>
          <mesh>
            <boxGeometry args={[1.85, 0.08, 0.12]} />
            <meshStandardMaterial
              color="#9bd400"
              emissive="#9bd400"
              emissiveIntensity={0.45}
              metalness={0.7}
              roughness={0.22}
            />
          </mesh>
          {[-0.7, 0, 0.7].map((x, i) => (
            <mesh
              key={i}
              position={[x, i === 1 ? -0.45 : 0.45, 0]}
            >
              <boxGeometry args={[0.36, 0.36, 0.36]} />
              <meshStandardMaterial
                color="#1f2933"
                metalness={0.86}
                roughness={0.24}
              />
            </mesh>
          ))}
        </group>
      )
  }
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
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[4, 5, 4]}
          intensity={1.3}
          color="#ffffff"
        />
        <pointLight position={[2, 1, 2]} intensity={2.2} color="#9bd400" />
        <ServiceSculpture slug={slug} />
      </Canvas>
    </div>
  )
}
