// src/data/content.js — Fuente única de verdad para todo el contenido

export const BRAND = {
  name: 'AVANZA TRAUMATOLOGÍA',
  doctorName: 'Dr. Ludwing Edwin Mora Tasayco',
  doctorShort: 'Dr. Mora',
  tagline: 'Tu recuperación, en manos del especialista.',
  domain: 'drmoratraumatologo.pe',
  cmp: '042861',
  rne: '021064',
  address: 'Jr. Genaro Numa Llona 797, Zona D, San Juan de Miraflores, Lima',
  addressShort: 'San Juan de Miraflores, Lima',
  whatsapp: '51999999999', // Pendiente confirmar con cliente
  whatsappDisplay: '+51 999 999 999',
  email: 'consultas@avanzatraumatologia.pe',
  facebook: 'https://facebook.com/DrMoraCentroTraumatologico',
  mapsUrl: 'https://maps.google.com/maps?q=Jr.+Genaro+Numa+Llona+797+San+Juan+de+Miraflores+Lima&output=embed',
  mapsLink: 'https://maps.google.com/?q=Jr.+Genaro+Numa+Llona+797+San+Juan+de+Miraflores',
  scheduleUrl: '#contacto',
};

export const HERO = {
  badge: 'Traumatólogo en San Juan de Miraflores · CMP 042861',
  headline: 'Recupera tu movilidad.',
  headlineAccent: 'Sin esperas. Sin intermediarios.',
  subheadline: 'El Dr. Ludwing Mora, Jefe de Ortopedia del Hospital María Auxiliadora, ahora disponible en Lima Sur — con agenda digital 24/7.',
  ctaPrimary: 'Agendar mi cita ahora',
  ctaSecondary: 'Ver tratamientos disponibles',
  microcopy: 'Sin compromiso · Confirmación inmediata por WhatsApp',
  trustBadges: [
    { icon: '🏥', label: 'H. María Auxiliadora' },
    { icon: '🎓', label: 'Maestría USMP' },
    { icon: '🏆', label: 'Miembro SPOTT' },
    { icon: '⭐', label: 'Atención privada' },
  ],
};

export const PROBLEM = {
  badge: 'El problema de hoy',
  headline: '¿Tienes dolor y no sabes a quién llamar a las 10pm?',
  body: 'Buscas en Google, encuentras el Facebook del doctor — está desactualizado. Mandas un WhatsApp, nadie responde. Esperas al lunes. Para entonces, ya buscaste otro traumatólogo.',
  painPoints: [
    'Listas de espera de semanas en el seguro público',
    'Traumatólogos privados sin agenda en línea',
    'WhatsApp que no responde fuera de horario',
    'Plataformas como Doctoralia que no son del médico',
  ],
  transition: 'Eso está a punto de cambiar.',
};

export const DOCTOR = {
  badge: 'Conócelo',
  headline: 'El especialista que Lima Sur necesitaba.',
  subheadline: 'Formación hospitalaria de élite. Atención privada con tiempo y dedicación.',
  bio: 'El Dr. Ludwing Edwin Mora Tasayco es médico especialista en Ortopedia y Traumatología, con Maestría en la Universidad de San Martín de Porres. Como Jefe del Servicio de Ortopedia y Traumatología del Hospital María Auxiliadora, ha atendido miles de casos complejos — fracturas, lesiones articulares, reemplazos de rodilla y cadera. En AVANZA TRAUMATOLOGÍA, trae esa misma experiencia hospitalaria a la atención privada: sin listas, sin apuros, con diagnóstico claro y plan de tratamiento desde el primer día.',
  quote: '"Mi objetivo es que cada paciente salga de la consulta con claridad: qué tiene, qué vamos a hacer y cuándo va a mejorar."',
  credentials: [
    { icon: '🏥', label: 'Jefe de Ortopedia y Traumatología', sub: 'Hospital María Auxiliadora' },
    { icon: '🎓', label: 'Maestría en Medicina', sub: 'Universidad San Martín de Porres' },
    { icon: '📚', label: 'Docente universitario activo', sub: 'USMP · URP · UCSUR' },
    { icon: '🏆', label: 'Miembro SPOTT', sub: 'Soc. Peruana de Ortopedia y Traumatología' },
    { icon: '📋', label: 'CMP 042861 · RNE 021064', sub: 'Colegiatura verificada' },
  ],
};

