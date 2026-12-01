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
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  X,
} from 'lucide-react'
import { partnerBrands, services, type ServiceItem } from './infyzen-data'

gsap.registerPlugin(ScrollTrigger)

const HeroInfrastructureScene = dynamic(
  () => import('./three/HeroInfrastructureScene'),
  { ssr: false },
)

const NetworkTopology3D = dynamic(
  () => import('./three/NetworkTopology3D'),
  { ssr: false },
)

const ServiceDetail3D = dynamic(
  () => import('./three/ServiceDetail3D'),
  { ssr: false },
)

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      className={`brand ${footer ? 'brand-footer' : ''}`}
      href="/"
      aria-label="Infyzen Technologies home"
    >
      <span className="brand-mark" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span>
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
            Let&apos;s talk <ArrowUpRight size={15} />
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
          <p>Think Digital, Grow Global.</p>
          <a
            href="https://maps.google.com/?q=Sivananda+Colony,+Coimbatore,+Tamil+Nadu+641012"
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={16} /> Sivananda Colony, Coimbatore,
            <br />
            Tamil Nadu 641012
          </a>
          <a href="tel:+919442848828">
            <Phone size={16} /> +91 94428 48828
          </a>
          <a href="tel:+919047777209">
            <Phone size={16} /> +91 90477 77209
          </a>
          <a href="mailto:admin@infyzentechnologies.com">
            <Mail size={16} /> admin@infyzentechnologies.com
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Infyzen Technologies. All rights reserved.</span>
        <span>Monday to Saturday · 10:00 am – 6:40 pm</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <HeroInfrastructureScene />
      <div className="hero-scrim" aria-hidden="true" />

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow">
          <span className="status-dot" /> Technology that moves business forward
        </p>
        <h1>
          Build what&apos;s
          <br />
          next. <span>Securely.</span>
        </h1>
        <p className="hero-copy">
          From resilient infrastructure to intelligent security, we connect the
          technology that helps ambitious businesses grow.
        </p>
        <div className="hero-actions">
          <Link href="/contact" className="button button-lime">
            Enquire now <ArrowUpRight size={17} />
          </Link>
          <a href="#services" className="text-link">
            Explore solutions <ArrowDown size={16} />
          </a>
        </div>
      </motion.div>

      <div className="hero-caption">
        <span>01 / DIGITAL INFRASTRUCTURE</span>
        <span>COIMBATORE · INDIA</span>
      </div>
      <div className="hero-side-note">
        INFYZEN TECHNOLOGIES <span>—</span> THINK DIGITAL, GROW GLOBAL
      </div>
    </section>
  )
}

