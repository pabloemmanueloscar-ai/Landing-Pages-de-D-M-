# Arquitectura de <D || M/>

## Aplicación principal

La página pública se implementa con Next.js App Router, React, TypeScript y Tailwind CSS 4. La salida se genera como exportación estática (`output: "export"`) porque el primer lanzamiento no necesita API, login ni persistencia. La app Next de `src/app` será la fuente activa del sitio. El starter Vite/Express original se conserva intacto por la regla de no borrar trabajo existente, pero no participa en el comando principal de Preview ni en el build Next.

Se conserva el `pnpm` fijado por el starter (`10.18.0`) y el lockfile. React/React DOM existentes se mantienen en `19.3.1`. La app usa Next `16.5.3`, Tailwind `4.3.5`, PostCSS `8.5.35`, Three.js `0.188.0`, React Three Fiber `9.8.2` y tipos `@types/three` `0.188.0`. No se instala Drei: la esfera utiliza primitivas propias. Se evita añadir GSAP, Lenis y dependencias de imagen.

## Estructura

```text
src/
├── app/                       # App Router, layout, página y SEO
├── components/
│   ├── layout/                # Header, navegación y footer
│   ├── ui/                    # Componentes reutilizables
│   └── 3d/                    # Cargador cliente, escena y fallback
├── sections/                  # Secciones de la landing
├── data/                      # Contenido editable separado de la vista
├── features/editor/model/     # Tipos versionados del documento visual futuro
├── lib/                       # Esquemas y utilidades
└── types/                     # Tipos compartidos
public/
├── brand/                     # Marca y favicon
└── manus-routes.json          # Rutas públicas para Preview
```

Las secciones son composición específica de la landing; `components/ui` contiene solo piezas que se reutilizan. No se añaden carpetas vacías de `hooks`, `utils` o `layouts`.

## Renderizado y límites cliente/servidor

`src/app/layout.tsx`, la página principal, contenido, servicios, portfolio, proceso, FAQ y footer son Server Components por defecto. El header conserva enlaces HTML para la navegación y delega el menú móvil en un componente cliente acotado. El formulario es el único bloque interactivo de contacto y comunica explícitamente que no hay transporte configurado.

La escena Three.js vive en un chunk cliente independiente, se solicita cuando el Hero está visible y no bloquea el contenido inicial. Un fallback SVG/CSS queda disponible si falta WebGL, el usuario prefiere movimiento reducido o el equipo usa ahorro de datos. La escena pausa fuera de pantalla y reduce DPR/partículas en móvil.

## Editor visual futuro

La entrega crea un modelo de documento tipado y versionado (`src/features/editor/model`) para representar páginas, dimensiones y nodos básicos. No crea canvas editable, drag-and-drop, capas, selección, undo/redo, guardado ni colaboración. Esas capacidades requieren una etapa de producto separada y decisiones de persistencia y estado.

## SEO y dominio

El HTML de `/` contiene el contenido inicial sin necesitar JavaScript. Se configuran título, descripción, Open Graph y Twitter. No se inventa un dominio: canonical, `og:url` y sitemap absoluto se activarán mediante `NEXT_PUBLIC_SITE_URL` cuando <D || M/> tenga dominio público real. Robots permite la landing y evita exponer rutas API futuras.

## Comandos principales

- `pnpm dev:next`: Next.js dev server en el puerto 3000.
- `pnpm build:next`: exportación estática a `out/`.
- `pnpm check`: comprobación TypeScript.
- `pnpm test`: suite del starter más pruebas de validación del contacto y del modelo versionado del editor.

El build administrado instala desde el lockfile y publica `out/` como contenido estático. El backend y la base de datos permanecen desactivados en este hito.


## Fuentes técnicas consultadas

- Next.js 16 y mínimos de Node/React: https://nextjs.org/docs/app/guides/upgrading/version-16
- Instalación y mínimos de TypeScript: https://nextjs.org/docs/app/getting-started/installation
- Soporte de TypeScript 7 mediante el CLI local: https://nextjs.org/docs/pages/api-reference/config/typescript
- Emparejamiento React 19 y React Three Fiber 9: https://r3f.docs.pmnd.rs/getting-started/installation
- Tailwind CSS 4 con Next.js y PostCSS: https://tailwindcss.com/docs/guides/nextjs
- Variables de tema Tailwind: https://tailwindcss.com/docs/theme
- Motion for React: https://motion.dev/docs/react
