# Arquitectura — `<D || M />` (DevStudio)

## Resumen técnico

Sitio web de estudio de diseño y desarrollo web construido sobre la arquitectura aprobada:

- **Framework**: Next.js 16 (App Router, `output: "export"`, `images: { unoptimized: true }`, `typedRoutes: true`)
- **UI & Estado**: React 19 + TypeScript estricto
- **Estilos**: Tailwind CSS 4 + tokens CSS custom properties en `src/styles/tokens.css`
- **3D**: Three.js + React Three Fiber (primitivas propias y shader Fresnel GLSL sin Drei)
- **Animaciones**: GSAP + ScrollTrigger (coordinación de esfera 3D persistente, línea de tiempo de 5 etapas y apariciones progresivas)
- **Iconos**: Lucide React
- **Validación**: Zod

## Identidad visual

- Fondo principal: `#090B12`
- Violeta principal: `#815CFF`
- Azul eléctrico: `#36A8FF`
- Textos principales: blancos (`#FFFFFF` / `#F7F8FF`)
- Textos secundarios: grises suaves (`#9BA3B8`)
- Marca visible: `<D || M />` — `DISEÑO WEB.`

## Organización de carpetas

```text
src/
├── app/                     # Layout, metadata, JSON-LD, page, icon, robots, sitemap
├── components/
│   ├── 3d/                  # Esfera 3D persistente, keyframes GSAP y fallback SVG/CSS
│   ├── layout/              # Header fijo glassmorphic, menú móvil accesible y footer
│   └── ui/                  # BentoTiltCard, ScrollReveal, ProjectsGallery, ProcessTimeline, BrandMark, WhatsApp flotante
├── data/                    # Servicios, proyectos demo, paquetes, proceso (5 etapas), sectores y FAQs
├── features/editor/model/   # Modelo versionado preservado para editor visual futuro
├── hooks/                   # useMediaPreferences, useWebGLSupport, useTilt
├── lib/                     # Esquemas Zod y utilidades de WhatsApp / eventos de selección
├── sections/                # Secciones modulares de la landing
├── styles/                  # Tokens de diseño (tokens.css)
└── types/                   # Tipos TypeScript compartidos
public/
├── brand/                   # Imagen social y recursos de marca
└── projects/                # Fondos vectoriales ligeros para mockups conceptuales
docs/
└── architecture.md          # Documentación arquitectónica actualizada
```

## Esfera 3D persistente y fallback

`src/components/3d/persistent-sphere.tsx` monta un escenario fijo (`pointer-events: none`) que acompaña toda la navegación:

1. Carga diferida con `next/dynamic({ ssr: false })` para no bloquear HTML ni LCP.
2. `GSAP ScrollTrigger` interpola posición, escala, rotación, apertura de anillos, intensidad Fresnel y opacidad del wireframe según el avance por cada sección (`Hero → Estudio → Servicios → Proyectos → Sectores → Proceso → Diferenciales → FAQ → Paquetes → Contacto`).
3. En móviles se amortiguan los desplazamientos laterales y el DPR (`[1, 1.2]`) para mantener legibilidad y fluidez.
4. Si WebGL no está disponible, se pierde el contexto (`webglcontextlost`), está activo `saveData` o el usuario prefiere `prefers-reduced-motion`, se muestra automáticamente un fallback orbital SVG/CSS limpio.

## Exportación estática y variables de entorno opcionales

La aplicación funciona sin base de datos ni backend obligatorio y exporta estáticamente con `pnpm build:next` a `out/`.

- `NEXT_PUBLIC_SITE_URL`: activa `metadataBase`, `canonical`, `og:url` y URLs absolutas en `sitemap.xml` y `robots.txt`.
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: conecta los botones de WhatsApp directamente a `https://wa.me/<numero>?text=...`. Si no está definida, los botones abren WhatsApp Web con el mensaje prearmado para evitar inventar un número ficticio.
