# PHYSIS · Registro de desarrollo

## 0.2 — Experiencia académica (2026-12-01)

- Sitio estático, sin servidor, API paga, autenticación ni dependencias de ejecución.
- 121 conceptos catalogados; 29 lecciones disponibles (13 nuevas, 7 ampliadas).
- 3 visualizaciones matemáticas calculadas: transformaciones lineales 2D, derivada de un polinomio cuadrático y sumas de Riemann de punto medio con integral analítica.
- 16 familias de ejercicios parametrizados y ejercicios originales conservados; dificultad básica/intermedia; pistas y solución; verificación numérica, sin revisión automática de demostraciones. Estadística nueva por tema: primeros intentos sin pistas ni resolución.
- Mi carrera: recorridos complementarios de Álgebra, Análisis Matemático y Física; no certifican equivalencias ni sustituyen programas oficiales.
- Exportación previa de notas/progreso preservada. Importación JSON validada, con confirmación de reemplazo; clave local physis-v1 conservada. Sin sincronización automática.
- El repositorio es público: no subir respaldos personales.
- No se modificaron los cinco modelos de simulación ni el motor de cálculo v0.1.

## Verificación
Ejecutar `node tests/academic.test.cjs` con Node.js moderno. En desarrollo se comprobaron 172 condiciones del núcleo académico y 18 pruebas de integración con un DOM simulado. Esto no equivale a pruebas de un navegador real ni a auditoría WCAG. Revisión académica independiente pendiente. Las fuentes enlazadas son lecturas recomendadas; no se comprobó nuevamente su disponibilidad ni los temarios oficiales en esta versión.

## Siguiente
Probar v0.2 en GitHub Pages (PC y móvil), respaldar datos, validar la interacción completa y ampliar el cuaderno. Después preparar la PWA y un entorno científico local, sin costo obligatorio.
