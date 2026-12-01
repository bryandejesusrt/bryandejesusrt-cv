// Contenido del CV. Para actualizar información, editar este archivo;
// App.jsx solo se encarga de la presentación.
//
// Fuentes: CV en PDF anterior, portfolio-v1 (src/data.js), los repositorios
// de cada proyecto y lo que Bryan contó directamente. Lo marcado con CONFIRMAR es una inferencia.

export const cv = {
  name: { first: "Bryan De Jesús Rosa", last: "Tavarez" },
  headline:
    "Desarrollador Full Stack · Automatización con IA, sistemas empresariales e infraestructura",

  summary:
    "Desarrollador Full Stack desde 2019. Construyo sistemas de gestión, plataformas de pago, chatbots y agentes de IA, integraciones con hardware y automatizaciones que mueven negocios reales, desde el levantamiento de necesidades y la arquitectura hasta el despliegue y la operación. Trabajo con Next.js, NestJS, Prisma y PostgreSQL sobre arquitecturas limpias y multi-tenant, automatizo con n8n y Vapi, y administro la infraestructura donde corren: servidores Linux y Windows Server, Proxmox, Docker y redes con Fortinet y MikroTik. Enfoque estratégico y basado en datos para generar impacto medible.",

  highlights: [
    {
      value: "1.er lugar",
      label: "Hackathon ITLA 2023",
      detail: "Premio de RD$250,000 con un equipo de 5.",
    },
    {
      value: "+RD$1M",
      label: "en ventas automatizadas",
      detail: "Chatbots de venta conectados a CRM, ERP y web en CYP Group.",
    },
    {
      value: "~3K commits",
      label: "en DocDoc",
      detail: "Plataforma completa para clínicas dentales.",
    },
  ],

  experience: [
    {
      period: "2025 – Hoy", // ~1 año y 8 meses a dic. 2026. CONFIRMAR cargo exacto
      company: "Prodal S.A.",
      role: "Analista de Sistemas · Desarrollo de Software",
      place: "Santo Domingo",
      text: "Análisis de sistemas y estructura de TI de la empresa: gestión de recursos y del equipo, infraestructura de red y seguridad con Fortinet y MikroTik, Wi-Fi empresarial, fibra óptica, telefonía Unify (equipos y gateway), Windows Server y administración de servidores, impresoras, verificación de equipos e instalación de control de acceso. Desarrollo de software y automatización de procesos: SIGMA (asistencia con relojes ZKTeco en tres localidades, aprobación en dos niveles y exportación a nómina) y Angelito, app en producción para el equipo administrativo. Documentación y mejora de procesos.",
      tags: [
        "Fortinet",
        "MikroTik",
        "Windows Server",
        "Unify",
        "Proxmox",
        "Next.js",
        "NestJS",
        "PostgreSQL",
        "n8n",
      ],
    },
    {
      period: "Ene – Dic 2026",
      company: "Flash Integration", // CONFIRMAR nombre exacto de la empresa
      role: "Desarrollador · Automatización e IA",
      place: "Clientes en EE. UU.",
      text: "Implementación de automatizaciones para empresas de Estados Unidos: agentes de voz con Vapi, flujos con n8n, agentes con OpenClaw, visión por computadora en Python y aplicaciones en React.",
      tags: ["Vapi", "n8n", "OpenClaw", "Python", "Computer Vision", "React"],
    },
    {
      period: "Ene – Oct 2026",
      company: "CoopHispánica",
      role: "Desarrollador de Software",
      place: "",
      text: "Chatbots inteligentes desde cero: asistente de WhatsApp con bot interno y un modelo de IA alimentado con la información de la cooperativa, con roles y permisos. Registro y verificación de la empresa ante Meta para WhatsApp Business. API interna de verificación en dos pasos con código de 6 dígitos. Plataforma de pagos completa entre socios y comercios asociados mediante QR, con terminal de pago. App móvil en Flutter, APIs internas y flujos con Vapi.",
      tags: [
        "NestJS",
        "Node.js",
        "Prisma",
        "MySQL",
        "Redis",
        "WhatsApp Business API",
        "Botpress",
        "Vapi",
        "Flutter",
      ],
    },
    {
      period: "2023 – 2025",
      company: "CYP Group",
      role: "Encargado del Depto. de TI / Senior Full Stack Developer",
      place: "Remoto",
      text: "Lideré la digitalización de la empresa con herramientas automatizadas. Desarrollé chatbots de venta totalmente automáticos que conectan CRM, ERP y sitios web diseñados por mí, y un chat para ventas masivas. Resultado: más de RD$1 millón en ventas en pocos meses.",
      tags: ["Automatización", "Chatbots", "CRM / ERP", "E-commerce", "VoIP"],
    },
    {
      period: "2024",
      company: "Ministerio de la Presidencia",
      role: "Desarrollador Backend (pasantía)",
      place: "Santo Domingo",
      text: "Desarrollo y optimización de sistemas internos con Laravel, Docker y Git, mejorando eficiencia y escalabilidad. Implementación de soluciones para procesos administrativos.",
      tags: ["Laravel", "PHP", "Docker", "Git"],
    },
    {
      period: "2023",
      company: "Hackathon ITLA · Santo Domingo Motors",
      role: "Desarrollador Full Stack",
      place: "Santo Domingo",
      text: "Con un equipo de 5 personas desarrollamos un sistema de gestión de ventas de automóviles con Vue y C#. Primer lugar y premio de RD$250,000.",
      tags: ["Vue", "C#", "Trabajo en equipo"],
    },
    {
      period: "2022 – 2023",
      company: "Oriontek",
      role: "Desarrollador Frontend",
      place: "Santo Domingo",
      text: "Diseño web y edición de temas para la plataforma de una empresa de EE. UU. que vende herramientas eléctricas industriales. Estandaricé la interfaz desde prototipos en Figma, adapté PHP y jQuery y optimicé los complementos de WordPress sin frenar los lanzamientos semanales.",
      tags: ["PHP", "jQuery", "WordPress", "Figma"],
    },
    {
      period: "2019 – 2021",
      company: "Cyclopesoft",
      role: "Desarrollador Full Stack",
      place: "Santo Domingo",
      text: "Diseñé y desarrollé la mayor parte de un sistema de ventas en C# con arquitectura en capas, usando Windows Forms, Entity Framework, Blazor y LINQ para consultas eficientes.",
      tags: ["C#", ".NET", "Entity Framework", "Blazor", "LINQ"],
    },
  ],

  // status refleja el estado real de cada proyecto.
  projects: [
    {
      name: "DocDoc",
      kind: "Gestión de clínicas dentales",
      status: "Terminado",
      text: "Agenda, pacientes, odontograma, periodontograma, plan de tratamiento, cobros con NCF, finanzas, inventario e historia clínica para clínicas con varias sucursales. Sala de espera en tiempo real, WhatsApp, passkeys y doble factor. Backend con Clean Architecture y DDD, web en Next.js y app de escritorio para Windows.",
      stack: [
        "NestJS",
        "Next.js",
        "Tauri",
        "Prisma",
        "PostgreSQL",
        "Turborepo",
        "Cypress",
        "WebAuthn",
      ],
      image: "/img/docdoc.webp",
    },
    {
      name: "Money",
      kind: "Finanzas personales inteligentes para RD",
      status: "En desarrollo",
      text: "Registra gastos con el mínimo esfuerzo desde correos del banco, notificaciones, fotos de facturas con NCF, estados de cuenta y dictado. Un motor de conciliación decide si cada evidencia es un gasto nuevo o la prueba de uno existente, y evita el doble registro. Organiza todo por quincena, calcula cuánto puedes gastar hoy, detecta gastos fuera de lo normal y recurrentes, y maneja metas, patrimonio, deudas y sanes.",
      stack: [
        "Next.js 15",
        "NestJS 11",
        "Prisma",
        "PostgreSQL",
        "Redis",
        "zod",
        "pnpm monorepo",
      ],
      image: "/img/money.webp",
    },
    {
      name: "KA$H POS",
      kind: "Punto de venta y tienda en línea",
      status: "Prototipo",
      text: "Caja, productos, clientes, pagos, gastos e historial, más una tienda en línea que recibe pedidos por WhatsApp. Interfaz animada, modo oscuro y acceso con PIN.",
      stack: [
        "React 19",
        "TypeScript",
        "Vite",
        "Motion",
        "Zustand",
        "Radix UI",
      ],
      image: "/img/kash.webp",
    },
    {
      name: "Angelito Prodal",
      kind: "App interna",
      status: "En producción",
      text: "Sorteo automático, listas de deseos, pistas anónimas, muro de fotos, playlist y avisos por WhatsApp. Cada persona entra con un enlace privado desde el celular, sin usuario ni contraseña.",
      stack: [
        "Node.js",
        "JavaScript",
        "Upstash Redis",
        "Vercel Blob",
        "Vercel",
      ],
      image: "/img/angelito.webp",
      url: "https://angelito-prodal.vercel.app",
    },
    {
      name: "TapTap",
      kind: "SaaS de acceso biométrico para gimnasios",
      status: "En desarrollo",
      text: "Socios, membresías, enrolamiento de huellas y kiosko de entrada. Un servicio local habla con el lector ZKTeco o Hikvision de cada gimnasio y la suscripción se cobra con PayPal. Incluye panel de Super Admin para operar la plataforma.",
      stack: [
        "NestJS 11",
        "Prisma 7",
        "PostgreSQL",
        "Next.js 16",
        "Tailwind 4",
        "Node bridge",
        "PayPal",
      ],
    },
    {
      name: "SIGMA Ponche",
      kind: "Asistencia y horas trabajadas · Prodal S.A.",
      status: "En desarrollo",
      text: "Recolecta marcajes de los relojes ZKTeco de tres localidades, calcula horas por reglas, gestiona la aprobación en dos niveles (encargado y RR. HH.) y genera la exportación a nómina.",
      stack: [
        "Next.js 15",
        "NestJS",
        "Prisma",
        "PostgreSQL 16",
        "BullMQ",
        "Redis",
        "zod",
      ],
    },
    {
      name: "Asistente conversacional CoopHispánica",
      kind: "Banca por chat para socios",
      status: "",
      text: "Asistente omnicanal (WhatsApp, app y web) con un modelo de IA entrenado con la información de la cooperativa y respeto de roles y permisos. Login con código de 6 dígitos contra el core bancario, consulta de cuentas, movimientos y préstamos, registro de nuevos socios y respuestas bilingües con botones de acción.",
      stack: [
        "NestJS",
        "Express",
        "Prisma",
        "MySQL",
        "Redis",
        "Botpress",
        "ManyChat",
        "Swagger",
      ],
    },
    {
      name: "Pagos con QR CoopHispánica",
      kind: "Plataforma de pagos entre socios y comercios",
      status: "",
      text: "Plataforma completa que procesa las transacciones entre los socios y los comercios asociados escaneando códigos QR, con terminal de pago para los comercios y app móvil en Flutter.",
      stack: ["Flutter", "APIs REST", "QR", "Terminal de pago"],
    },
    {
      name: "Core SaaS (Proyecto X)",
      kind: "Base multi-tenant reutilizable",
      status: "En construcción",
      text: "Identidad, organizaciones, roles y permisos, auditoría, archivos y configuración para lanzar productos SaaS sin empezar de cero. Monolito modular con arquitectura hexagonal y aislamiento por tenant con RLS en PostgreSQL.",
      stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "RLS", "Turborepo"],
    },
    {
      name: "Chat App",
      kind: "Chat en tiempo real",
      status: "",
      text: "Mensajería en tiempo real con autenticación JWT, desplegada como un solo servicio con Docker.",
      stack: [
        "React",
        "Tailwind CSS",
        "Express",
        "Socket.IO",
        "MongoDB",
        "Docker",
      ],
      url: "https://github.com/bryandejesusrt/chat-app",
    },
  ],

  moreWork: [
    {
      title: "Sitios web, landings y e-commerce",
      text: "Clínica dental Dr. Danilo Brito, tienda de electrodomésticos CYP, hotel boutique White Rock B&B y catálogo de Electromueble Comercial.",
      images: [
        {
          src: "/img/web-danilo.webp",
          alt: "Sitio de la clínica dental Dr. Danilo Brito",
        },
        { src: "/img/web-cyp.webp", alt: "Tienda en línea de CYP Group" },
        {
          src: "/img/web-whiterock.webp",
          alt: "Sitio del hotel White Rock B&B",
        },
        {
          src: "/img/web-electromueble.webp",
          alt: "Catálogo de Electromueble Comercial",
        },
      ],
    },
    {
      title: "GymStronaut y Arrozal",
      text: "Gestión de gimnasio (clientes, membresías, asistencia, pagos, inventario, caja y reportes) y una app de costos y cosechas de un arrozal migrada de Excel, con gráficas y API REST documentada.",
    },
    {
      title: "BI y análisis de datos",
      text: "Tableros de costos, producción, ventas y eficiencia energética en Power BI, Tableau y Excel.",
      images: [
        {
          src: "/img/bi-outdoorgear.webp",
          alt: "Tablero de OutdoorGear en Power BI",
        },
      ],
    },
  ],

  // Capturas extraídas del CV en PDF anterior y de los repositorios.
  // Las apps sin captura disponible van en mobileAppsNoImage.
  mobileApps: [
    {
      name: "Agente de Tránsito RD",
      detail: "DIGESETT · Flutter",
      url: "https://github.com/bryandejesusrt/transitord",
      images: [
        {
          src: "/img/apps/digesett-login.webp",
          alt: "Inicio de sesión de la app de DIGESETT",
        },
        {
          src: "/img/apps/transitord-inicio.webp",
          alt: "Inicio de Transitord con clima, horóscopo y noticias",
        },
      ],
    },
    {
      name: "CleanNow",
      detail: "Servicios de limpieza",
      url: "",
      images: [
        {
          src: "/img/apps/cleannow-inicio.webp",
          alt: "Inicio de CleanNow para solicitar una limpieza",
        },
        {
          src: "/img/apps/cleannow-solicitudes.webp",
          alt: "Solicitudes activas de CleanNow con acceso al chat",
        },
      ],
    },
    {
      name: "Juega Ya!",
      detail: "Jugadas de lotería",
      url: "",
      images: [
        {
          src: "/img/apps/juega-ya.webp",
          alt: "Inicio de Juega Ya! con balance y promociones",
        },
      ],
    },
    {
      name: "Minerd Codex",
      detail: "Visitas a centros educativos",
      url: "",
      images: [
        {
          src: "/img/apps/minerd-login.webp",
          alt: "Inicio de sesión de Minerd Codex con cédula",
        },
        { src: "/img/apps/minerd-menu.webp", alt: "Menú de Minerd Codex" },
      ],
    },
    {
      name: "App de herramientas",
      detail: "Flutter",
      url: "https://github.com/bryandejesusrt/tools_app_flutter",
      images: [
        {
          src: "/img/apps/herramientas-universidades.webp",
          alt: "Búsqueda de universidades por país",
        },
        {
          src: "/img/apps/herramientas-noticias.webp",
          alt: "Noticias del periódico Hoy",
        },
      ],
    },
    {
      name: "Clon UI de Facebook",
      detail: "Flutter · Firebase",
      url: "https://github.com/bryandejesusrt/facebook_clone_ui",
      images: [
        { src: "/img/apps/facebook.webp", alt: "Inicio del clon de Facebook" },
      ],
    },
    {
      name: "Lista de tareas",
      detail: "Flutter",
      url: "https://github.com/bryandejesusrt/ToDo_list_flutter",
      images: [
        { src: "/img/apps/tareas.webp", alt: "Lista de tareas en iPhone" },
      ],
    },
  ],

  mobileAppsNoImage: [
    {
      label: "Reportes 911 (Ionic + React)",
      url: "https://github.com/bryandejesusrt/emergency911",
    },
    {
      label: "Diario de Guerra (Flutter)",
      url: "https://github.com/bryandejesusrt/war_20212239",
    },
    {
      label: "Simulador de préstamos CoopHispánica (Flutter)",
      url: "https://github.com/bryandejesusrt/loancoophispana",
    },
  ],

  contact: {
    location: [
      "Gazcue, Distrito Nacional.",
      "Santo Domingo, República Dominicana. 🇩🇴",
    ],
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Gazcue%2C+Santo+Domingo",
    phone: { label: "829-889-5669", href: "tel:+18298895669" },
    email: "bryandejesusrt@gmail.com",
  },

  education: [
    {
      period: "2023 – 2024",
      school: "Samsung Innovation Campus",
      title: "Desarrollo de Software e Inteligencia Artificial",
    },
    {
      period: "2021 – 2024",
      school: "ITLA",
      title: "Desarrollo de Software (egresado)",
    },
    {
      period: "2018 – 2021",
      school: "Politécnico Padre Fantino",
      title: "Técnico en Desarrollo y Administración de Aplicaciones",
    },
  ],

  skills: [
    {
      group: "Lenguajes",
      items: ["TypeScript", "JavaScript", "C#", "Python", "PHP", "Dart", "SQL"],
    },
    {
      group: "Frontend y móvil",
      items: [
        "React",
        "Next.js",
        "Vue",
        "Tailwind CSS",
        "shadcn/ui",
        "Motion",
        "Flutter",
        "Blazor",
        "Tauri",
      ],
    },
    {
      group: "Backend",
      items: [
        "Node.js",
        "NestJS",
        "Express",
        "Laravel",
        ".NET / EF / LINQ",
        "APIs REST",
        "BullMQ",
        "WebAuthn",
      ],
    },
    {
      group: "Datos",
      items: [
        "PostgreSQL",
        "SQL Server (T-SQL)",
        "Oracle (PL/SQL)",
        "MySQL",
        "MongoDB",
        "Redis",
        "Prisma",
      ],
    },
    {
      group: "Infraestructura",
      items: [
        "Docker",
        "Dokploy",
        "Proxmox VE",
        "Linux",
        "Windows Server",
        "Traefik",
        "Cloudflare",
        "Tailscale",
        "Vercel",
        "AWS",
      ],
    },
    {
      group: "Automatización e IA",
      items: [
        "n8n",
        "Vapi",
        "OpenClaw",
        "Botpress",
        "ManyChat",
        "WhatsApp Business API",
        "Computer Vision (Python)",
        "Ollama",
        "Whisper",
        "LLM",
      ],
    },
    {
      group: "Redes y seguridad",
      items: [
        "Fortinet",
        "MikroTik",
        "Wi-Fi empresarial",
        "Fibra óptica",
        "Telefonía Unify",
        "Control de acceso",
      ],
    },
    {
      group: "Arquitectura",
      items: [
        "Clean Architecture",
        "DDD",
        "Hexagonal",
        "Multi-tenant",
        "SOLID",
        "Patrones de diseño",
      ],
    },
    {
      group: "Integraciones",
      items: [
        "Biométricos ZKTeco / Hikvision",
        "PayPal",
        "WhatsApp",
        "CRM / ERP",
        "VoIP (AWS, Odoo)",
      ],
    },
    {
      group: "Calidad y herramientas",
      items: ["Git / GitHub", "Turborepo", "pnpm", "Cypress", "Jest", "Jira"],
    },
    {
      group: "BI y soporte TI",
      items: [
        "Power BI",
        "Tableau",
        "Excel avanzado",
        "Help desk (Jira SM, Zendesk, InvGate)",
        "Hardware",
      ],
    },
  ],

  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "A2 / B1" },
  ],

  // Solo se muestran los enlaces con url.
  links: [
    { label: "GitHub", url: "https://github.com/bryandejesusrt" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/bryandejesusrt" },
    { label: "Portafolio", url: "https://bryandejesusrt.vercel.app" },
  ],

  hobbies:
    "Leer, autoeducación, ciclismo, escuchar música, turismo interno y basketball.",
};
