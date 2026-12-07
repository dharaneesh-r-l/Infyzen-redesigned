'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react'
import {
  companyInfo,
  partnerBrands,
  services,
  type ServiceItem,
} from './infyzen-data'
import { ServiceProductVisual } from './ServiceVisual'

gsap.registerPlugin(ScrollTrigger)

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      className={`brand ${footer ? 'brand-footer' : ''}`}
      href="/"
      aria-label="Infyzen Technologies home"
    >
      <span className="brand-logo-wrap" aria-hidden="true">
        <Image
          src="/favicon.png"
          alt=""
          width={32}
          height={32}
          className="brand-logo-img"
          priority={!footer}
        />
      </span>
      <span className="brand-word">
        Infyzen <b>Technologies</b>
      </span>
    </Link>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-wrap">
        <Brand />
        <button
          className="menu-toggle"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav
          className={open ? 'nav-links nav-open' : 'nav-links'}
          aria-label="Main navigation"
        >
          <Link
            href="/about"
            className={pathname === '/about' ? 'is-active' : ''}
            onClick={() => setOpen(false)}
          >
            About
          </Link>
          <Link
            href="/services"
            className={pathname === '/services' ? 'is-active' : ''}
            onClick={() => setOpen(false)}
          >
            Services
          </Link>
          <a href="/#partners" onClick={() => setOpen(false)}>
            Partners
          </a>
          <Link
            href="/contact"
            className="nav-cta"
            onClick={() => setOpen(false)}
          >
            Contact <ArrowUpRight size={15} />
          </Link>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-top">
        <div className="footer-contact">
          <p className="eyebrow">Start a conversation</p>
          <h2>
            Good technology
            <br />
            starts with a <span>hello.</span>
          </h2>
          <Link href="/contact" className="button button-lime">
            Contact our team <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="footer-info">
          <Brand footer />
          <p>{companyInfo.tagline}</p>
          <a
            href={companyInfo.mapsUrl}
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={16} /> {companyInfo.addressLine1}
            <br />
            {companyInfo.addressLine2}
          </a>
          {companyInfo.phones.map((p) => (
            <a href={p.href} key={p.href}>
              <Phone size={16} /> {p.label}
            </a>
          ))}
          <a href={`mailto:${companyInfo.email}`}>
            <Mail size={16} /> {companyInfo.email}
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {companyInfo.name}</p>
        <div className="footer-links">
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <a href="#top" className="footer-top-link">
          Back to top
        </a>
      </div>
    </footer>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-image-layer" aria-hidden="true">
        <Image
          src="/hero-infrastructure.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-image"
        />
      </div>
      <div className="hero-scrim" aria-hidden="true" />

      <div className="hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">
            <span className="status-dot" /> Infyzen Technologies · Enterprise Systems
          </p>
          <h1>
            Enterprise
            <br />
            infrastructure,
            <br />
            built to <span>endure.</span>
          </h1>
          <p className="hero-copy">
            End-to-end networking, cloud architecture, cybersecurity,
            surveillance, and industrial automation—engineered in Coimbatore for
            ambitious organizations.
          </p>
          <div className="hero-actions">
            <Link href="/services" className="button button-lime">
              Explore capabilities <ArrowUpRight size={17} />
            </Link>
            <Link href="/contact" className="text-link">
              Discuss a project <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>

        <div className="hero-stage-note" aria-hidden="true">
          <span>INFYZEN / CORE ARCHITECTURE</span>
          <small>NETWORKING · CLOUD · SECURITY · IIOT</small>
        </div>
      </div>

      <div className="hero-datum-bar">
        <span>COIMBATORE · TAMIL NADU</span>
        <span>10 CORE CAPABILITIES</span>
        <span>THINK DIGITAL, GROW GLOBAL</span>
      </div>
    </section>
  )
}

