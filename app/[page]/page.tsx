import type { Metadata } from 'next'
import InfyzenSite from '@/components/infyzen-site'

const pages = ['about', 'services', 'contact', 'networking-solutions', 'cloud-solutions', 'it-strategy-solutions', 'biometric-solutions', 'firewall-security', 'surveillance-system', 'video-conferencing', 'security-management', 'infrastructure-solutions', 'industrial-iot']

export function generateStaticParams() {
  return pages.map((page) => ({ page }))
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params
  const title = page.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
  return { title, description: `Explore ${title.toLowerCase()} from Infyzen Technologies in Coimbatore.` }
}

export default async function ContentPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params
  return <InfyzenSite page={page} />
}
