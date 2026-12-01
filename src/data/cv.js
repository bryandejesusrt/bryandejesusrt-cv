// Contenido del CV. Para actualizar información, editar este archivo;
// App.jsx solo se encarga de la presentación.

export const cv = {
  name: { first: "Bryan De Jesús Rosa", last: "Tavarez" },
  headline:
    "Desarrollador de Software Full-Stack · Infraestructura y Automatización",

  summary:
    "Desarrollador de software full-stack con experiencia práctica en aplicaciones web, APIs, automatización de procesos, integración de servicios y administración de servidores e infraestructura. Combina el desarrollo de productos con responsabilidades de TI: desde el levantamiento de necesidades y el diseño de la solución hasta la implementación, el despliegue y el mantenimiento. Enfocado en sistemas empresariales y productos SaaS que resuelvan problemas operativos reales, reduzcan tareas manuales y escalen de forma progresiva, incorporando inteligencia artificial donde aporta valor.",

  experienceAreas: [
    {
      title: "Desarrollo de software",
      items: [
        "Análisis de requerimientos y traducción de necesidades de negocio en funcionalidades técnicas.",
        "Aplicaciones web full-stack, APIs REST y servicios backend.",
        "Modelado de datos, validaciones y migraciones.",
        "Autenticación, autorización, roles y permisos.",
        "Paneles administrativos, módulos operativos y herramientas internas.",
        "Integración con servicios externos y sistemas empresariales.",
      ],
    },
    {
      title: "Infraestructura y operaciones de TI",
      items: [
        "Administración de servidores Linux y entornos Windows.",
        "Virtualización y máquinas virtuales con Proxmox VE.",
        "Despliegue y operación de servicios con Docker y Dokploy.",
        "Redes, DNS, VPN, puntos de acceso y servicios internos.",
        "Soporte técnico a usuarios y documentación de incidencias y procedimientos.",
      ],
    },
    {
      title: "Automatización e inteligencia artificial",
      items: [
        "Flujos de automatización con n8n, APIs y webhooks.",
        "Asistentes de IA orientados a procesos empresariales.",
        "Modelos locales con Ollama y transcripción de voz con Whisper.",
        "Modelos de lenguaje para consulta documental, clasificación y extracción de información.",
      ],
    },
  ],

  // status refleja el estado real de cada proyecto; no describir como
  // implementado algo que todavía es una propuesta.
  projects: [
    {
      name: "Plataforma SaaS multiempresa",
      status: "En desarrollo",
      description:
        "Base técnica reutilizable para construir productos SaaS sin empezar desde cero. Contempla organizaciones y membresías, roles y permisos, sucursales, autenticación, auditoría y aislamiento de datos por tenant.",
      stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "Docker", "Dokploy"],
    },
    {
      name: "Aplicación interna de gestión de tareas",
      status: "En desarrollo",
      description:
        "Herramienta para centralizar tareas y actividades internas, con frontend conectado a una API propia y desplegada en infraestructura administrada con Dokploy.",
      stack: ["API REST", "Dokploy"],
    },
    {
      name: "Sistema de gestión odontológica",
      status: "Implementación por fases",
      description:
        "Plataforma para digitalizar las operaciones clínicas y administrativas de una clínica de odontología y cirugía oral y maxilofacial: pacientes y expedientes, agenda, historial clínico, odontograma y tratamientos, con comunicación por WhatsApp y dictado de notas clínicas.",
      stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "Docker", "Whisper"],
    },
    {
      name: "Asistente de conocimiento interno con IA",
      status: "Diseño y evaluación",
      description:
        "Asistente para el área de TI de una empresa industrial: consulta de usuarios y equipos asignados, historial de incidencias y documentación de procedimientos, con búsqueda contextual y respeto de permisos de acceso.",
      stack: ["Ollama", "LLM", "RAG"],
    },
    {
      name: "Digitalización de procesos industriales",
      status: "Propuesta",
      description:
        "Levantamiento y propuesta de digitalización para una empresa industrial: recepción de materia prima y báscula, garita y control de acceso, almacén y reportes operativos, integrados mediante APIs.",
      stack: ["APIs REST", "n8n"],
    },
  ],

  contact: {
    location: ["Distrito Nacional, Santo Domingo.", "República Dominicana. 🇩🇴"],
    mapsUrl:
      "https://www.google.com/maps/@18.7794617,-70.1752168,8.83z?entry=ttu",
    // Pendiente de confirmar: el texto visible y el enlace no coinciden.
    phone: { label: "809-555-5555", href: "tel:+18298895669" },
    email: "bryandejesusrt@gmail.com",
  },

  skills: [
    {
      group: "Backend",
      items: ["Node.js", "NestJS", "TypeScript", "Python", "Prisma", "APIs REST", "Webhooks"],
    },
    {
      group: "Frontend y móvil",
      items: ["React", "Next.js", "Tailwind CSS", "shadcn/ui", "Radix UI", "Flutter"],
    },
    {
      group: "Bases de datos",
      items: ["PostgreSQL", "MySQL", "Redis", "MongoDB", "SQL Server", "Oracle"],
    },
    {
      group: "Infraestructura",
      items: ["Docker", "Dokploy", "Proxmox VE", "Linux", "Traefik", "Cloudflare", "Tailscale"],
    },
    {
      group: "Automatización e IA",
      items: ["n8n", "Ollama", "Whisper", "LLM"],
    },
    {
      group: "Otras",
      items: ["PHP (Laravel)", "C# .NET Framework", "Git"],
    },
  ],

  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "Intermedio A2" },
  ],

  // Solo se muestran los enlaces con url.
  links: [
    { label: "GitHub", url: "https://github.com/bryandejesusrt" },
    { label: "LinkedIn", url: "" },
  ],

  hobbies:
    "Leer, autoeducación, ciclismo, escuchar música, turismo interno y basketball.",
};