function ServicesSection({ full = false }: { full?: boolean }) {
  const flagship = services[0]
  const featured = services.slice(1, 5)
  const catalogue = services.slice(5)
  const [activeIndexSlug, setActiveIndexSlug] = useState<string>(catalogue[0].slug)
  const activeIndexService =
    catalogue.find((s) => s.slug === activeIndexSlug) ?? catalogue[0]
  const FlagshipIcon = flagship.icon

  return (
    <section className="services-section section-pad" id="services">
      <div className="section-head reveal-block">
        <div>
          <p className="eyebrow">Capabilities &amp; Systems</p>
          <h2>
            Technology,
            <br className="desktop-break" /> architected <span>for scale.</span>
          </h2>
        </div>
        <p className="section-intro">
          Ten specialized practice areas spanning core connectivity, perimeter
          security, enterprise cloud, and intelligent industrial systems.
        </p>
      </div>

      {/* Flagship Split-Screen Feature (01) */}
      <Link
        href={`/${flagship.slug}`}
        className="service-flagship reveal-block"
      >
        <div className="service-flagship-copy">
          <div className="service-meta-row">
            <span className="service-chapter">{flagship.chapter}</span>
            <span className="service-discipline">{flagship.discipline}</span>
          </div>
          <h3>{flagship.title}</h3>
          <p>{flagship.detail}</p>
          <ul className="service-scope-list">
            {flagship.scope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <span className="service-link">
            Explore {flagship.title.toLowerCase()} <ArrowUpRight size={16} />
          </span>
        </div>
        <div className="service-flagship-visual">
          <span className="service-icon-badge">
            <FlagshipIcon size={18} />
          </span>
          <ServiceProductVisual slug={flagship.slug} />
        </div>
      </Link>

      {/* Asymmetrical Architectural Grid (02 - 05) */}
      <div className="service-asymmetric-grid">
        {featured.map((service, idx) => {
          const Icon = service.icon
          const isWide = idx === 0 || idx === 3
          return (
            <Link
              href={`/${service.slug}`}
              className={`service-arch-card stagger-card ${
                isWide ? 'is-wide' : 'is-compact'
              }`}
              key={service.slug}
            >
              <div className="service-arch-visual">
                <ServiceProductVisual slug={service.slug} />
              </div>
              <div className="service-arch-body">
                <div className="service-meta-row">
                  <span className="service-chapter">{service.chapter}</span>
                  <span className="service-discipline">{service.discipline}</span>
                  <span className="service-icon-inline">
                    <Icon size={16} />
                  </span>
                </div>
                <h3>{service.title}</h3>
                <p>{full ? service.detail : service.summary}</p>
                {full && (
                  <ul className="service-scope-list">
                    {service.scope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                <span className="service-link">
                  View specification <ArrowUpRight size={15} />
                </span>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Numbered Architectural Index (06 - 10) */}
      <div className="service-index-block reveal-block">
        <div className="service-index-header">
          <p className="eyebrow">Specialized Systems · 06–10</p>
          <span>Full-spectrum physical &amp; operational technology</span>
        </div>
        <div className="service-index-layout">
          <div className="service-index-list">
            {catalogue.map((service) => {
              const Icon = service.icon
              const isSelected = service.slug === activeIndexService.slug
              return (
                <Link
                  href={`/${service.slug}`}
                  key={service.slug}
                  className={`service-index-row ${isSelected ? 'is-selected' : ''}`}
                  onMouseEnter={() => setActiveIndexSlug(service.slug)}
                  onFocus={() => setActiveIndexSlug(service.slug)}
                >
                  <span className="service-chapter">{service.chapter}</span>
                  <div className="service-index-main">
                    <div className="service-index-title">
                      <Icon size={17} />
                      <h3>{service.title}</h3>
                    </div>
                    <p>{full ? service.detail : service.summary}</p>
                  </div>
                  <span className="service-discipline">{service.discipline}</span>
                  <span className="service-index-arrow" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </Link>
              )
            })}
          </div>
          <aside className="service-index-preview" aria-hidden="true">
            <div className="service-index-preview-head">
              <span className="service-chapter">{activeIndexService.chapter}</span>
              <span className="service-discipline">
                {activeIndexService.discipline}
              </span>
            </div>
            <div className="service-index-preview-stage">
              <ServiceProductVisual slug={activeIndexService.slug} />
            </div>
            <div className="service-index-preview-foot">
              <strong>{activeIndexService.title}</strong>
              <span>{activeIndexService.scope.join(' · ')}</span>
            </div>
          </aside>
        </div>
      </div>

      {!full && (
        <div className="center-action">
          <Link href="/services" className="button button-outline">
            View full capabilities directory <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </section>
  )
}

function NetworkFeature() {
  return (
    <section className="network-feature">
      <div className="network-art-stage" aria-hidden="true">
        <Image
          src="/services/networking.jpg"
          alt=""
          fill
          sizes="(max-width: 960px) 100vw, 50vw"
          className="network-art-image"
        />
      </div>
      <div className="network-copy reveal-block">
        <p className="eyebrow">Infrastructure, interconnected</p>
        <h2>
          Every system.
          <br />
          <span>Working as one.</span>
        </h2>
        <p>
          We bring networks, cloud, security and people together into one
          dependable technology foundation—designed around the way your business
          actually works.
        </p>
        <Link href="/about" className="text-link">
          Meet Infyzen <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  )
}

function Partners() {
  return (
    <section
      className="partners section-pad"
      id="partners"
      aria-labelledby="partners-title"
    >
      <div className="partners-head reveal-block">
        <div>
          <p className="eyebrow">Technology Ecosystem</p>
          <h2 id="partners-title">Technology brands</h2>
        </div>
        <p className="partners-sub">
          Technology brands represented across Infyzen&apos;s enterprise
          networking, surveillance, security, and infrastructure capabilities.
        </p>
      </div>
      <ul className="partner-grid">
        {partnerBrands.map((brand) => (
          <li className="partner-item stagger-partner" key={brand.name}>
            <div className="partner-image">
              <Image
                src={brand.src}
                alt={`${brand.name} logo`}
                width={brand.width}
                height={brand.height}
                sizes="(max-width: 640px) 42vw, (max-width: 960px) 28vw, 210px"
              />
            </div>
            <span className="partner-name">{brand.name}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function AboutBlock() {
  return (
    <section className="about-block">
      <div className="about-art reveal-block">
        <div className="about-brand-seal">
          <Image
            src="/favicon.png"
            alt="Infyzen Technologies emblem"
            width={56}
            height={56}
          />
        </div>
        <div className="about-wordmark">
          <span>INFYZEN</span>
          <span>TECHNOLOGIES</span>
        </div>
        <small>
          THINK DIGITAL,
          <br />
          GROW GLOBAL.
        </small>
        <div className="about-art-meta">
          <span>SIVANANDA COLONY</span>
          <span>COIMBATORE · 641012</span>
        </div>
      </div>
      <div className="about-copy reveal-block">
        <p className="eyebrow">Technology partnership</p>
        <h2>
          We are
          <br />
          <span>Infyzen Technologies.</span>
        </h2>
        <p>{companyInfo.description}</p>
        <Link href="/about" className="button button-outline">
          More about us <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  )
}

function Enquiry() {
  const [status, setStatus] = useState<'idle' | 'opened' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(companyInfo.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="enquiry section-pad" id="enquiry">
      <div className="enquiry-heading reveal-block">
        <p className="eyebrow">Have a project in mind?</p>
        <h2>
          Make an <span>enquiry.</span>
        </h2>
        <p>
          Share your contact details and requirements. Submitting prepares a
          pre-addressed email in your default mail application.
        </p>
      </div>
      <form
        className="enquiry-form reveal-block"
        noValidate
        onSubmit={(e) => {
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          const name = String(data.get('name') ?? '').trim()
          const phone = String(data.get('phone') ?? '').trim()
          const email = String(data.get('email') ?? '').trim()
          const notes = String(data.get('notes') ?? '').trim()

          if (name.length < 2) {
            setStatus('error')
            setErrorMsg('Please enter your full name.')
            return
          }
          if (phone.replace(/\D/g, '').length < 7) {
            setStatus('error')
            setErrorMsg('Please enter a valid contact number.')
            return
          }
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setStatus('error')
            setErrorMsg('Please enter a valid email address.')
            return
          }

          setErrorMsg('')
          const subject = encodeURIComponent(`Website enquiry from ${name}`)
          const body = encodeURIComponent(
            `Name: ${name}\nPhone: ${phone}\nEmail: ${email}${
              notes ? `\nRequirement: ${notes}` : ''
            }`,
          )
          window.location.href = `mailto:${companyInfo.email}?subject=${subject}&body=${body}`
          setStatus('opened')
        }}
      >
        <label>
          Full name
          <input
            name="name"
            placeholder="Enter your name"
            autoComplete="name"
            required
          />
        </label>
        <label>
          Phone number
          <input
            name="phone"
            type="tel"
            placeholder="Enter your phone number"
            autoComplete="tel"
            required
          />
        </label>
        <label>
          Email address
          <input
            name="email"
            type="email"
            placeholder="Enter your business email"
            autoComplete="email"
            required
          />
        </label>
        <label>
          Requirement (optional)
          <input
            name="notes"
            placeholder="Networking, cloud, firewall, surveillance..."
          />
        </label>

        {status === 'error' && (
          <p className="form-feedback is-error" role="alert">
            {errorMsg}
          </p>
        )}

        {status === 'opened' && (
          <p className="form-feedback is-info" role="status">
            Your email application should open with your enquiry details. If it
            did not open automatically, email{' '}
            <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a>.
          </p>
        )}

        <div className="form-actions">
          <button className="button button-lime" type="submit">
            Open email client <ArrowUpRight size={16} />
          </button>
          <button
            type="button"
            className="button button-outline"
            onClick={handleCopyEmail}
          >
            {copied ? (
              <>
                <Check size={15} /> Email copied
              </>
            ) : (
              <>
                <Copy size={15} /> Copy {companyInfo.email}
              </>
            )}
          </button>
        </div>
        <span className="form-note">
          Direct mailto handoff — no form data is stored on this site.
        </span>
      </form>
    </section>
  )
}

function HomePage() {
  return (
    <>
      <Hero />
      <div className="ticker" aria-label="Core capabilities">
        <div className="ticker-track">
          {[
            'Networking solutions',
            'Cloud systems',
            'Firewall & security',
            'Surveillance systems',
            'Infrastructure engineering',
            'Industrial IoT',
            'Networking solutions',
            'Cloud systems',
            'Firewall & security',
            'Surveillance systems',
            'Infrastructure engineering',
            'Industrial IoT',
          ].map((item, i) => (
            <span key={i}>
              <i />
              {item}
            </span>
          ))}
        </div>
      </div>
      <ServicesSection />
      <NetworkFeature />
      <Partners />
      <AboutBlock />
      <Enquiry />
    </>
  )
}

function AboutPage() {
  return (
    <>
      <section className="inner-hero">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">Who we are</p>
          <h1>
            Think digital.
            <br />
            <span>Grow global.</span>
          </h1>
          <p>
            Technology partnership built around your business—not the other way
            around.
          </p>
        </motion.div>
      </section>
      <AboutBlock />
      <section className="about-detail section-pad">
        <p className="eyebrow">Our approach</p>
        <h2>
          Reliable today.
          <br />
          <span>Ready for tomorrow.</span>
        </h2>
        <div className="approach-grid">
          <article className="stagger-card">
            <span>01</span>
            <h3>Understand</h3>
            <p>
              We start with your business, your people, and the challenges you
              need technology to solve.
            </p>
          </article>
          <article className="stagger-card">
            <span>02</span>
            <h3>Design</h3>
            <p>
              We shape practical solutions around your environment, objectives,
              and operating needs.
            </p>
          </article>
          <article className="stagger-card">
            <span>03</span>
            <h3>Support</h3>
            <p>
              We help keep the systems you rely on running and evolving as your
              business grows.
            </p>
          </article>
        </div>
      </section>
      <Partners />
      <Enquiry />
    </>
  )
}

function ServicesPage() {
  return (
    <>
      <section className="inner-hero">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">Our capabilities</p>
          <h1>
            Connected solutions.
            <br />
            <span>Real-world impact.</span>
          </h1>
          <p>
            Explore the ten technology domains that help businesses operate,
            connect, and grow securely.
          </p>
        </motion.div>
      </section>
      <ServicesSection full />
      <Enquiry />
    </>
  )
}

function ContactPage() {
  return (
    <>
      <section className="inner-hero">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">Get in touch</p>
          <h1>
            Let&apos;s make
            <br />
            <span>technology work.</span>
          </h1>
          <p>
            Connect with our Coimbatore team to talk through your requirements.
          </p>
        </motion.div>
      </section>
      <Enquiry />
      <section className="contact-details section-pad">
        <div className="reveal-block">
          <p className="eyebrow">Visit or call</p>
          <h2>
            We&apos;re here
            <br />
            to help.
          </h2>
        </div>
        <div className="contact-list reveal-block">
          <a href={companyInfo.mapsUrl} target="_blank" rel="noreferrer">
            <MapPin />
            <span>
              <b>Address</b>
              {companyInfo.addressLine1}
              <br />
              {companyInfo.addressLine2}
            </span>
          </a>
          <a href={companyInfo.phones[0].href}>
            <Phone />
            <span>
              <b>Call us</b>
              {companyInfo.phones[0].label}
              <br />
              {companyInfo.phones[1].label}
            </span>
          </a>
          <a href={`mailto:${companyInfo.email}`}>
            <Mail />
            <span>
              <b>Email</b>
              {companyInfo.email}
            </span>
          </a>
          <div>
            <Clock />
            <span>
              <b>Opening hours</b>
              {companyInfo.hours.days}
              <br />
              {companyInfo.hours.time}
            </span>
          </div>
        </div>
      </section>
    </>
  )
}

function ServiceDetail({ service }: { service: ServiceItem }) {
  const Icon = service.icon
  const idx = services.findIndex((s) => s.slug === service.slug)
  const prevService = services[(idx - 1 + services.length) % services.length]
  const nextService = services[(idx + 1) % services.length]

  return (
    <>
      <section className="detail-hero">
        <div className="detail-image-bg">
          <ServiceProductVisual slug={service.slug} />
        </div>
        <motion.div
          className="detail-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link href="/services" className="breadcrumb-link">
            <ArrowLeft size={14} /> All capabilities
          </Link>
          <p className="eyebrow">
            <Icon size={16} /> {service.chapter} · {service.discipline}
          </p>
          <h1>
            {service.title}
            <span>.</span>
          </h1>
          <p>{service.detail}</p>
          <ul className="service-scope-list">
            {service.scope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link href="/contact" className="button button-lime">
            Discuss your requirements <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </section>

      <section className="detail-support section-pad">
        <div className="detail-support-inner">
          <div>
            <p className="eyebrow">A considered approach</p>
            <h2>
              Built for the way
              <br />
              <span>your business works.</span>
            </h2>
            <p>
              {service.summary} Our team works with you to understand your
              requirements and identify a practical solution for your
              environment.
            </p>
          </div>
          <div className="detail-pager">
            <Link href={`/${prevService.slug}`} className="detail-pager-link">
              <small>Previous capability</small>
              <span>
                <ArrowLeft size={15} /> {prevService.title}
              </span>
            </Link>
            <Link href={`/${nextService.slug}`} className="detail-pager-link">
              <small>Next capability</small>
              <span>
                {nextService.title} <ArrowRight size={15} />
              </span>
            </Link>
          </div>
        </div>
      </section>
      <Enquiry />
    </>
  )
}

export default function InfyzenSite({ page }: { page?: string }) {
  const mainRef = useRef<HTMLElement>(null)
  const service = services.find((item) => item.slug === page)

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (reducedMotion || !mainRef.current) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-block').forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        })
      })

      const serviceCards = gsap.utils.toArray<HTMLElement>('.stagger-card')
      if (serviceCards.length > 0) {
        gsap.from(serviceCards, {
          y: 22,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: serviceCards[0],
            start: 'top 86%',
            once: true,
          },
        })
      }

      const partnerItems = gsap.utils.toArray<HTMLElement>('.stagger-partner')
      if (partnerItems.length > 0) {
        gsap.from(partnerItems, {
          y: 14,
          opacity: 0,
          duration: 0.45,
          stagger: 0.03,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: partnerItems[0],
            start: 'top 90%',
            once: true,
          },
        })
      }
    }, mainRef)

    return () => ctx.revert()
  }, [page])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          ref={mainRef}
          id="main-content"
          key={page || 'home'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.28 }}
        >
          {!page ? (
            <HomePage />
          ) : page === 'about' ? (
            <AboutPage />
          ) : page === 'services' ? (
            <ServicesPage />
          ) : page === 'contact' ? (
            <ContactPage />
          ) : service ? (
            <ServiceDetail service={service} />
          ) : (
            <section className="inner-hero">
              <p className="eyebrow">Page not found</p>
              <h1>
                Let&apos;s get you
                <br />
                <span>back on track.</span>
              </h1>
              <Link href="/" className="button button-lime">
                Back to home <ArrowRight size={16} />
              </Link>
            </section>
          )}
        </motion.main>
      </AnimatePresence>
      <Footer />
    </MotionConfig>
  )
}
