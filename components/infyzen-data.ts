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

export const services = [
  {
    slug: 'networking-solutions',
    title: 'Networking Solutions',
    icon: Network,
    image: 'photo-1558494949-ef010cbdcc31',
    summary: 'Robust, scalable networks built for seamless connectivity and secure data flow.',
    detail:
      'We design and implement tailored network infrastructures, ensuring seamless connectivity, high performance, and secure data flow across all your devices and locations. Our expertise spans LAN/WAN setups, enterprise Wi-Fi, and advanced routing solutions that keep your business running without interruption.',
  },
  {
    slug: 'cloud-solutions',
    title: 'Cloud Solutions',
    icon: Cloud,
    image: 'photo-1451187580459-43490279c0fa',
    summary: 'Scalable cloud systems that streamline operations and support growth.',
    detail:
      'Our cloud services empower organizations to store, manage, and access data seamlessly while reducing infrastructure costs and improving efficiency. We provide customized cloud strategies, including cloud migration, hybrid cloud environments, and cloud-native application management.',
  },
  {
    slug: 'it-strategy-solutions',
    title: 'IT Strategy Solutions',
    icon: MoveUpRight,
    image: 'photo-1454165804606-c3d57bc86b40',
    summary: 'Technology strategies aligned with your business objectives.',
    detail:
      'We craft tailored IT strategies that align with your business objectives. Our focus is on optimizing technology investments to improve efficiency and drive growth. Our experts help you plan, implement, and innovate with confidence.',
  },
  {
    slug: 'biometric-solutions',
    title: 'Biometric Solutions',
    icon: ScanFace,
    image: 'photo-1563013544-824ae1b704d3',
    summary: 'Identity and access management for people, places and systems.',
    detail:
      'Our biometric solutions enhance security and streamline access management. Services include fingerprint, facial recognition, and iris-based systems tailored for businesses, institutions, and enterprises.',
  },
  {
    slug: 'firewall-security',
    title: 'Firewall Services & Security',
    icon: ShieldCheck,
    image: 'photo-1563986768609-322da13575f3',
    summary: 'Layered protection for networks, devices and business data.',
    detail:
      'We deliver advanced firewall and network security solutions to safeguard your business against cyber threats. As trusted partners of leading security brands like SOPHOS, we offer next-generation firewalls, intrusion prevention systems, and endpoint security solutions tailored to your organization’s needs.',
  },
  {
    slug: 'surveillance-system',
    title: 'Surveillance System',
    icon: Camera,
    image: 'photo-1557597774-9d273605dfa9',
    summary: 'Intelligent monitoring solutions for business and assets.',
    detail:
      'Infyzen Technologies delivers advanced surveillance solutions to ensure complete security for your business and assets. We provide cutting-edge CCTV, IP cameras, and monitoring systems tailored to your needs.',
  },
  {
    slug: 'video-conferencing',
    title: 'Video Conferencing Solutions',
    icon: Video,
    image: 'photo-1497366754035-f200968a6e72',
    summary: 'Connected meeting spaces that bring teams together.',
    detail:
      'We deliver advanced video conferencing solutions to enable seamless communication and collaboration. We provide high-definition video, crystal-clear audio, and smart conferencing tools that connect teams across locations.',
  },
  {
    slug: 'security-management',
    title: 'Security & Management Services',
    icon: Server,
    image: 'photo-1518770660439-4636190af475',
    summary: 'End-to-end IT infrastructure management and security.',
    detail:
      'We offer end-to-end IT infrastructure solutions to build a strong foundation for your business. Our services include network design, server setups, storage solutions, and data center management tailored to your requirements.',
  },
  {
    slug: 'infrastructure-solutions',
    title: 'Infrastructure Solutions',
    icon: Server,
    image: 'photo-1550751827-4bd374c3f58b',
    summary: 'Reliable, future-ready technology infrastructure.',
    detail:
      'Infyzen Technologies offers end-to-end IT infrastructure solutions to build a strong foundation for your business. Our services include network design, server setups, storage solutions, and data center management.',
  },
  {
    slug: 'industrial-iot',
    title: 'Industrial IoT Solutions',
    icon: Cpu,
    image: 'photo-1581091226825-a6a2a5aee158',
    summary: 'Connected industrial systems for smarter operations.',
    detail:
      'We empower industries with smart, connected Industrial IoT solutions that drive automation, efficiency, and real-time decision-making. Our IIoT services integrate sensors, devices, and industrial systems to collect and analyze data.',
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
