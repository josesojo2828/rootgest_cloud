export interface PropertySearchOption {
  id: string;
  label: string;
}

export interface Feature {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: string;
  badge?: string;
}

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  agents: string;
  price: string;
  period: string;
  description: string;
  popular?: boolean;
  highlight?: boolean;
  features: string[];
  cta: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  agency: string;
  location: string;
  quote: string;
  metric?: string;
  metricLabel?: string;
  rating?: number;
  highlight?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CrmStageItem {
  name: string;
  price: string;
  active?: boolean;
  win?: boolean;
}

export interface CrmStage {
  label: string;
  items: CrmStageItem[];
}

export const LANDING_DATA = {
  brand: {
    name: "ROOTGEST",
    tagline: "CLOUD",
    subtitle: "El Sistema Operativo Inmobiliario de Alto Rendimiento",
    heroHeadline1: "LA OPORTUNIDAD",
    heroHeadline2: "DE TU FUTURO",
    heroSubtitle: "CRM, inventario y visitas en una plataforma diseñada para que tu agencia inmobiliaria cierre mejor y escale sin límites.",
  },
  
  propertyTypes: [
    { value: "casa-piso", label: "Casas y Departamentos" },
    { value: "terreno", label: "Terrenos y Lotes" },
    { value: "comercial", label: "Locales y Oficinas" },
    { value: "desarrollo", label: "Proyectos / Desarrollos" },
  ],

  budgets: [
    { value: "any", label: "Cualquier presupuesto" },
    { value: "hasta-300k", label: "Hasta $300,000 USD" },
    { value: "300k-600k", label: "$300,000 – $600,000 USD" },
    { value: "600k-plus", label: "Más de $600,000 USD" },
  ],

  coreFeatures: [
    {
      id: "tenant",
      number: "01",
      title: "Tenant Aislado y Seguro",
      description: "Tus datos, clientes e inventario totalmente aislados por agencia con encriptación enterprise.",
      icon: "ShieldCheck",
    },
    {
      id: "roles",
      number: "02",
      title: "Roles y Permisos Claros",
      description: "Define jerarquías sin esfuerzo: Broker Principal, Agentes Comerciales, Asistentes y Marketing.",
      icon: "Users",
    },
    {
      id: "domain",
      number: "03",
      title: "Dominio & Web Propia",
      description: "Tu propio portal inmobiliario SEO-friendly sincronizado en tiempo real con el catálogo.",
      icon: "Globe",
    },
  ],

  bentoFeatures: {
    crm: {
      title: "Pipeline de Ventas en Vivo",
      leadCount: "28 leads este mes",
      stages: [
        { label: "NUEVO", items: [{ name: "Casa Olivos", price: "$420k" }, { name: "Piso Centro", price: "$285k" }] },
        { label: "CONTACTADO", items: [{ name: "Villa Norte", price: "Hoy 16:30" }] },
        { label: "VISITA AGENDADA", items: [{ name: "Ático Park", price: "$610k", active: true }] },
        { label: "CERRADO", items: [{ name: "Casa Lago", price: "Ganado", win: true }] },
      ] as CrmStage[],
    },
    technicalSheet: {
      title: "Ficha Técnica Inteligente",
      address: "Av. del Parque 180, Polanco",
      status: "Disponible",
      specs: [
        { label: "Superficie", value: "180 m²" },
        { label: "Dormitorios", value: "3 Hab" },
        { label: "Baños", value: "2.5 Baños" },
      ],
    },
    analytics: {
      title: "Analítica & BI Integrado",
      conversionRate: "68%",
      metric1: "Calificados: 34",
      metric2: "En curso: 16",
      growth: "+12.4% vs mes anterior",
    },
    syndication: {
      title: "Sindicación Multi-Portal",
      description: "Publicá una vez. Tu inventario se sincroniza automáticamente con portales y redes.",
      channels: ["Website", "Facebook", "Instagram", "WhatsApp Business"],
    },
  },

  pricingTiers: [
    {
      id: "pro",
      name: "PRO",
      agents: "1 Agente Principal",
      price: "$29",
      period: "/ mes",
      description: "Presencia digital profesional y CRM inmobiliario esencial.",
      features: [
        "Hasta 20 propiedades activas",
        "CRM de seguimiento básico",
        "Portal web con plantilla esencial",
        "Soporte vía Ticket y Email",
      ],
      cta: "Comenzar gratis",
      popular: false,
    },
    {
      id: "premium",
      name: "PREMIUM",
      badge: "MÁS ELEGIDO",
      agents: "Hasta 3 Agentes",
      price: "$69",
      period: "/ mes",
      description: "Potencia el crecimiento de tu equipo con automatización de leads.",
      popular: true,
      highlight: true,
      features: [
        "Hasta 100 propiedades activas",
        "Pipeline de ventas avanzado",
        "Sindicación a 3 portales",
        "Lead routing automático por zona",
        "Contratos y firma digital estándar",
      ],
      cta: "Probar Plan Premium",
    },
    {
      id: "agencia",
      name: "AGENCIA",
      agents: "Agentes Ilimitados",
      price: "$159",
      period: "/ mes",
      description: "Back-office completo, comisiones y control total para grandes estructuras.",
      features: [
        "Propiedades ilimitadas",
        "Sindicación multi-portal ilimitada",
        "BI profundo + tablero de comisiones",
        "Dominio personalizado incluido",
        "Account Manager dedicado",
      ],
      cta: "Contactar a Ventas",
      popular: false,
    },
  ],

  comparisonRows: [
    { feature: "Agentes permitidos", pro: "1 Agente", premium: "Hasta 3 Agentes", agencia: "Ilimitados" },
    { feature: "Propiedades activas", pro: "Hasta 20", premium: "Hasta 100", agencia: "Ilimitadas" },
    { feature: "CRM Inmobiliario", pro: "Básico", premium: "Avanzado + Pipeline", agencia: "Avanzado + Automation" },
    { feature: "Portal Web Propio", pro: "Plantilla Esencial", premium: "Personalizado", agencia: "Personalizado + Dominio" },
    { feature: "Gestión de Leads", pro: "Manual", premium: "Automática", agencia: "Asignación inteligente" },
    { feature: "Sindicación de Portales", pro: "No disponible", premium: "3 Portales", agencia: "Ilimitados" },
    { feature: "Firma Digital", pro: "Básica", premium: "Incluida", agencia: "Contratos dinámicos" },
    { feature: "Soporte Técnico", pro: "Email", premium: "Prioritario", agencia: "Account Manager 24/7" },
  ],

  testimonials: [
    {
      id: "1",
      quote: "Pasamos de perseguir archivos de Excel a dirigir una operación con ritmo, contexto y responsables claros.",
      author: "Marina Soler",
      role: "Broker Principal",
      agency: "Nortea Real Estate",
      location: "Madrid",
      metric: "+40%",
      metricLabel: "más cierres en 90 días",
      highlight: true,
    },
    {
      id: "2",
      quote: "La sindicación a portales nos ahorró 18 horas por semana. Publicamos una propiedad y sale impecable en todos lados.",
      author: "Tomás Arrieta",
      role: "Director Comercial",
      agency: "Ladera Capital",
      location: "Monterrey",
      metric: "18h",
      metricLabel: "ahorradas por semana",
    },
    {
      id: "3",
      quote: "El broker ve la película completa y cada agente sabe exactamente cuál es el siguiente paso con el comprador.",
      author: "Ana Paredes",
      role: "Broker Managing Partner",
      agency: "Casa Norte",
      location: "Guadalajara",
      metric: "28.4%",
      metricLabel: "tasa de conversión",
    },
  ],

  faqs: [
    {
      question: "¿Cuánto tarda el lanzamiento de mi agencia en RootGest Cloud?",
      answer: "Puedes tener tu espacio de agencia configurado con tu dominio y catálogo inicial en menos de 10 minutos. Si ya cuentas con base de datos o planillas, nuestro equipo te ayuda en la importación masiva.",
    },
    {
      question: "¿Puedo cambiar de plan cuando la agencia crezca?",
      answer: "Por supuesto. Puedes hacer upgrade o downgrade desde tu panel de facturación en cualquier momento; los límites y nuevos módulos se habilitan instantáneamente.",
    },
    {
      question: "¿Cómo funciona la sindicación automática a portales?",
      answer: "RootGest Cloud genera feeds estandarizados (XML/JSON/API) y publica automáticamente tus propiedades seleccionadas en los portales aliados, manteniendo fotos, precios y estados siempre al día.",
    },
    {
      question: "¿Los datos de mi inmobiliaria están seguros y aislados?",
      answer: "Absolutamente. Cada agencia (tenant) opera sobre una base de datos aislada lógicamente con encriptación en reposo y en tránsito. Tus contactos y clientes son 100% tu propiedad.",
    },
    {
      question: "¿Se incluye soporte y acompañamiento inicial?",
      answer: "Sí, todos los planes incluyen acceso a nuestra base de conocimiento y soporte por tickets. En planes Premium y Agencia contás con onboarding guiado personal y soporte prioritario.",
    },
  ],
};
