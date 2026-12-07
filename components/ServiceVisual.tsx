'use client'

import Image from 'next/image'
import type { ServiceItem } from './infyzen-data'

const serviceImages: Record<
  ServiceItem['slug'],
  { src: string; position?: string }
> = {
  'networking-solutions': {
    src: '/services/networking.jpg',
    position: 'center 52%',
  },
  'cloud-solutions': {
    src: '/hero-infrastructure.jpg',
    position: '68% center',
  },
  'it-strategy-solutions': {
    src: '/hero-infrastructure.jpg',
    position: '48% center',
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
    src: '/hero-infrastructure.jpg',
    position: '78% center',
  },
  'infrastructure-solutions': {
    src: '/hero-infrastructure.jpg',
    position: '60% center',
  },
  'industrial-iot': {
    src: '/services/networking.jpg',
    position: '75% center',
  },
}

export function ServiceProductVisual({
  slug,
  className = '',
}: {
  slug: ServiceItem['slug']
  className?: string
}) {
  const image = serviceImages[slug]

  return (
    <div className={`service-visual ${className}`} aria-hidden="true">
      <Image
        src={image.src}
        alt=""
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 960px) 80vw, 45vw"
        className="service-product-image"
        style={{ objectPosition: image.position }}
      />
    </div>
  )
}
