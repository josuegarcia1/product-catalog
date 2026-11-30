# P03 — Arquitectura técnica V1.0

Fecha: 30/11/2026. Estado: APROBADO — E04 cerrada por aprobación expresa del propietario el 30/11/2026.
E01–E04 cerradas. D04 Editorial cálida aprobada. E05 autorizada y activa; este documento registra la arquitectura, no acredita pruebas ni implementación.

## 1. Decisiones de arquitectura
Aplicación monolítica modular por funcionalidades, Next.js App Router, React Server Components por defecto, datos locales tipados y pequeñas islas cliente. Sin API propia, base de datos, autenticación, carrito, pagos ni servicios adicionales. Renderizado dinámico del catálogo en Vercel para leer los parámetros de URL; inicio y 24 fichas prerenderizados. No usar output export ni ISR innecesario. No activar funcionalidades experimentales. TypeScript estricto, sin any no justificado. D04 es la referencia visual, no un activo a incrustar en la UI.

## 2. Stack y reproducibilidad
Candidatos de versiones publicados consultados el 30/11/2026: Node 24.22.3 LTS, Next 16.4.6, React/React DOM 19.3.1 (ambos misma versión, comprobar peer dependencies), Tailwind CSS y @tailwindcss/postcss 4.3.5, Vitest 5.1.2, @playwright/test 1.65.1. TypeScript 7.0.2 es una versión publicada candidata, no una compatibilidad demostrada; seleccionar versión estable soportada conjuntamente por Next, tipos y ESLint (usar una versión anterior soportada si procede). ESLint estable y eslint-config-next alineado con Next, comprobar peerDependencies y soporte; sin next lint. Node 24 deberá estar disponible en el proyecto Vercel; si no, documentar alternativa LTS compatible y solicitar aprobación si cambia el entorno. No se han instalado paquetes ni validado compatibilidad real. Antes de programar en E05, consultar engines, peerDependencies, avisos de seguridad y fijar versiones exactas compatibles en package.json, package-lock.json y .nvmrc; registrar npm efectivo, tipos y configuración. npm ci para instalaciones reproducibles; no usar --force ni --legacy-peer-deps para ocultar conflictos.

Referencias consultadas:
- https://nodejs.org/en/blog/release/v24.22.3
- https://www.npmjs.com/package/next
- https://www.npmjs.com/package/react
- https://www.npmjs.com/package/typescript
- https://www.npmjs.com/package/tailwindcss
- https://www.npmjs.com/package/vitest
- https://www.npmjs.com/package/@playwright/test
- https://nextjs.org/docs/app/getting-started/installation
- https://nextjs.org/docs/app/api-reference/file-conventions/page
- https://nextjs.org/docs/app/api-reference/functions/generate-static-params

## 3. Estructura propuesta (no creada)
    app/
      layout.tsx
      page.tsx
      globals.css
      products/page.tsx
      products/[slug]/page.tsx
      favorites/page.tsx
      not-found.tsx
      sitemap.ts
      robots.ts
    src/
      features/
        catalog/
          domain/          # modelos, parseo URL, búsqueda, filtros, orden, paginación
          data/            # categorías, 24 productos, acceso local y validación
          components/      # tarjetas, rejilla, filtros, orden, navegación
        home/components/   # hero, categorías, destacados
        product/components/# galería, ficha, especificaciones, relacionados
        favorites/         # store/provider, persistencia, botones, lista
      shared/
        components/        # Header, Footer, SearchForm, EmptyState, iconos
        lib/               # moneda, URL del sitio
    public/images/        # hero y productos autorizados
    tests/unit/
    tests/e2e/
    docs/
      scope-v1.md
      design-v1.md
      architecture-v1.md
      assets.md           # futuro inventario de recursos
    package.json, package-lock.json, .nvmrc, tsconfig.json,
    next.config.ts, eslint.config.mjs, postcss.config.mjs,
    vitest.config.ts, playwright.config.ts

Dependencias: app compone features; componentes acceden a dominio mediante contratos; dominio no depende de React/Next ni del navegador; data implementa consultas y validación; shared no depende de features. Evitar repositorios abstractos y capas sin necesidad. Datos completos del catálogo permanecen en servidor salvo proyección serializable necesaria para favoritos. No duplicar reglas de negocio.

