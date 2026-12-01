<div align="center">

# Bryan De Jesús Rosa Tavarez — CV

**Desarrollador Full Stack** · Automatización con IA, sistemas empresariales e infraestructura

[![Ver en vivo](https://img.shields.io/badge/Ver_en_vivo-resume.bryandejesus.dev-000?logo=vercel&logoColor=white)](https://resume.bryandejesus.dev/)
![React](https://img.shields.io/badge/React_18-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)

</div>

<p align="center">
  <a href="https://resume.bryandejesus.dev/">
    <img alt="CV de Bryan De Jesús Rosa Tavarez" src="docs/screenshots/cv-hero.png" width="100%">
  </a>
</p>

---

## Qué es

CV web de una sola página con mi perfil, experiencia, proyectos y apps
móviles. Todo el contenido vive en un único archivo de datos, así que
actualizar el CV es editar texto, no maquetar.

- **Logros destacados** arriba: 1.er lugar Hackathon ITLA 2023, +RD$1M en
  ventas automatizadas y ~3K commits en DocDoc.
- **Experiencia** en línea de tiempo con etiquetas de tecnologías.
- **Proyectos destacados** con captura, estado (terminado, en desarrollo, en
  producción), descripción y stack.
- **Apps móviles** en Flutter, Firebase e Ionic con capturas de pantalla.
- Barra lateral con **contacto, educación, competencias, idiomas, links y
  hobbies**.
- **Tema claro / oscuro** que se recuerda entre visitas y respeta la
  preferencia del sistema, aplicado antes de pintar para evitar parpadeos.
- **Descarga en PDF** con la impresión del navegador: estilos `print:`
  dedicados para que las secciones no se corten entre páginas.

---

## Capturas

### Proyectos destacados

<img alt="Sección de proyectos destacados" src="docs/screenshots/cv-projects.png" width="100%">

### Apps móviles

<img alt="Sección de apps móviles" src="docs/screenshots/cv-mobile-apps.png" width="100%">

<details>
<summary><b>Ver el CV completo</b></summary>
<br>
<img alt="CV completo" src="docs/screenshots/cv-full.png" width="100%">
</details>

---

## Stack

| Capa | Tecnología |
| --- | --- |
| UI | React 18 + Vite 5 |
| Estilos | Tailwind CSS 3 (modo oscuro por clase, variantes `print:`), Flowbite React |
| Iconos | Font Awesome, IcoMoon |
| Calidad | ESLint (react, react-hooks, react-refresh) |
| Hosting | Vercel |

---

## Estructura

```
bryandejesusrt-cv/
├── index.html          # meta SEO y script que aplica el tema antes de pintar
├── public/img/         # capturas de proyectos y apps (WebP)
├── src/
│   ├── data/cv.js      # TODO el contenido del CV
│   ├── App.jsx         # maquetación de secciones, tema e impresión
│   ├── main.jsx
│   └── index.css       # Tailwind + estilos de impresión
├── tailwind.config.js
└── docs/screenshots/   # capturas de este README
```

---

## Desarrollo

Requisitos: Node.js 18+.

```bash
git clone https://github.com/bryandejesusrt/bryandejesusrt-cv.git
cd bryandejesusrt-cv
npm install
npm run dev        # http://localhost:5173
```

| Script | Qué hace |
| --- | --- |
| `npm run dev` | servidor de desarrollo con HMR |
| `npm run build` | build de producción en `dist/` |
| `npm run preview` | sirve el build localmente |
| `npm run lint` | ESLint sin warnings permitidos |

## Actualizar el contenido

Edita [`src/data/cv.js`](./src/data/cv.js):

| Clave | Sección |
| --- | --- |
| `name`, `highlights` | Encabezado y logros |
| `experience` | Experiencia (fechas, empresa, cargo, descripción, `tags`) |
| `projects` | Proyectos destacados (`stack`, estado, imagen, enlace) |
| `moreWork` | Sitios web, BI y otros trabajos |
| `mobileApps`, `mobileAppsNoImage` | Apps móviles con y sin capturas |
| `contact`, `education`, `skills` | Barra lateral |

Las imágenes nuevas van en `public/img/` en formato WebP.

## Despliegue

El sitio está publicado en Vercel (build `npm run build`, salida `dist/`):
<https://resume.bryandejesus.dev/> (también disponible en
<https://bryandejesusrt-cv.vercel.app/>)
