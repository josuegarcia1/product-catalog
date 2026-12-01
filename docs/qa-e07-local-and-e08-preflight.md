# P03 — E07 regresión aislada y preparación E08
Fecha: 01/12/2026. Candidato V0.5; staging dpl_HqBKU2pujSahG9R7tfn4zSktTG4f. GitHub Actions diferido por decisión del propietario.

## Pruebas independientes ejecutadas
Se copiaron dos módulos exactos del repositorio al entorno temporal de ChatGPT y se verificó su identidad con git hash-object, coincidente con GitHub:
- src/shared/lib/site.ts: 4e19fd29d1ebbf794198fcb82114c810b56f04cd
- src/features/favorites/storage.ts: b4f8b9123ece4dc404024f5f6264794fd419f932

Node v22.16.0 con --experimental-strip-types y node:assert/strict. 17/17 comprobaciones aprobadas; no equivale a ejecutar el conjunto Vitest ni el navegador.

Favoritos (8/8): almacenamiento vacío, serialización y deserialización, deduplicación, IDs obsoletos, tipos inválidos de ID, JSON corrupto, versión incompatible y estructura inválida.

Origen/SEO (9/9): sin origen configurado, origen HTTPS de producción, noindex en preview, normalización de slash final, rechazo de HTTP, ruta, query, fragmento y credenciales. La prueba es de lógica aislada; no se verificó el HTML de producción.

## Preparación E08 — configuración real
Vercel proyecto prj_xNzWN5KBL01MquqwZ4ReUjORtQYI, equipo telefonia2.
- GET de dominio confirmó product-catalog-zeta-dun.vercel.app, verified=true, sin rama ni redirección. El resumen de proyecto indicaba un dominio diferente (product-catalog-telefonia2.vercel.app); el endpoint específico devolvió 404 para ese dominio. Se selecciona el dominio verificado por el endpoint específico.
- Creada variable pública SITE_URL=https://product-catalog-zeta-dun.vercel.app, tipo plain, target production exclusivamente. Lectura posterior confirma presencia y ámbito.
- No se cambia protección de despliegue, configuración del runner, plan, ni versión del proyecto.
- El resumen del proyecto indica Node 26.x, mientras package.json requiere 24.x. Verificar la versión efectiva en la próxima compilación; no se modificó el ajuste.
- Sin nuevo despliegue ni promoción. SITE_URL se aplicará a la próxima compilación de producción.

## Bloqueo restante
Chromium disponible localmente, pero curl al hostname de staging no resuelve DNS. El navegador conectado requiere sesión originaria. No se crea Sandbox de Vercel, que puede generar consumo facturable. No se acredita interacción real ni apariencia visual; E07 sigue activa. Prueba mínima pendiente: vista móvil/escritorio, filtros interactivos, galería, guardar y quitar favoritos y persistencia al recargar. E08 preparada, no publicada. E09 pendiente. Sin cambios de código, master, CV ni otros proyectos.
