# P03 — E07 cobertura de staging V0.5
Fecha: 2026-12-01. Candidato desplegado: 36e93978564141a2573eeda578d6bc78f931d89c.
Deployment: dpl_HqBKU2pujSahG9R7tfn4zSktTG4f.
URL: https://product-catalog-mtc53o40h-telefonia2.vercel.app

El propietario autorizó diferir GitHub Actions y continuar. No se reejecuta CI. Se amplía la validación de qa-e07-http-v0.5.md mediante solicitudes HTTP autenticadas de Vercel. No se ejecutó JavaScript de navegador.

## Cobertura

| Categoría | Slugs comprobados | Fichas HTTP 200 |
| --- | --- | --- |
| computacion | notebook-14, mini-pc, monitor-27, ssd-1tb | 4/4 |
| audio | audifonos-anc, earbuds, microfono, parlante | 4/4 |
| telefonia | smartphone-5g, smartphone-lite, smartphone-plus, smartphone-pro | 4/4 |
| perifericos | teclado-mecanico, mouse-ergonomico, mousepad, webcam-hd | 4/4 |
| electronica | esp32, multimetro, arduino, sensor | 4/4 |
| accesorios | hub-usbc, cable-usbc, cargador-usbc, soporte | 4/4 |

Las 24 fichas retornaron 200, un h1 de producto, sección Especificaciones, control Mostrar imagen 2 y sección Productos relacionados. Las seis consultas /products?category=... retornaron 200 y cuatro tarjetas de la categoría esperada. Dos páginas de catálogo contienen 12 slugs distintos cada una.

Recursos: 49/49 SVG servidos con HTTP 200 y cuerpo SVG (hero.svg y, para cada uno de los 24 slugs de la tabla, {slug}.svg y {slug}-detail.svg). Incluye tres recursos comprobados en qa-e07-http-v0.5.md. No se acredita render visual ni se han importado los WebP.

Revisión de código: Gallery usa estado React y botones con aria-pressed; favorites/storage valida versión y filtra IDs desconocidos; provider utiliza localStorage y manejo de excepciones. CSS contiene media queries responsive. Esto es inspección estática y no prueba el comportamiento en navegador.

## Puerta de aceptación E07
Comprobaciones HTTP completas para alcance básico. Pendiente inspección visual escritorio/móvil y comprobar galería, favoritos (guardar, recargar, quitar) y filtro móvil con interacción real. El navegador conectado no está disponible desde el contexto actual; el entorno local tiene Chromium pero no resuelve el host de staging. No se afirma aceptación funcional, no se ejecutan Vitest o Playwright ni se modifica master. E07 permanece activa.

## Preparación E08
El código existente lee SITE_URL (origen HTTPS, sin ruta, credenciales, query ni fragmento). Antes de build de producción configurar el dominio público exacto del proyecto en SITE_URL, restringido a Production. El staging presenta canonical localhost y noindex/nofollow. Verificar en producción canonical HTTPS, sitemap de 26 URLs correctas y robots con sitemap; no promocionar el artefacto actual sin reconstrucción o confirmación de configuración. Revisar que el público pueda abrir la demo sin autenticación. No modificar protección del staging ni contratar servicios adicionales.
E09 requiere demo funcional pública antes de actualizar el portafolio. No cambiar CV ni otros proyectos.
