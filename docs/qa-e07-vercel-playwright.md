# P03 — E07 Playwright alternativo en Vercel
Fecha: 01/12/2026.
GitHub Actions diferido según decisión del propietario.

## Ejecución
Se reutilizó el origen del deployment staging dpl_HqBKU2pujSahG9R7tfn4zSktTG4f. Nueva ejecución dpl_F5Ny946vYuDWYRcZrMyau1pFWWck, target staging, máquina estándar 2 cores/8 GB, Node 24.x solicitado mediante override de deployment. 96/96 archivos del nuevo origen coinciden por ruta y UID con el anterior. Comando registrado en logs:
```sh
npm run build && npx playwright install chromium && CI=1 npm run test:e2e -- --workers=1 --reporter=line
```
No hubo cambios a código ni al workflow. El proyecto conserva buildCommand por defecto y Node 26.x en sus ajustes generales; el override se solicitó para esta ejecución.

## Resultado observado
- Instalación: 388 paquetes en 40 s.
- Next.js 16.4.6: compilación correcta en 4.2 s.
- TypeScript completado en 3.9 s.
- 31/31 páginas estáticas generadas.
- Descarga de Chrome, FFmpeg y Headless Shell de Playwright completada.
- Playwright: 13 casos, 1 aprobado y 12 fallidos (9.7 s). El caso que realiza solicitudes HTTP a las 24 fichas y 6 categorías sin navegador no figura entre los fallidos. Los 12 casos de navegador fallan al iniciar Chromium, no por aserciones de interfaz. Error repetido: `libnspr4.so: cannot open shared object file: No such file or directory`.
- Deployment de QA termina ERROR por salida 1 del comando; staging anterior permanece READY, no promovido a producción.
- Se reejecutaron localmente 17/17 comprobaciones independientes de storage y origen, aprobadas, con hashes coincidentes (ver qa-e07-local-and-e08-preflight.md).

## Decisión
No confundir compilación exitosa con aceptación de interfaz. E07 permanece activa para interacción básica y revisión visual. Siguiente alternativa técnica: navegador compatible con las librerías del entorno de build o ejecución local en un entorno con Chromium y acceso a la aplicación. Evitar reintentos idénticos. No se contrató Sandbox, ni plan nuevo ni se reactivó GitHub Actions. No se afirma que el consumo de build sea cero. E08 preparada con SITE_URL de producción; sin promoción, sin cambios en master, CV o proyectos cerrados.
