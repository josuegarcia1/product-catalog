# P03 — Product Catalog | Alcance funcional V1.0

Fecha: 30/11/2026.
Estado: APROBADO — E01 cerrada por aprobación expresa del propietario el 30/11/2026. E03 activa, sin implementación.
E02: repositorio público verificado, rama master, README inicial, .gitignore Node y MIT.
No se autoriza iniciar programación por la sola creación del repositorio.

## 1. Objetivo
Construir un catálogo web profesional de tecnología y accesorios electrónicos para el portafolio de Software Developer. Demostrar App Router, rutas dinámicas, React Server Components, límites servidor/cliente, generación estática de fichas, TypeScript estricto, optimización de imágenes, SEO y pruebas reproducibles. No es una tienda transaccional.

## 2. Stack previsto
Next.js (App Router), React, TypeScript estricto, Tailwind CSS, next/image, LocalStorage (solo favoritos), Vitest (dominio y utilidades), Playwright (navegación y flujos), Git/GitHub y Vercel. Versiones exactas y entorno Node se fijarán en E04 tras verificar compatibilidad y soporte. Sin nuevas contrataciones ni servicios de pago.

## 3. Datos del catálogo
24 productos de demostración, seis categorías con cuatro productos cada una: Computación, Audio, Telefonía, Periféricos, Electrónica y Accesorios. Cada registro tendrá identificador estable, slug único, nombre, categoría, descripción, precio entero en CLP, disponibilidad ilustrativa, imágenes locales autorizadas con texto alternativo y especificaciones. Datos locales tipados; no se simularán inventarios en tiempo real. Precios y disponibilidad son referenciales; aviso discreto y visible de catálogo demostrativo sin ventas. Sin contenido lorem ipsum ni controles decorativos sin función. Origen y derechos de imágenes registrados antes de publicar.

## 4. Módulos y aceptación funcional propuesta

| ID | Módulo | Alcance | Criterio de aceptación |
| --- | --- | --- | --- |
| M01 | Inicio | Categorías y productos destacados | Cada acceso conduce a un filtro válido o a una ficha existente. |
| M02 | Catálogo | Rejilla responsive y paginación | Todos los 24 productos accesibles, sin duplicados entre páginas ni desbordamiento; propuesta de 12 por página. |
| M03 | Buscador | Nombre, descripción y características | Coincidencias sin distinguir mayúsculas ni tildes; consulta vacía restablece el conjunto; estado sin resultados. |
| M04 | Filtros | Categoría, rango de precio y disponibilidad | Combinaciones coherentes, contador y limpieza; el cambio de filtro vuelve a la página 1. |
| M05 | Ordenamiento | Precio ascendente/descendente, nombre A-Z, relevancia | Orden determinista; relevancia definida en E04, con criterio estable cuando no existe consulta. |
| M06 | Detalle | Galería, descripción, especificaciones y relacionados | URL única por producto, navegación de imágenes accesible, relacionados de la categoría sin incluir el propio producto, slug inexistente retorna 404. |
| M07 | Favoritos | Agregar/quitar productos con LocalStorage | Sin duplicados, sincronización dentro de la aplicación, persistencia al recargar, estado vacío y degradación controlada si el almacenamiento falla. |
| M08 | SEO | Metadatos, rutas dinámicas, sitemap y robots | Fichas generadas estáticamente para los 24 slugs; título y descripción por ficha, URLs canónicas y sitemap de rutas públicas indexables; evitar indexación indiscriminada de combinaciones de filtros. |

## 5. Navegación y URL
- / : inicio.
- /products : catálogo general.
- /products?category=audio : filtro.
- /products?q=monitor : búsqueda.
- /products/[slug] : ficha de detalle.
- /favorites : favoritos.
- /sitemap.xml y /robots.txt : SEO técnico.

Propuesta adicional a confirmar en E04: parámetros q, category, minPrice, maxPrice, availability, sort y page como fuente del estado de navegación del catálogo. Soporte de enlaces compartibles y navegación atrás/adelante; valores inválidos normalizados y páginas fuera de rango tratadas coherentemente. Las fichas se prerenderizan; el catálogo puede resolver sus parámetros dinámicamente o en cliente según el diseño técnico aprobado. No se promete exportación completamente estática de todas las combinaciones.

## 6. Requisitos no funcionales
- Responsive escritorio, tablet y móvil; navegación y filtros utilizables con teclado, foco visible, etiquetas accesibles, textos alternativos y contraste verificado. Propuesta: conservar zoom del navegador; cualquier excepción requerirá aprobación explícita y documentación.
- Estados vacío, resultados inexistentes, 404 y almacenamiento no disponible; no inventar indicadores de carga en datos síncronos.
- Imágenes optimizadas, dimensiones reservadas para evitar saltos visuales, sin dependencias remotas de imágenes ni fuentes de pago.
- Separación dominio/datos/UI; componentes cliente solo donde la interacción lo requiera. No almacenar datos personales ni secretos.
- Reproducibilidad mediante lockfile, lint, typecheck, tests y build; versiones y scripts se definirán en E04.
- Evaluación Lighthouse móvil y escritorio, axe/teclado y pruebas en anchos propuestos 320, 375, 390, 768, 1024 y 1440 px; Safari real cuando esté disponible. No declarar conformidad WCAG ni puntuaciones sin evidencia. Objetivos de rendimiento cuantitativos a acordar en E04.

## 7. Fuera de alcance
Backend propio, base de datos, autenticación, cuentas, carrito, pagos, pedidos reales, panel administrativo, gestión real de stock, envío de datos personales, integraciones de comercio y servicios adicionales de pago. No modificar CV ni proyectos cerrados. P00 se actualizará solo tras la aceptación final de P03.

## 8. Etapas y compuertas
E01 alcance (aprobado y cerrado); E02 repositorio (completado); E03 seis prototipos UX/UI propios y selección de diseño; E04 arquitectura técnica y contratos; E05 implementación inicial; E06 consolidación; E07 pruebas y auditoría; E08 despliegue y aceptación; E09 cierre V1.0 e incorporación al portafolio.
E05 no comienza antes de aprobar alcance, diseño y arquitectura. No utilizar Codex.

## 9. Definición de terminado
M01–M08 implementados y aceptados; 24 fichas válidas; pruebas automatizadas y comprobaciones manuales con resultados registrados; build reproducible; despliegue de producción validado; README con ejecución local, stack, capturas reales, limitaciones y enlaces; acta de cierre y posterior incorporación a P00 y perfil GitHub. Todo pendiente o excepción debe quedar explícito y ser aceptado, sin inventar resultados.

## 10. Decisiones aprobadas y pendientes de definición
Alcance V1.0 aprobado íntegramente: categorías y distribución, tamaño de página de 12, zoom accesible y matriz de anchos propuesta. Parámetros de URL y reglas exactas de relevancia se concretarán en E04 conforme al alcance aprobado. Marca ficticia, identidad visual, recursos gráficos y prototipo se definirán en E03; arquitectura, versiones y umbrales técnicos en E04. Este documento no acredita implementación.

## 11. Registro de aprobación E01
30/11/2026 — El propietario aprobó expresamente el alcance funcional P03 V1.0 documentado en GitHub y autorizó continuar E03 con seis prototipos UX/UI profesionales originales en imágenes separadas, sin iniciar la programación. E01 y E02 cerradas; E03 activa. E05 permanece bloqueada hasta aprobar diseño y arquitectura. No se utilizará Codex ni se modificarán el CV o los proyectos cerrados.
