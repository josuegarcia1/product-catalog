# P03 — Diseño UX/UI V1.0

Fecha: 30/11/2026.
Estado: APROBADO — E03 cerrada por aprobación expresa del propietario el 30/11/2026.
E01, E02 y E03 cerradas. E04 activa. Sin implementación.

## 1. Selección
Se generaron seis conceptos independientes: D01 Minimalista premium, D02 Tecnología oscura, D03 Comercial moderna, D04 Editorial cálida, D05 Bento Grid y D06 Catálogo técnico. El propietario remitió la imagen D04 tras recibir las seis propuestas; se interpreta como selección visual, no como aceptación automática de funciones adicionales ni aprobación formal de E03.
Referencia: imagen JPEG 1448 × 1086 compartida en conversación el 30/11/2026, SHA-256 55a30c40c24b9669baa853c8380ad93d6f7bc26175577919fedfc065f54be54d. Archivo binario aún no incorporado al repositorio.

## 2. Sistema visual propuesto
Estética editorial cálida: marfil #F8F2EA, beige #E9D8C8, arena #C59A78, terracota #874623, marrón #532419, texto #2D201B. Colores aproximados, no extracción exacta; validar contraste. Titulares serif locales o Georgia; texto de interfaz, especificaciones y controles en sans-serif de sistema para legibilidad. Precios con cifras tabulares. Espaciado consistente, bordes discretos, radios 8–12 px, sombras ligeras. Iconos lineales coherentes. Disponibilidad con texto además del color.

## 3. Pantallas y navegación
- Inicio (/): encabezado marca Product Catalog, Inicio, Catálogo, Favoritos, búsqueda global; seis categorías; hero con tecnología en ambiente cálido, CTA Explorar catálogo; productos destacados con vínculos reales.
- Catálogo (/products): rejilla uniforme, panel de filtros categoría/precio/disponibilidad, contador de resultados, ordenar por relevancia/precio/nombre, paginación 12 por página y limpiar filtros. Tarjetas con foto, nombre, categoría, precio CLP, disponibilidad ilustrativa, acción de favorito y enlace a ficha.
- Detalle (/products/[slug]): página independiente con galería, miniaturas, nombre, precio, disponibilidad, descripción, especificaciones y relacionados de la misma categoría, sin incluir el producto actual. El panel derecho de la referencia representa el contenido de la ficha; no obliga a implementar un drawer adicional. Mantener URLs compartibles y SEO.
- Favoritos (/favorites): mismas tarjetas, eliminación mediante corazón, estado vacío y retorno a catálogo. Favoritos locales, sin cuenta.
- Estados sin coincidencias, 404 y almacenamiento no disponible; aviso de catálogo demostrativo y precios/disponibilidad referenciales.

## 4. Adaptaciones obligatorias al alcance aprobado
La imagen es una maqueta generada, no captura de una aplicación operativa. Sustituir los 64 productos y contadores inconsistentes por 24 productos (4 por categoría, 12 por página, 2 páginas sin filtros). Eliminar filtro Marca, selector rejilla/lista no aprobado y cualquier función sin respaldo en alcance. Corregir textos, búsqueda por nombre/descripción/características, disponibilidad y contadores derivados de los datos. No usar el dominio ficticio de la maqueta. Los productos y precios son ilustrativos; no afirmar garantías reales ni ventas. Sin carrito, pagos, autenticación, backend ni base de datos. No incrustar el prototipo como interfaz.

## 5. Responsive y accesibilidad
Escritorio: ancho máximo razonable, sidebar de filtros de 220–260 px, rejilla 3–4 columnas según ancho; detalle en dos columnas, especificaciones legibles. Tablet: rejilla 2–3 columnas y filtros compactos. Móvil: cabecera compacta, buscador accesible, categorías adaptables sin desbordar página, hero compacto, filtros en panel accesible, rejilla de 1–2 columnas según espacio y detalle en flujo vertical. Sin pérdida de contenido ni desplazamiento horizontal. Tipografía de controles de al menos 16 px en móvil como propuesta, objetivos táctiles de 44 px, foco visible, teclado, zoom habilitado. Verificar 320, 375, 390, 768, 1024 y 1440 px. Diseño responsive pendiente de validación con implementación.

## 6. Recursos
Preparar hero y fotos individuales locales coherentes con la estética, con derechos/origen documentados, dimensiones adecuadas y texto alternativo; no utilizar captura completa de la maqueta como activo de producción. No contratar servicios adicionales. Identidad de marca final, recursos y tokens definitivos a confirmar.

## 7. Compuerta E03
El propietario aprobó expresamente D04 Editorial cálida y sus adaptaciones al alcance V1.0 el 30/11/2026 y autorizó el cierre E03 y la definición de E04, sin iniciar programación. E05 permanece bloqueada hasta aprobación expresa de la arquitectura y autorización de implementación. No utilizar Codex ni modificar CV o proyectos cerrados.
