import {
  Network,
  Cloud,
  MoveUpRight,
  ScanFace,
  ShieldCheck,
  Camera,
  Video,
  Server,
  Cpu,
} from 'lucide-react'

export const companyInfo = {
  name: 'Infyzen Technologies',
  tagline: 'Think Digital, Grow Global.',
  description:
    'We are committed to empowering businesses with technology solutions that drive growth, efficiency and security. Founded with a vision to deliver reliable, future-ready IT services, we create customized solutions for the challenges of modern enterprises.',
  addressLine1: 'Sivananda Colony, Coimbatore,',
  addressLine2: 'Tamil Nadu 641012',
  mapsUrl:
    'https://maps.google.com/?q=Sivananda+Colony,+Coimbatore,+Tamil+Nadu+641012',
  phones: [
    { label: '+91 94428 48828', href: 'tel:+919442848828' },
    { label: '+91 90477 77209', href: 'tel:+919047777209' },
  ],
  email: 'admin@infyzentechnologies.com',
  hours: {
    days: 'Monday to Saturday',
    time: '10:00 am – 6:40 pm',
  },
} as const

export const services = [
  {
    slug: 'networking-solutions',
    chapter: '01',
    discipline: 'Connectivity',
    title: 'Networking Solutions',
    icon: Network,
    summary:
      'Robust, scalable networks built for seamless connectivity and secure data flow.',
    detail:
      'We design and implement tailored network infrastructures, ensuring seamless connectivity, high performance, and secure data flow across all your devices and locations. Our expertise spans LAN/WAN setups, enterprise Wi-Fi, and advanced routing solutions that keep your business running without interruption.',
    scope: [
      'LAN / WAN Architecture',
      'Enterprise Wi-Fi Coverage',
      'Advanced Routing & Switching',
    ],
  },
  {
    slug: 'cloud-solutions',
    chapter: '02',
    discipline: 'Cloud Systems',
    title: 'Cloud Solutions',
    icon: Cloud,
    summary:
      'Scalable cloud systems that streamline operations and support growth.',
    detail:
      'Our cloud services empower organizations to store, manage, and access data seamlessly while reducing infrastructure costs and improving efficiency. We provide customized cloud strategies, including cloud migration, hybrid cloud environments, and cloud-native application management.',
    scope: [
      'Cloud Migration Strategy',
      'Hybrid Cloud Environments',
      'Cloud-Native Management',
    ],
  },
  {
    slug: 'it-strategy-solutions',
    chapter: '03',
    discipline: 'Advisory',
    title: 'IT Strategy Solutions',
    icon: MoveUpRight,
    summary: 'Technology strategies aligned with your business objectives.',
    detail:
      'We craft tailored IT strategies that align with your business objectives. Our focus is on optimizing technology investments to improve efficiency and drive growth. Our experts help you plan, implement, and innovate with confidence.',
    scope: [
      'Technology Roadmapping',
      'Investment Optimization',
      'Implementation Planning',
    ],
  },
  {
    slug: 'biometric-solutions',
    chapter: '04',
    discipline: 'Access Control',
    title: 'Biometric Solutions',
    icon: ScanFace,
    summary:
      'Identity and access management for people, places and systems.',
    detail:
      'Our biometric solutions enhance security and streamline access management. Services include fingerprint, facial recognition, and iris-based systems tailored for businesses, institutions, and enterprises.',
    scope: [
      'Fingerprint Access Systems',
      'Facial Recognition',
      'Iris-Based Verification',
    ],
  },
  {
    slug: 'firewall-security',
    chapter: '05',
    discipline: 'Cybersecurity',
    title: 'Firewall Services & Security',
    icon: ShieldCheck,
    summary: 'Layered protection for networks, devices and business data.',
    detail:
      'We deliver advanced firewall and network security solutions to safeguard your business against cyber threats. As trusted partners of leading security brands like SOPHOS, we offer next-generation firewalls, intrusion prevention systems, and endpoint security solutions tailored to your organization’s needs.',
    scope: [
      'Next-Generation Firewalls',
      'Intrusion Prevention Systems',
      'Endpoint Security',
    ],
  },
  {
    slug: 'surveillance-system',
    chapter: '06',
    discipline: 'Monitoring',
    title: 'Surveillance System',
    icon: Camera,
    summary: 'Intelligent monitoring solutions for business and assets.',
    detail:
      'Infyzen Technologies delivers advanced surveillance solutions to ensure complete security for your business and assets. We provide cutting-edge CCTV, IP cameras, and monitoring systems tailored to your needs.',
    scope: [
      'IP Camera Networks',
      'Enterprise CCTV Systems',
      'Centralized Monitoring',
    ],
  },
  {
    slug: 'video-conferencing',
    chapter: '07',
    discipline: 'Collaboration',
    title: 'Video Conferencing Solutions',
    icon: Video,
    summary: 'Connected meeting spaces that bring teams together.',
    detail:
      'We deliver advanced video conferencing solutions to enable seamless communication and collaboration. We provide high-definition video, crystal-clear audio, and smart conferencing tools that connect teams across locations.',
    scope: [
      'HD Room Video Systems',
      'Acoustic Audio Engineering',
      'Multi-Location Collaboration',
    ],
  },
  {
    slug: 'security-management',
    chapter: '08',
    discipline: 'Operations',
    title: 'Security & Management Services',
    icon: Server,
    summary: 'End-to-end IT infrastructure management and security.',
    detail:
      'We offer end-to-end IT infrastructure solutions to build a strong foundation for your business. Our services include network design, server setups, storage solutions, and data center management tailored to your requirements.',
    scope: [
      'Server & Storage Setups',
      'Data Center Management',
      'Continuous Security Operations',
    ],
  },
  {
    slug: 'infrastructure-solutions',
    chapter: '09',
    discipline: 'Core Systems',
    title: 'Infrastructure Solutions',
    icon: Server,
    summary: 'Reliable, future-ready technology infrastructure.',
    detail:
      'Infyzen Technologies offers end-to-end IT infrastructure solutions to build a strong foundation for your business. Our services include network design, server setups, storage solutions, and data center management.',
    scope: [
      'Network & Server Design',
      'Enterprise Storage Systems',
      'Data Center Architecture',
    ],
  },
  {
    slug: 'industrial-iot',
    chapter: '10',
    discipline: 'Automation',
    title: 'Industrial IoT Solutions',
    icon: Cpu,
    summary: 'Connected industrial systems for smarter operations.',
    detail:
      'We empower industries with smart, connected Industrial IoT solutions that drive automation, efficiency, and real-time decision-making. Our IIoT services integrate sensors, devices, and industrial systems to collect and analyze data.',
    scope: [
      'Sensor & Device Integration',
      'Industrial Telemetry',
      'Operational Automation',
    ],
  },
] as const

