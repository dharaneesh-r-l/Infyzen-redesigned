import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import InfyzenSite from '@/components/infyzen-site'
import { services } from '@/components/infyzen-data'

const pageTitles: Record<string, string> = {
  about: 'About',
  services: 'Services',
  contact: 'Contact',
  ...Object.fromEntries(services.map(({ slug, title }) => [slug, title])),
}

const pages = Object.keys(pageTitles)

const pageDescriptions: Record<string, string> = {
  about: 'Learn about Infyzen Technologies, a Coimbatore-based technology solutions provider for networking, security and enterprise infrastructure.',
  services: 'Explore networking, cloud, IT strategy, biometrics, firewall security, surveillance, collaboration, infrastructure and Industrial IoT services.',
  contact: 'Contact Infyzen Technologies in Coimbatore for networking, cybersecurity, surveillance, infrastructure and technology solutions.',
  'networking-solutions': 'Enterprise networking solutions covering LAN and WAN architecture, routing, switching and Wi-Fi infrastructure.',
  'cloud-solutions': 'Cloud solutions covering migration strategy, hybrid environments and cloud-native application management.',
  'it-strategy-solutions': 'Technology strategy and planning aligned with business objectives and investment priorities.',
  'biometric-solutions': 'Fingerprint, facial recognition and iris-based access and identity solutions for organizations.',
  'firewall-security': 'Firewall, intrusion prevention and endpoint security solutions for protecting enterprise networks.',
  'surveillance-system': 'CCTV, IP camera and centralized monitoring solutions for business and asset surveillance.',
  'video-conferencing': 'Enterprise video conferencing and meeting-room systems for clear, connected collaboration.',
  'security-management': 'Security management and operational support for business IT environments.',
  'infrastructure-solutions': 'Network, server, storage and data-centre infrastructure solutions for businesses.',
  'industrial-iot': 'Industrial IoT solutions integrating sensors, devices and automation systems.',
}

export function generateStaticParams() {
  return pages.map((page) => ({ page }))
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params
  const title = pageTitles[page]
  const description = pageDescriptions[page]

  if (!title || !description) notFound()

  return {
    title,
    description,
  }
}

export default async function ContentPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params

  if (!pages.includes(page)) notFound()

  return <InfyzenSite page={page} />
}
