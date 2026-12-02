# E05 V0.4 — Recuperación técnica
Fecha: 01/12/2026. E05 abierta.
## Diagnóstico
El entorno de ChatGPT continúa con Node 22.16.0, npm 10.9.2, caché npm vacía y error EAI_AGAIN para registry.npmjs.org. Tres ejecuciones P03 fallaron sin pasos ni runner; la ejecución P00 46310502755, job 141495578084, muestra el mismo patrón. Esto no demuestra la causa; no se reintenta CI idéntica. 
## Dependencias
Se contrastaron los lockfiles existentes de P00 y P02 en modo lectura. Candidatos ajustados a TypeScript 5.9.3 (ambos), @types/react 19.3.3 y ESLint 9.39.5 (P00), PostCSS 8.5.34 (P00), Vite 7.3.7 (P02, peer compatible declarado por Vitest 5.1.2). Node 24 sigue siendo requisito aprobado. No se reutilizó un lockfile ajeno ni se acreditó instalación. Los demás candidatos permanecen sujetos a npm view y resolución real.
## Acciones
Se agrega preflight de Node 24 y metadatos npm, y un script PowerShell de recuperación local que importa el ZIP con verificación, genera lockfile real si falta, instala, audita, prueba y compila; se detiene en el primer error y no realiza commits/push/deploy. Añadidas dos pruebas E2E para 24 fichas, 6 categorías y navegación. Pruebas E2E escritas, sin ejecutar.
Auditoría estática sobre el árbol y fixture del commit e9bdd31c4daf425407bd248b49a499012e9ee265: 24 productos, 24 slugs únicos, seis categorías con cuatro registros; 48 rutas de imagen SVG de producto y hero presentes. No equivale a compilación o validación visual. El ZIP D04 sigue externo y el manifest del repositorio permanece vacío; los WebP no se han transferido. Sin Codex, sin servicios de pago, sin producción, sin cambios a master ni CV.
