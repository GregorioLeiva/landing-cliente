import {
  Scale,
  Briefcase,
  Building2,
  LineChart,
  ShieldCheck,
  Users,
  Clock,
  Award,
  HeartHandshake,
  Headset,
} from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
  TiktokIcon,
} from '@/components/brand-icons'

type IconType = ComponentType<SVGProps<SVGSVGElement>>

/**
 * ============================================================
 *  CONFIGURACIÓN DEL SITIO
 *  Edita este archivo para personalizar la plantilla para
 *  cualquier cliente: textos, contacto, redes y servicios.
 * ============================================================
 */

export const site = {
  name: 'Norvana',
  tagline: 'Soluciones profesionales para tu negocio',
  // Logo: texto del logo. Reemplaza por una imagen si lo prefieres.
  logoText: 'Norvana',
}

export const nav = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'Contacto', href: '#contacto' },
]

export const hero = {
  badge: 'Consultoría & Servicios profesionales',
  title: 'Impulsamos el crecimiento de tu empresa',
  subtitle:
    'Acompañamos a profesionales independientes y pequeñas empresas con soluciones a medida, transparentes y orientadas a resultados reales.',
  primaryCta: { label: 'Solicitar información', href: '#contacto' },
  secondaryCta: { label: 'Ver servicios', href: '#servicios' },
  image: '/images/hero.png',
  imageAlt: 'Equipo profesional colaborando en una oficina moderna',
  stats: [
    { value: '12+', label: 'Años de experiencia' },
    { value: '450+', label: 'Clientes satisfechos' },
    { value: '98%', label: 'Tasa de retención' },
  ],
}

export const about = {
  eyebrow: 'Sobre nosotros',
  title: 'Un equipo comprometido con tu éxito',
  description:
    'Somos una firma de servicios profesionales que combina experiencia, cercanía y tecnología para ayudarte a tomar mejores decisiones. Trabajamos contigo, no solo para ti.',
  image: '/images/about.png',
  imageAlt: 'Profesional trabajando en una oficina moderna y luminosa',
  mission: {
    title: 'Nuestra misión',
    text: 'Brindar soluciones claras y efectivas que generen confianza y valor sostenible para cada cliente.',
  },
  values: [
    'Transparencia en cada proceso',
    'Atención personalizada y cercana',
    'Resultados medibles y orientados a objetivos',
    'Compromiso ético y profesional',
  ],
}

export type Service = {
  icon: IconType
  title: string
  description: string
}

export const servicesSection = {
  eyebrow: 'Servicios',
  title: 'Lo que hacemos por ti',
  subtitle:
    'Soluciones diseñadas para adaptarse a las necesidades de tu negocio en cada etapa.',
}

export const services: Service[] = [
  {
    icon: Scale,
    title: 'Asesoría Legal',
    description:
      'Acompañamiento jurídico integral para proteger y respaldar las decisiones de tu empresa.',
  },
  {
    icon: LineChart,
    title: 'Consultoría Financiera',
    description:
      'Planificación, análisis y estrategias para optimizar la salud financiera de tu negocio.',
  },
  {
    icon: Briefcase,
    title: 'Gestión Empresarial',
    description:
      'Mejoramos tus procesos internos para que tu organización funcione con eficiencia.',
  },
  {
    icon: Building2,
    title: 'Servicios Inmobiliarios',
    description:
      'Asesoramiento experto en compra, venta y administración de propiedades.',
  },
  {
    icon: Users,
    title: 'Recursos Humanos',
    description:
      'Selección, capacitación y gestión de talento para potenciar tu equipo de trabajo.',
  },
  {
    icon: ShieldCheck,
    title: 'Auditoría & Control',
    description:
      'Evaluamos y aseguramos el cumplimiento normativo de tus operaciones.',
  },
]

export type Benefit = {
  icon: IconType
  title: string
  description: string
}

export const benefitsSection = {
  eyebrow: '¿Por qué elegirnos?',
  title: 'Ventajas que marcan la diferencia',
  subtitle:
    'Más que un proveedor, somos un aliado estratégico para tu crecimiento.',
}