## 4. Contratos de datos
Category: id (slug estable), name, description opcional. IDs: computacion, audio, telefonia, perifericos, electronica, accesorios.
Product: id string estable; slug único URL-safe; name; categoryId; description; priceCLP (entero no negativo seguro); availability (available | limited | unavailable); images (lista no vacía de ProductImage); specifications (lista de pares label/value no vacíos); featured boolean.
ProductImage: src local bajo /images/, alt significativo, width y height positivos enteros.
ProductCardData: id, slug, name, categoryId, priceCLP, availability, imagen principal; proyección serializable.
CatalogQuery: q string; category opcional; minPrice/maxPrice opcionales; availability opcional; sort (relevance | price-asc | price-desc | name-asc); page entero positivo.
CatalogResult: items, total, page, pageSize=12, totalPages (0 para vacío; UI sin paginador).
FavoritesPayload: version=1, ids string[].
Validación de fixture: 24 productos exactos, cuatro por categoría, IDs/slugs únicos, referencias válidas, imágenes locales existentes antes del cierre, especificaciones no vacías, precios y disponibilidad referenciales. Relacionados: misma categoría, excluir ID actual, máximo 3, orden estable. Formato moneda Intl.NumberFormat('es-CL', currency CLP). Ningún precio/stock se presenta como real.

## 5. Rutas y renderizado
| Ruta | Estrategia | Responsabilidad |
| --- | --- | --- |
| / | Estática | Hero, categorías, destacados (M01) |
| /products | Dinámica RSC, searchParams async | Búsqueda, filtros, ordenamiento, paginación (M02–M05) |
| /products/[slug] | SSG generateStaticParams, dynamicParams=false | 24 fichas, metadatos y 404 desconocido (M06/M08) |
| /favorites | Shell estático + cliente | Favoritos locales, noindex (M07) |
| /sitemap.xml y /robots.txt | Metadata routes | SEO (M08) |
Layout y tarjetas/estructura HTML en servidor cuando sea posible. Client Components: botones de favorito, provider de favoritos, galería interactiva, controles de filtro móviles y navegación por URL cuando requiera interacción. Formulario GET de búsqueda dirige a /products. Filtros y sort actualizan URL mediante navegación Next, no estado global duplicado. URLs canónicas de fichas e inicio/catalogo; metadataBase con origen de producción verificado, nunca dominio de la maqueta. Para variantes con query usar noindex,follow y canonical /products; /favorites noindex; sitemap solo las 26 URLs públicas base (inicio, catálogo y 24 fichas). No bloquear variantes vía robots si necesitan mostrar noindex. Preview no indexable según configuración de despliegue. No afirmar SEO medido antes de QA.

## 6. Pipeline del catálogo y URL
Entrada: searchParams (promesa Next); parser tolerante, valores repetidos tomar primero, claves desconocidas ignorar, trim q y limitar a 120 caracteres, categoría/availability/sort por whitelist, precios enteros >=0; rango invertido intercambiar, valores inválidos omitir; page entero positivo o 1. Construcción canónica de enlaces sin parámetros por defecto. Sin consultas sin límite ni HTML sin escapar.
Pipeline: normalizar -> buscar -> filtrar -> ordenar -> calcular total -> ajustar página -> slice 12 -> renderizar. Búsqueda por tokens sin mayúsculas ni tildes: cada token debe aparecer en nombre, descripción o especificaciones (label y value); relevancia sumatoria por token: nombre 3, especificaciones 2, descripción 1, tomar máximo por token; desempate nombre es-CL y slug. Sin q: destacados primero, después nombre y slug. Otros órdenes: precio asc/desc o nombre asc, desempate nombre y slug; precio inclusivo, AND entre filtros; categoría y disponibilidad cada una selección simple. Al cambiar búsqueda, filtros u orden volver página 1; limpiar elimina filtros y consulta, restablece orden y página. Página fuera de rango se ajusta al último valor válido, preferentemente redirigir a URL normalizada sin bucles; vacío muestra estado sin resultados, sin paginador. Mantener historial atrás/adelante. Contadores se calculan, no hardcodear. El catálogo completo sin filtros tiene 24 elementos y 2 páginas.

