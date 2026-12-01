# Product Catalog
Catálogo demostrativo de tecnología y accesorios electrónicos. P03 del portafolio de desarrollo de software.

## Estado

V0.5 — E05 cerrada por alcance de implementación con excepciones autorizadas el 01/12/2026; E06 consolidación cerrada por alcance y build exitoso; E07 pruebas básicas activa. Código de las cuatro pantallas y ocho módulos disponible en la rama de trabajo. Build Next.js y TypeScript completados en Vercel Hobby, destino staging (READY). [Demo de pruebas](https://product-catalog-mtc53o40h-telefonia2.vercel.app); revisión funcional interactiva pendiente. Sin promoción a producción. Las imágenes SVG de respaldo siguen activas hasta importar el paquete WebP.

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

Dominio: 14/14 comprobaciones independientes en V0.2; no equivalen a Vitest ni a un build completo. QA avanzada, CI, lockfile reproducible y revisión de recursos quedan pendientes según la excepción documentada. No incorporar aún al portafolio público hasta disponer de una demo funcional verificada. No se realizaron cambios en master.

## Licencia

MIT.