export const benefits: Benefit[] = [
  {
    icon: Award,
    title: 'Experiencia comprobada',
    description: 'Más de una década resolviendo desafíos reales de negocios.',
  },
  {
    icon: HeartHandshake,
    title: 'Trato personalizado',
    description: 'Cada cliente recibe una atención adaptada a sus objetivos.',
  },
  {
    icon: Headset,
    title: 'Soporte continuo',
    description: 'Estamos disponibles cuando nos necesitas, sin complicaciones.',
  },
  {
    icon: Clock,
    title: 'Respuesta ágil',
    description: 'Procesos eficientes para que no pierdas tiempo valioso.',
  },
  {
    icon: ShieldCheck,
    title: 'Confianza y seguridad',
    description: 'Manejamos tu información con la máxima confidencialidad.',
  },
  {
    icon: LineChart,
    title: 'Enfoque en resultados',
    description: 'Trabajamos con métricas claras y metas alcanzables.',
  },
]

export type Testimonial = {
  name: string
  role: string
  avatar: string
  quote: string
}

export const testimonialsSection = {
  eyebrow: 'Testimonios',
  title: 'Lo que dicen nuestros clientes',
  subtitle: 'La confianza de quienes ya trabajan con nosotros.',
}

export const testimonials: Testimonial[] = [
  {
    name: 'María Fernández',
    role: 'Gerente, Comercial Andina',
    avatar: '/images/avatar-1.png',
    quote:
      'El equipo entendió nuestras necesidades desde el primer día. Su asesoría transformó por completo la gestión de nuestra empresa.',
  },
  {
    name: 'Carlos Medina',
    role: 'Fundador, Estudio Medina',
    avatar: '/images/avatar-2.png',
    quote:
      'Profesionales, cercanos y siempre disponibles. Recomiendo sus servicios sin dudarlo a cualquier negocio en crecimiento.',
  },
  {
    name: 'Laura Gómez',
    role: 'Directora, Clínica Vital',
    avatar: '/images/avatar-3.png',
    quote:
      'Gracias a su acompañamiento logramos ordenar nuestras finanzas y proyectar el futuro con seguridad. Un aliado de verdad.',
  },
]

export const location = {
  eyebrow: 'Ubicación',
  title: 'Visítanos en nuestra oficina',
  address: 'Bartolomé Mitre 1120-1102, B2930 San Pedro, Provincia de Buenos Aires',
  hours: [
    { day: 'Lunes a Viernes', time: '9:00 – 18:00' },
    { day: 'Sábado', time: '9:00 – 13:00' },
    { day: 'Domingo', time: 'Cerrado' },
  ],
  // Reemplaza el "q" por la dirección o coordenadas de tu cliente.
  mapEmbedSrc:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d830.0236499100758!2d-59.668149930431206!3d-33.680614582341626!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95ba22d0796c16bb%3A0x6e44a6878069fc1c!2sBartolom%C3%A9%20Mitre%201120-1102%2C%20B2930%20San%20Pedro%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1781049124443!5m2!1ses-419!2sar" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade',
}

export const contact = {
  eyebrow: 'Contacto',
  title: 'Hablemos de tu proyecto',
  subtitle:
    'Completa el formulario o utiliza nuestros canales directos. Te responderemos a la brevedad.',
  phone: '+52 55 1234 5678',
  email: 'contacto@norvana.com',
  address: 'Av. Reforma 123, Piso 8, CDMX',
}

// WhatsApp: número en formato internacional, sin "+" ni espacios.
export const whatsapp = {
  number: '525512345678',
  message: 'Hola, me gustaría recibir más información sobre sus servicios.',
}

export type Social = {
  label: string
  href: string
  icon: IconType
}

export const socials: Social[] = [
  { label: 'Facebook', href: 'https://facebook.com', icon: FacebookIcon },
  { label: 'Instagram', href: 'https://instagram.com', icon: InstagramIcon },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: LinkedinIcon },
  { label: 'TikTok', href: 'https://tiktok.com', icon: TiktokIcon },
  { label: 'YouTube', href: 'https://youtube.com', icon: YoutubeIcon },
]

export const footer = {
  description:
    'Soluciones profesionales para pequeños negocios y empresas de servicios. Crecemos contigo.',
  quickLinks: nav.slice(0, 5),
  legalLinks: [
    { label: 'Aviso de privacidad', href: '#' },
    { label: 'Términos y condiciones', href: '#' },
    { label: 'Política de cookies', href: '#' },
  ],
}
