'use client'

import { useEffect, useRef, useState } from 'react'

export function useSceneCapabilities() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [canRender3D, setCanRender3D] = useState(false)
  const [capabilitiesReady, setCapabilitiesReady] = useState(false)
  const [inView, setInView] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setCanRender3D(false)
      setCapabilitiesReady(true)
      return
    }

    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
      const supported = Boolean(gl)
      gl?.getExtension('WEBGL_lose_context')?.loseContext()
      setCanRender3D(supported)
    } catch {
      setCanRender3D(false)
    } finally {
      setCapabilitiesReady(true)
    }

    const checkViewport = () => setIsMobile(window.innerWidth < 768)
    checkViewport()
    window.addEventListener('resize', checkViewport, { passive: true })
    return () => window.removeEventListener('resize', checkViewport)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
      },
      { rootMargin: '120px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { containerRef, canRender3D, capabilitiesReady, inView, isMobile }
}
