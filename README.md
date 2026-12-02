# Product Catalog
Catálogo demostrativo de tecnología y accesorios electrónicos. P03 del portafolio de desarrollo de software.

## Estado

V1.0 — publicado el 01/12/2026 en Vercel. E07 aceptada por alcance básico, E08 producción completada. [Demo de producción](https://product-catalog-zeta-dun.vercel.app). Build Next.js y TypeScript correctos, 24 fichas y 49 SVG comprobados por HTTP. El candidato publicado conserva la implementación V0.5 y su versión de manifiesto. CI, pruebas de navegador y WebP diferidos por decisión del propietario.

## Funcionalidades

- Inicio editorial D04 y acceso directo a las seis categorías.
- 24 productos, búsqueda, filtros combinados, ordenamiento y paginación.
- Fichas individuales con galería, especificaciones y relacionados.
- Favoritos persistentes mediante LocalStorage.
- Metadatos, sitemap y robots, con noindex mientras no se configure un origen real.
- Diseño responsive y navegación con teclado prevista.

## Tecnologías y ejecución

Next.js App Router, React, TypeScript, Tailwind CSS, Vitest y Playwright. Node 24 LTS. Sin backend, cuentas, carrito ni pagos.

En la raíz del repositorio, con Node 24 y acceso a npm:

```bash
npm install
npm run dev
```

Abrir http://localhost:3000. Para comprobar el candidato: npm run build. Las dependencias están fijadas en el manifiesto, pero todavía falta generar y verificar el lockfile de este proyecto. No usar npm ci hasta disponer del lockfile.

## Documentación

- [Alcance](docs/scope-v1.md), [diseño D04](docs/design-v1.md), [arquitectura](docs/architecture-v1.md).
- [V0.1](docs/implementation-v0.1.md), [V0.2](docs/implementation-v0.2.md), [V0.3](docs/implementation-v0.3.md), [V0.4](docs/implementation-v0.4.md).
- [Consolidación V0.5 y excepciones](docs/consolidation-v0.5.md).
- [Recursos gráficos](docs/assets.md).

Validación documentada en [E07 HTTP](docs/qa-e07-coverage-v0.5.md), [regresión aislada](docs/qa-e07-local-and-e08-preflight.md) y [Playwright alternativo](docs/qa-e07-vercel-playwright.md). No se afirma aprobación de las pruebas de interacción bloqueadas. Deployment de producción: dpl_2cXzAbtkSWY2nZK2dL47ExpiASBA; origen canónico HTTPS, indexación y sitemap de 26 rutas confirmados. Lockfile y QA avanzada pendientes de mantenimiento.

## Licencia

MIT.
