# <D || M/> — Desarrollo Web

Sitio de presentación de **<D || M/>**, un estudio de desarrollo web para profesionales independientes, comercios, emprendedores y pequeñas empresas.

La propuesta incluye páginas web institucionales y profesionales, landing pages, catálogos digitales, portafolios y desarrollos web a medida. Las herramientas de administración —como caja, stock o reservas— se cotizan y desarrollan según las necesidades de cada cliente; no son una plataforma SaaS propia.

## Funcionalidades del sitio

- Landing responsive con navegación por secciones.
- Presentación de servicios, rubros, proceso de trabajo y paquetes.
- Proyectos visuales identificados como demostraciones.
- Formulario con validación en el navegador y acceso a WhatsApp.
- Escena orbital 3D con alternativa visual para WebGL no disponible o movimiento reducido.
- Metadatos SEO y exportación estática.

## Tecnologías

- Next.js 16 y React 19
- TypeScript
- Tailwind CSS 4 y CSS propio
- Three.js y React Three Fiber
- GSAP para animaciones vinculadas al scroll
- pnpm

## Requisitos

- Node.js compatible con Next.js 16.
- pnpm 10.18.0 (versión indicada en `package.json`).

## Desarrollo local

Instalar las dependencias:

```bash
pnpm install --frozen-lockfile
```

Iniciar Next.js en el puerto 3000:

```bash
pnpm exec next dev --hostname 0.0.0.0 --port 3000
```

Abrir [http://localhost:3000](http://localhost:3000).

## Comprobaciones y build

```bash
pnpm check
pnpm test
pnpm build:next
```

La exportación estática se genera en `out/`. Vercel ejecuta `pnpm build:next` y publica ese directorio como sitio estático, sin el adaptador de servidor de Next.js.

## Configuración opcional

- `NEXT_PUBLIC_SITE_URL`: URL pública del sitio para canonical, Open Graph y sitemap. En Vercel, si no se define, se usa el dominio de producción del proyecto; localmente, se usa `https://desarrollomartintech.vercel.app`. Reemplazala si usás un dominio propio.
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: número de WhatsApp con código de país, solo dígitos.

El formulario no almacena consultas en un servidor. Valida los datos en el navegador y prepara el contacto por WhatsApp.

## Estructura principal

```text
src/
├── app/          # App Router, layout, SEO y estilos globales
├── components/   # Componentes de interfaz, navegación y escena 3D
├── data/         # Contenido de servicios, proyectos y secciones
├── sections/     # Secciones de la landing
├── hooks/        # Hooks de interacción y preferencias del dispositivo
└── lib/          # Esquemas y utilidades
```

## Alcance y honestidad

Las piezas de portfolio son ejemplos demostrativos, no trabajos atribuidos a clientes reales. Los desarrollos de caja, stock, reservas u otras herramientas se acuerdan como proyectos personalizados y no se presentan como productos ya disponibles.
