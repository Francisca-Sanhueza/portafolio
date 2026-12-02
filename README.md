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

## Atajos
`P` alterna el modo profesional (sin animaciones, estilo CV). `Esc` salta la intro.