## 7. Favoritos y estado
Context/store React localizado, clave product-catalog:favorites:v1. Cargar únicamente tras hidratación, estado inicial determinista y estado listo para evitar parpadeo/overwrite; validar JSON, versión, IDs conocidos y deduplicar. Acciones toggle/remove y persistencia protegida try/catch. Si lectura/escritura falla o JSON corrupto, continuar en memoria con aviso no bloqueante; nunca borrar almacenamiento ajeno ni afirmar persistencia. Sincronización dentro de la sesión y propuesta de storage event entre pestañas; eliminar listeners al desmontar, evitar bucles. Sin datos personales ni persistencia servidor. Server Components pasan IDs y datos mínimos; botones cliente con aria-pressed y etiqueta.

## 8. Diseño, imágenes y accesibilidad
Tokens D04 aprobados (marfil #F8F2EA, beige #E9D8C8, arena #C59A78, terracota #874623, marrón #532419, texto #2D201B), titulares Georgia/serif local y controles sans-serif local; validar contraste. Grid responsive, sin desplazamiento horizontal de página, zoom permitido, foco visible, controles 44 px objetivo táctil, inputs móviles 16 px, navegación semántica, filtros accesibles por teclado y retorno de foco en panel móvil. next/image con dimensiones, sizes y prioridad solo en recurso LCP cuando corresponda; recursos locales optimizados WebP/AVIF o formato apropiado, sin servidores externos; inventario de origen/licencia, no usar mockup completo ni copiar logos sin justificación. Proponer presupuesto de hero <=250 KiB y primera imagen de tarjeta <=100 KiB en su variante servida apropiada; medir, no asumir. Aviso visible de catálogo demostrativo.

## 9. Verificación y aceptación
Scripts previstos (no creados): dev, build, start, lint (eslint .), typecheck (next typegen y tsc --noEmit si compatible), test (vitest run), test:e2e (playwright test). npm ci, auditoría de dependencias, lint, typecheck, test, build y E2E sobre build de producción. Sin resultados todavía.
- Vitest: datos íntegros; búsqueda con tildes/tokens, relevancia/desempates; filtros inclusivos/combinados, rango inválido, orden, paginación, vacío, parámetros duplicados, favoritos corruptos/bloqueados, moneda y relacionados.
- Playwright: inicio y seis categorías; 24 slugs y 404; búsqueda, filtros, orden, página 2, limpieza, historial, enlace directo; galería y favoritos recarga/eliminación/almacenamiento bloqueado; navegación teclado, zoom/reflow, ausencia de overflow, metadatos/canonical/sitemap/noindex.
- Matriz 4 vistas principales x 6 anchos (320, 375, 390, 768, 1024, 1440) = 24 combinaciones básicas más estados y fichas; Chromium y Firefox, WebKit como aproximación a Safari; Safari iOS real cuando esté disponible, registrar pendiente si no.
- Axe: cero violaciones critical/serious sin resolver, documentar otras; no declarar WCAG sin auditoría suficiente. Lighthouse móvil/escritorio tres corridas en condiciones reproducibles y medianas: rendimiento >=90 escritorio y >=85 móvil, accesibilidad/buenas prácticas/SEO >=95 como objetivos propuestos (no medidos); LCP <=2.5 s y CLS <=0.1 laboratorio como objetivos, INP de campo no se acredita con Lighthouse. Si no se alcanzan, corregir o solicitar aceptación explícita de excepción. No inventar puntuaciones.

## 10. Entrega y despliegue
GitHub master como rama principal existente; commits pequeños y trazables, rama de trabajo si corresponde, revisión antes de merge; no force push. Vercel Next.js con plan existente sin activar servicios de pago; build con versiones fijadas, validar dominio real y producción; no publicar antes de E08 y autorización aplicable. No conectar servicios adicionales ni alterar otros repositorios, CV o perfil hasta cierre. Los recursos y evidencias se incorporan en etapas posteriores. El archivo binario de la referencia D04 aún no está en GitHub según diseño.
El propietario aprobó expresamente la arquitectura y criterios de aceptación V1.0 el 30/11/2026 y autorizó E05. Compatibilidad efectiva y versiones exactas deben verificarse al iniciar E05. No usar Codex, no modificar el CV, no contratar servicios adicionales y no desplegar antes de E08.
