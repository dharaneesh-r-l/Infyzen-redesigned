'use client'

import Image from 'next/image'
import type { ServiceItem } from './infyzen-data'

export const serviceImages: Record<
  ServiceItem['slug'],
  { src: string; position?: string }
> = {
  'networking-solutions': {
    src: '/services/networking.jpg',
    position: 'center 52%',
  },
  'cloud-solutions': {
    src: '/services/cloud-architecture.jpg',
    position: 'center center',
  },
  'it-strategy-solutions': {
    src: '/services/it-strategy.jpg',
    position: 'center 48%',
  },
  'biometric-solutions': {
    src: '/services/biometric.jpg',
    position: '58% center',
  },
  'firewall-security': {
    src: '/services/firewall.jpg',
    position: 'center 58%',
  },
  'surveillance-system': {
    src: '/services/surveillance.jpg',
    position: 'center 52%',
  },
  'video-conferencing': {
    src: '/services/video-conferencing.jpg',
    position: 'center 52%',
  },
  'security-management': {
    src: '/services/security-management.jpg',
    position: 'center center',
  },
  'infrastructure-solutions': {
    src: '/services/infrastructure.jpg',
    position: 'center center',
  },
  'industrial-iot': {
    src: '/services/industrial-iot.jpg',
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
