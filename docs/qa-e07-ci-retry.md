# E07 — Nueva ejecución de GitHub Actions

Fecha: 2026-12-01.

El propietario autorizó continuar utilizando GitHub Actions. Se solicita una ejecución nueva del workflow existente `E05 dependency and build validation` sobre la cabeza actual de la rama, cuyo código corresponde al candidato V0.5, en lugar de reintentar un SHA anterior. No se modifica el workflow ni el código de aplicación. Se conserva el timeout de 12 minutos, permisos de lectura y runner estándar Ubuntu. La captura de cuota pertenece a otra organización; no constituye prueba de saldo de esta cuenta personal.

Objetivo: resolver dependencias, validar assets, pruebas unitarias, lint, tipos, build y Playwright Chromium. E07 permanece activa hasta verificar resultados; no promover a producción automáticamente. La verificación HTTP previa está en `qa-e07-http-v0.5.md`. No realizar cambios en master, CV ni otros proyectos. No contratar servicios adicionales.