export const SERVICES = [
  {
    id: 'primera-vez',
    title: 'Consulta de Primera Vez',
    headline: 'Diagnóstico claro desde el día uno',
    description: 'Evaluación completa, plan de tratamiento personalizado y orientación paso a paso.',
    type: 'presencial',
    icon: '🩺',
    cta: 'Agendar consulta',
  },
  {
    id: 'control',
    title: 'Consulta de Control',
    headline: 'Tu recuperación, monitoreada',
    description: 'Seguimiento profesional para asegurarnos de que el tratamiento funciona.',
    type: 'presencial',
    icon: '📊',
    cta: 'Agendar control',
  },
  {
    id: 'examenes',
    title: 'Lectura de Exámenes',
    headline: 'Tus imágenes, interpretadas por un experto',
    description: 'Radiografías, resonancias y ecografías leídas por quien sabe qué buscar.',
    type: 'presencial',
    icon: '🔬',
    cta: 'Agendar lectura',
  },
  {
    id: 'artroscopia',
    title: 'Artroscopía',
    headline: 'Cirugía mínimamente invasiva',
    description: 'Diagnóstico y tratamiento de lesiones de rodilla, tobillo y hombro sin grandes incisiones.',
    type: 'procedimiento',
    icon: '⚕️',
    cta: 'Consultar disponibilidad',
  },
  {
    id: 'artroplastia',
    title: 'Artroplastía',
    headline: 'Recupera la movilidad que perdiste',
    description: 'Reemplazo articular de cadera o rodilla para eliminar el dolor crónico definitivamente.',
    type: 'procedimiento',
    icon: '🦴',
    cta: 'Consultar disponibilidad',
  },
  {
    id: 'osteosintesis',
    title: 'Osteosíntesis',
    headline: 'Fracturas tratadas con precisión quirúrgica',
    description: 'Fijación quirúrgica para que el hueso consolide correctamente y la recuperación sea efectiva.',
    type: 'procedimiento',
    icon: '🔩',
    cta: 'Consultar disponibilidad',
  },
  {
    id: 'infiltraciones',
    title: 'Infiltraciones',
    headline: 'Alivio del dolor sin cirugía',
    description: 'Corticoides, ácido hialurónico o PRP para tratar inflamación y artrosis directamente.',
    type: 'consultorio',
    icon: '💉',
    cta: 'Agendar procedimiento',
  },
  {
    id: 'domicilio',
    title: 'Visita Domiciliaria',
    headline: 'Atención especializada en tu hogar',
    description: 'Para pacientes con movilidad reducida que no pueden desplazarse al consultorio.',
    type: 'domicilio',
    icon: '🏠',
    cta: 'Solicitar visita',
  },
  {
    id: 'online',
    title: 'Consulta Online',
    headline: 'Segunda opinión desde donde estés',
    description: 'Videollamada para revisión, seguimiento o consulta a distancia.',
    type: 'online',
    icon: '💻',
    cta: 'Agendar videollamada',
  },
];

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Elige tu tratamiento',
    description: 'Selecciona el tipo de consulta o procedimiento que necesitas en nuestro catálogo.',
    icon: '🩺',
  },
  {
    step: 2,
    title: 'Escoge fecha y hora',
    description: 'Ve los horarios disponibles en tiempo real y reserva el que más te convenga.',
    icon: '📅',
  },
  {
    step: 3,
    title: 'Confirma por WhatsApp',
    description: 'Recibes confirmación automática al instante. 24 horas antes, te enviamos un recordatorio.',
    icon: '✅',
  },
];

export const STATS = [
  { value: 77, suffix: '%', label: 'Buscan al médico en Google antes de reservar', icon: '🔍' },
  { value: 60, suffix: '%', label: 'Citas generadas fuera del horario de oficina', icon: '🌙' },
  { value: 3,  suffix: ' min', label: 'Para reservar una cita en la plataforma', icon: '⚡' },
  { value: 24, suffix: '/7', label: 'La agenda nunca duerme', icon: '🔄' },
];

export const TESTIMONIALS = [
  {
    quote: 'Llevaba 3 meses con dolor de rodilla esperando en EsSalud. Vi la web del Dr. Mora, agendé en 5 minutos y en 2 semanas ya estaba operado. No lo puedo creer.',
    author: 'Carlos R.',
    age: 44,
    zone: 'San Juan de Miraflores',
    rating: 5,
  },
  {
    quote: 'Mi mamá tiene artrosis severa y no podía caminar bien. Gracias al Dr. Mora y las infiltraciones de ácido hialurónico, hoy va sola al mercado.',
    author: 'Patricia M.',
    age: 52,
    zone: 'Villa María del Triunfo',
    rating: 5,
  },
  {
    quote: 'Lo que más me gustó fue recibir el recordatorio por WhatsApp. Nunca se me olvidó la cita y el doctor siempre llegaba puntual.',
    author: 'Jorge L.',
    age: 38,
    zone: 'Chorrillos',
    rating: 5,
  },
];

export const COMPARISON = [
  { option: 'Doctoralia Pro', cost: '$100+/mes', dataOwner: 'De ellos', availability: 'Sí', customization: 'Mínima', isHighlighted: false },
  { option: 'Solo WhatsApp Business', cost: 'Gratis', dataOwner: 'Sí', availability: 'Solo en horario', customization: 'Ninguna', isHighlighted: false },
  { option: 'Solo Facebook', cost: 'Gratis', dataOwner: 'Sí', availability: 'Manual', customization: 'Mínima', isHighlighted: false },
  { option: 'Plataforma AVANZA', cost: 'Pago único', dataOwner: 'Suyos 100%', availability: '24/7 automática', customization: 'Total', isHighlighted: true },
];

export const CTA_FINAL = {
  headline: 'El dolor de esperar cuesta más que actuar hoy.',
  subheadline: 'El Dr. Mora tiene cupos disponibles esta semana. Elige tu horario ahora y recibe confirmación en segundos.',
  ctaPrimary: 'Reservar mi cita',
  ctaSecondary: 'Hablar con la secretaria',
  microcopy: 'Sin filas · Sin burocracia · Confirmación inmediata por WhatsApp',
};

export const NAV_LINKS = [
  { label: 'Tratamientos', href: '#servicios' },
  { label: 'Dr. Mora', href: '#doctor' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Contacto', href: '#contacto' },
];

export const SERVICE_TYPE_LABELS = {
  presencial: { label: 'Presencial', color: '#0057FF' },
  procedimiento: { label: 'Procedimiento', color: '#F59E0B' },
  consultorio: { label: 'En consultorio', color: '#8B5CF6' },
  domicilio: { label: 'A domicilio', color: '#00C2A8' },
  online: { label: 'Online', color: '#38BDF8' },
};
