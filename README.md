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
| Móvil | 97–99 | 100 | 100 | 100 |
| Escritorio | 100 | 100 | 100 | 100 |

- **Mejora de velocidad en móvil:** las secciones bajo el primer pantallazo se montan con `startTransition`, así React las renderiza en trozos sin bloquear el hilo principal, y el fondo animado no corre mientras la intro lo tapa. En local (5 corridas, mediana) el tiempo de bloqueo (TBT) bajó de ~120 ms a ~10 ms y el primer pintado (FCP) de 1,7 s a 0,75 s. En el sitio publicado, tres corridas dieron 97, 98 y 99 (TBT 100, 80 y 60 ms; antes 94–97 con TBT ~220 ms).
- En una de esas tres corridas Lighthouse marcó contraste insuficiente en el botón principal: lo midió mientras aparecía con un fundido. axe, medido con la página quieta, no lo marca.
- **axe-core** (reglas WCAG 2.0, 2.1 y 2.2 nivel A y AA): 0 violaciones en español y en inglés, en modo profesional y en móvil (390 px). Lighthouse y axe solo detectan una parte de los problemas; no reemplazan una prueba con lector de pantalla ni con teclado.

## Atajos
`P` alterna el modo profesional (sin animaciones, estilo CV). `Esc` salta la intro.