function ServicesSection({ compact = false }: { compact?: boolean }) {
  const shown = compact ? services.slice(0, 6) : services

  return (
    <section className="services-section section-pad" id="services">
      <div className="section-head reveal-block">
        <div>
          <p className="eyebrow">What we do</p>
          <h2>
            Technology, made
            <br className="desktop-break" /> <span>work for you.</span>
          </h2>
        </div>
        <p className="section-intro">
          Practical, dependable solutions across the systems your business relies
          on every day.
        </p>
      </div>

      <div className="service-grid">
        {shown.map((service, index) => {
          const Icon = service.icon
          const idxLabel = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`
          return (
            <Link
              href={`/${service.slug}`}
              className={`service-card stagger-card service-card-${index + 1}`}
              key={service.slug}
            >
              <div className="service-visual">
                <div
                  className="service-visual-img"
                  style={{
                    backgroundImage: `url(https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=1000&q=80)`,
                  }}
                />
                <div className="service-visual-scrim" />
                <span className="service-index">{idxLabel}</span>
                <span className="service-icon">
                  <Icon size={19} />
                </span>
              </div>
              <div className="service-copy">
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <span className="service-link">
                  Explore service <ArrowUpRight size={16} />
                </span>
              </div>
            </Link>
          )
        })}
      </div>

      {compact && (
        <div className="center-action">
          <Link href="/services" className="button button-outline">
            Explore all services <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </section>
  )
}

function NetworkFeature() {
  return (
    <section className="network-feature">
      <NetworkTopology3D />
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
        <p className="eyebrow">Technology relationships</p>
        <h2 id="partners-title">Brands We&apos;ve Worked With</h2>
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
        <div className="about-wordmark">
          <span>INFYZEN</span>
          <span>TECHNOLOGIES</span>
        </div>
        <small>
          THINK DIGITAL,
          <br />
          GROW GLOBAL.
        </small>
      </div>
      <div className="about-copy reveal-block">
        <p className="eyebrow">A trusted technology partner</p>
        <h2>
          We are
          <br />
          <span>Infyzen Technologies.</span>
        </h2>
        <p>
          We are committed to empowering businesses with technology solutions that
          drive growth, efficiency and security. Founded with a vision to deliver
          reliable, future-ready IT services, we create customized solutions for
          the challenges of modern enterprises.
        </p>
        <Link href="/about" className="button button-outline">
          More about us <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  )
}

function Enquiry() {
  const [sent, setSent] = useState(false)

  return (
    <section className="enquiry section-pad" id="enquiry">
      <div className="enquiry-heading reveal-block">
        <p className="eyebrow">Have a project in mind?</p>
        <h2>
          Make an <span>enquiry.</span>
        </h2>
        <p>Tell us a little about what you need. We&apos;ll be in touch.</p>
      </div>
      <form
        className="enquiry-form reveal-block"
        onSubmit={(e) => {
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          const subject = encodeURIComponent(
            `Website enquiry from ${data.get('name')}`,
          )
          const body = encodeURIComponent(
            `Name: ${data.get('name')}\nPhone: ${data.get('phone')}\nEmail: ${data.get('email')}`,
          )
          window.location.href = `mailto:admin@infyzentechnologies.com?subject=${subject}&body=${body}`
          setSent(true)
        }}
      >
        <label>
          Your name
          <input
            name="name"
            placeholder="Jane Smith"
            autoComplete="name"
            required
          />
        </label>
        <label>
          Phone number
          <input
            name="phone"
            type="tel"
            placeholder="+91 00000 00000"
            autoComplete="tel"
            required
          />
        </label>
        <label>
          Email address
          <input
            name="email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            required
          />
        </label>
        <button className="button button-lime" type="submit">
          {sent ? 'Open your email app' : 'Send enquiry'}{' '}
          <ArrowUpRight size={16} />
        </button>
        <span className="form-note">
          Your email app will open with your enquiry details.
        </span>
      </form>
    </section>
  )
}

function HomePage() {
  return (
    <>
      <Hero />
      <div className="ticker" aria-label="Services">
        <div className="ticker-track">
          {[
            'Network infrastructure',
            'Cloud systems',
            'Cybersecurity',
            'Business technology',
            'Network infrastructure',
            'Cloud systems',
            'Cybersecurity',
            'Business technology',
          ].map((item, i) => (
            <span key={i}>
              <i />
              {item}
            </span>
          ))}
        </div>
      </div>
      <ServicesSection compact />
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
            Explore the technology services that help businesses operate, connect
            and grow.
          </p>
        </motion.div>
      </section>
      <ServicesSection />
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
          <a
            href="https://maps.google.com/?q=Sivananda+Colony,+Coimbatore,+Tamil+Nadu+641012"
            target="_blank"
            rel="noreferrer"
          >
            <MapPin />
            <span>
              <b>Address</b>Sivananda Colony, Coimbatore,
              <br />
              Tamil Nadu 641012
            </span>
          </a>
          <a href="tel:+919442848828">
            <Phone />
            <span>
              <b>Call us</b>+91 94428 48828
              <br />
              +91 90477 77209
            </span>
          </a>
          <a href="mailto:admin@infyzentechnologies.com">
            <Mail />
            <span>
              <b>Email</b>admin@infyzentechnologies.com
            </span>
          </a>
          <div>
            <Sparkles />
            <span>
              <b>Opening hours</b>Monday to Saturday
              <br />
              10:00 am – 6:40 pm
            </span>
          </div>
        </div>
      </section>
    </>
  )
}

function ServiceDetail({ service }: { service: ServiceItem }) {
  const Icon = service.icon
  return (
    <>
      <section className="detail-hero">
        <div
          className="detail-image"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(19,25,31,.98) 8%, rgba(19,25,31,.76) 58%, rgba(19,25,31,.28)), url(https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=1800&q=85)`,
          }}
        />
        <ServiceDetail3D slug={service.slug} />
        <motion.div
          className="detail-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">
            <Icon size={16} /> Infyzen Technologies · Services
          </p>
          <h1>
            {service.title}
            <span>.</span>
          </h1>
          <p>{service.detail}</p>
          <Link href="/contact" className="button button-lime">
            Discuss your requirements <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </section>
      <section className="detail-support section-pad">
        <p className="eyebrow">A considered approach</p>
        <h2>
          Built for the way
          <br />
          <span>your business works.</span>
        </h2>
        <p>
          {service.summary} Our team works with you to understand your
          requirements and identify a practical solution for your environment.
        </p>
        <Link href="/services" className="text-link">
          Explore all services <ArrowRight size={16} />
        </Link>
      </section>
      <ServicesSection compact />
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
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        })
      })

      const serviceCards = gsap.utils.toArray<HTMLElement>('.stagger-card')
      if (serviceCards.length > 0) {
        gsap.from(serviceCards, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: serviceCards[0],
            start: 'top 85%',
            once: true,
          },
        })
      }

      const partnerItems = gsap.utils.toArray<HTMLElement>('.stagger-partner')
      if (partnerItems.length > 0) {
        gsap.from(partnerItems, {
          y: 16,
          opacity: 0,
          duration: 0.5,
          stagger: 0.04,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: partnerItems[0],
            start: 'top 88%',
            once: true,
          },
        })
      }
    }, mainRef)

    return () => ctx.revert()
  }, [page])

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          ref={mainRef}
          key={page || 'home'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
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
