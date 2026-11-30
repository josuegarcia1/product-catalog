# Recursos V0.2
Se incluyen 49 SVG locales originales construidos para la maqueta funcional: hero y dos vistas ilustrativas por cada uno de 24 productos. No son fotografías, ni representan modelos comerciales verificados. La segunda vista es un acercamiento de la ilustración; no una toma desde otro ángulo. Sin logotipos, descargas de terceros ni imágenes remotas. Recursos temporales de implementación bajo la licencia del repositorio; pendientes de reemplazo por imágenes editoriales y vistas de producto diferenciadas para reproducir D04 con fidelidad. No se declara validación visual, peso servido o conformidad de accesibilidad.

## V0.3 — paquete editorial externo preparado, aún no importado
24 imágenes fotorrealistas sintéticas, 24 acercamientos recortados de las mismas imágenes y banner recortado exclusivamente de la zona fotográfica de D04. No son fotografías de modelos comerciales reales ni nuevos ángulos. No usar las infografías de resultados generadas por error como evidencia. El ZIP incluye manifest.json con SHA-256, peso y dimensiones de cada recurso. Se conserva SVG de respaldo hasta importar. Los WebP no están en GitHub: la integración acepta texto o base64 explícito, pero no transfiere directamente estos archivos binarios desde el entorno de archivos. No se activó ningún servicio externo para moverlos.

Extraer P03_D04_Recursos_V0.3.zip y ejecutar desde la raíz del repositorio en la rama de trabajo:

    node scripts/import-editorial-assets.mjs <carpeta-extraída>
    npm run assets:check -- --required

El importador verifica los 49 archivos antes de copiar y activa el manifest local. No requiere npm ni dependencias externas. Validar y registrar los cambios en Git; las ilustraciones originales se conservan como respaldo histórico. El origen de los recursos es generación IA para este proyecto; no se acredita fotografía real ni se garantiza coincidencia exacta con especificaciones.
