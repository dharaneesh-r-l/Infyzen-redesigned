'use client'

import Image from 'next/image'
import type { ServiceItem } from './infyzen-data'

export const serviceImages: Record<
  ServiceItem['slug'],
  { src: string; position?: string }
> = {
  'networking-solutions': {
    src: '/services/networking.webp',
    position: 'center 52%',
  },
  'cloud-solutions': {
    src: '/services/cloud-architecture.webp',
    position: 'center center',
  },
  'it-strategy-solutions': {
    src: '/services/it-strategy.webp',
    position: 'center 48%',
  },
  'biometric-solutions': {
    src: '/services/biometric.webp',
    position: '58% center',
  },
  'firewall-security': {
    src: '/services/firewall.webp',
    position: 'center 58%',
  },
  'surveillance-system': {
    src: '/services/surveillance.webp',
    position: 'center 52%',
  },
  'video-conferencing': {
    src: '/services/video-conferencing.webp',
    position: 'center 52%',
  },
  'security-management': {
    src: '/services/security-management.webp',
    position: 'center center',
  },
  'infrastructure-solutions': {
    src: '/services/infrastructure.webp',
    position: 'center center',
  },
  'industrial-iot': {
    src: '/services/industrial-iot.webp',
    position: 'center center',
  },
}

export function ServiceProductVisual({
  slug,
  className = '',
  sizes = '(max-width: 640px) 100vw, (max-width: 960px) 80vw, 45vw',
}: {
  slug: ServiceItem['slug']
  className?: string
  sizes?: string
}) {
  const image = serviceImages[slug]

  return (
    <div className={`service-visual ${className}`} aria-hidden="true">
      <Image
        src={image.src}
        alt=""
        fill
        sizes={sizes}
        className="service-product-image"
        style={{ objectPosition: image.position }}
      />
    </div>
  )
}