export type ServiceItem = (typeof services)[number]

export const partnerBrands = [
  { name: 'Hikvision', src: '/brands/hikvision.png', width: 375, height: 125 },
  { name: 'CP Plus', src: '/brands/cp-plus.png', width: 375, height: 125 },
  { name: 'SOPHOS', src: '/brands/sophos.png', width: 375, height: 125 },
  { name: 'Honeywell', src: '/brands/honeywell.png', width: 375, height: 125 },
  { name: 'UNV', src: '/brands/unv.png', width: 375, height: 125 },
  { name: 'Prama', src: '/brands/prama.png', width: 375, height: 125 },
  { name: 'Dahua', src: '/brands/dahua.png', width: 375, height: 125 },
  { name: 'Fortinet', src: '/brands/fortinet.png', width: 375, height: 125 },
  { name: 'SonicWall', src: '/brands/sonicwall.png', width: 375, height: 125 },
  { name: 'WatchGuard', src: '/brands/watchguard.png', width: 375, height: 125 },
  { name: 'Aruba', src: '/brands/aruba.png', width: 375, height: 125 },
  { name: 'Dell', src: '/brands/dell.png', width: 375, height: 125 },
  { name: 'eSSL', src: '/brands/essl.png', width: 200, height: 100 },
] as const
