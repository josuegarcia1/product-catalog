# P03 — E07 verificación HTTP de staging V0.5
Fecha: 2026-12-01.

Candidato de código: 36e93978564141a2573eeda578d6bc78f931d89c.
Cabeza documental previa: 8d624166a6da7677c01331f40920378266042c4c.
Deployment staging: dpl_HqBKU2pujSahG9R7tfn4zSktTG4f.
URL: https://product-catalog-mtc53o40h-telefonia2.vercel.app

## Evidencia
Solicitudes HTTP mediante integración autenticada de Vercel; se inspeccionaron cuerpos de respuesta, no se ejecutó JavaScript de navegador. No guardar credenciales ni enlaces temporales de acceso.

| Ruta | HTTP | Observación |
| --- | --- | --- |
| / | 200 | Hero, seis categorías, seis destacados, enlaces y formulario presentes |
| /products | 200 | 12 tarjetas |
| /products?page=2 | 200 | 12 tarjetas diferentes; total de ambas páginas: 24 |
| /products?category=audio | 200 | 4 productos de audio |
| /products?q=ESP32 | 200 | Placa de desarrollo ESP32 |
| /products?category=audio&maxPrice=100000&sort=price-asc | 200 | Micrófono USB 49990, Audífonos True Wireless 59990, Parlante portátil Bluetooth 89990 CLP |
| /products/notebook-14 | 200 | Ficha, especificaciones, tres relacionados |
| /favorites | 200 | Encabezado Mis favoritos; persistencia no probada |
| /products?q=zzzzzz | 200 | No encontramos productos, cero tarjetas |
| /products/slug-inexistente | 404 | Página no encontrada |
| /images/hero.svg | 200 | Cuerpo SVG |
| /images/notebook-14.svg | 200 | Cuerpo SVG |
| /images/notebook-14-detail.svg | 200 | Cuerpo SVG |
| /sitemap.xml | 200 | 26 elementos loc |
| /robots.txt | 200 | User-Agent: *, Allow: / |

La página de inicio incluye noindex/nofollow y canonical localhost; configurar origen público antes de promoción. Imágenes WebP aún no incorporadas; se verificaron tres SVG de respaldo por HTTP.

## Pendientes y decisión
E07 permanece activa: verificar visualmente escritorio/móvil, interacción de filtros y navegación, galería, favoritos agregar/eliminar y persistencia tras recarga. El acceso al navegador conectado falla porque requiere el contexto originario. No se ejecutó Playwright ni Vitest. No afirmar aceptación funcional completa.
GitHub Actions: tres ejecuciones previas fallidas; última 46518353406, job 142200003493, sin runner asignado ni pasos registrados. La cuota de la captura corresponde a xeniq-platform, no acredita cuota de la cuenta personal. No repetir una ejecución antigua sobre f918760908f9ea5663ab0926dfef9aba10e7ba78 como validación del candidato actual. Se mantiene excepción de QA avanzada según consolidación V0.5.
Sin cambios al código, master, CV u otros proyectos. E08 y E09 pendientes. No promover staging ni actualizar portafolio hasta comprobación funcional básica.
