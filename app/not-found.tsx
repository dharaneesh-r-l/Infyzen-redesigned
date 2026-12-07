import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you requested could not be found.',
}

export default function NotFound() {
  return (
    <main id="main-content">
      <section className="inner-hero not-found-hero">
        <p className="eyebrow">404 · Page not found</p>
        <h1>
          We couldn&apos;t find
          <br />
          <span>that page.</span>
        </h1>
        <p>
          The page may have moved, or the address may be incorrect. Return home
          or browse our services.
        </p>
        <div className="not-found-actions">
          <Link href="/" className="button button-lime">
            Back to home <ArrowRight size={16} />
          </Link>
          <Link href="/services" className="button button-outline">
            Browse services <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  )
}
