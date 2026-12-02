# Portafolio · "Automatización y flujo"

React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion.

```bash
npm install
npm run dev      # desarrollo
npm run build    # compila a /dist
```

## Dónde editar
- **Todo el contenido (ES/EN):** `src/data/content.ts`. Lo que empieza con `TODO` se ve como marcador ámbar.
- **Enlaces y nombre:** `NAME` y `LINKS` al inicio de `content.ts`.
- **Paleta (Océano):** variables CSS en `src/index.css`. Los colores con significado son `--c-blue` (origen), `--c-amber` (validación), `--c-violet` (almacenamiento) y `--c-mint` (cálculo / flujo).

## Pendiente (TODO)
Nombre, foto, correo, LinkedIn, GitHub, repo de Flexibook, textos de experiencia/proyectos, habilidades, certificaciones CertiProf, carrera y fechas en Duoc UC, imagen Open Graph (`index.html`).

## Despliegue
- **Vercel:** importa el repo (framework Vite, sin configuración extra).
- **GitHub Pages:** `Settings → Pages → Source: GitHub Actions`; el workflow está en `.github/workflows/deploy.yml`. Si usas dominio propio, agrega `public/CNAME` con tu dominio y un `canonical` en `index.html`.

## Calidad medida
Medido el 2 de diciembre de 2026 sobre el sitio publicado (Lighthouse con Chrome sin interfaz, una pasada por cada caso):

| | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
|---|---|---|---|---|
| Móvil | 97 | 100 | 100 | 100 |
| Escritorio | 100 | 100 | 100 | 100 |

- En móvil el rendimiento osciló entre 94 y 97 en dos corridas sin cambiar el código; el tiempo de bloqueo (TBT) fue de unos 220 ms en la primera. Es lo único bajo 100 y queda como mejora pendiente (menos JavaScript en la carga inicial).
- **axe-core** (reglas WCAG 2.0, 2.1 y 2.2 nivel A y AA): 0 violaciones en español y en inglés, en modo profesional y en móvil (390 px). Lighthouse y axe solo detectan una parte de los problemas; no reemplazan una prueba con lector de pantalla ni con teclado.

## Atajos
`P` alterna el modo profesional (sin animaciones, estilo CV). `Esc` salta la intro.
