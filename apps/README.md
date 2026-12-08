# Aplicaciones

Cada producto educativo vive en su propia carpeta: `apps/<app-slug>/` (por ejemplo `apps/vocabulary-quiz/`).

> **Estado:** todavía no hay aplicaciones. Se crearán a partir de especificaciones aprobadas.

## Convenciones para cada aplicación

- `README.md` en español: qué es, nivel MCER, cómo ejecutarla y cómo probarla.
- Interfaz para estudiantes en inglés, con `lang="en"`.
- Usa `design-system/` para estilos y componentes compartidos.
- Lee su contenido desde `question-banks/`; no lo incrusta en el código.
- Incluye sus propias pruebas o explica cómo se prueba.
- El stack técnico se decide en un ADR (`docs/decisions/`) antes de crear la primera aplicación.
