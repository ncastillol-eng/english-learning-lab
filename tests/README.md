# Pruebas

> **Estado:** todavía no hay herramientas de prueba instaladas. Se elegirán junto con el stack técnico (ADR) y no generarán costos.

## Qué se probará en cada entrega

| Tipo | Qué verifica |
|---|---|
| Unitarias | Lógica de puntuación, validación de respuestas, lectura de bancos de preguntas. |
| De interfaz (end-to-end) | Que el estudiante pueda completar el flujo principal en navegador. |
| Accesibilidad automatizada | Reglas WCAG detectables automáticamente (por ejemplo con axe). |
| Accesibilidad manual | Navegación con teclado y lector de pantalla en el flujo principal. |
| Rendimiento | Presupuestos de `docs/quality-standards.md` (por ejemplo con Lighthouse). |
| Validación de contenido | Que los bancos de preguntas cumplan su esquema. |

## Organización

- `tests/` contiene pruebas compartidas (sistema de diseño, esquemas de contenido) y utilidades comunes.
- Cada aplicación puede tener pruebas propias dentro de su carpeta.
- Los resultados se resumen en cada Pull Request.
