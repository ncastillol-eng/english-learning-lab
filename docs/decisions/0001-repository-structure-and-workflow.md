# ADR 0001 — Estructura del repositorio y flujo de trabajo

- **Estado:** Propuesta (pendiente de aprobación de Nathaly)
- **Fecha:** 2026-12-08
- **Autor:** Claude Code

## Contexto

English Learning Lab desarrollará varios productos educativos ESL. Trabajan tres participantes: Nathaly (Product Owner), ChatGPT (PM / diseño instruccional / QA) y Claude Code (implementación). Se necesita un espacio compartido con trazabilidad entre lo que se pide, lo que se construye y lo que se aprueba.

## Decisión

1. **Un solo repositorio (monorepo)** con todas las aplicaciones en `apps/`, un sistema de diseño compartido en `design-system/` y el contenido pedagógico separado en `question-banks/`.
2. **GitHub Issues** como sistema principal de tareas, con plantillas (especificación, tarea, error) y etiquetas de estado.
3. **Una rama por tarea** y **un Pull Request por tarea**. Solo Nathaly integra en `main`.
4. **Contenido separado del código**, para que la especialista pedagógica pueda revisarlo sin conocimientos de programación.
5. **Stack técnico sin decidir.** Se decidirá en un ADR propio cuando llegue la primera especificación de aplicación, considerando: facilidad de alojamiento estático, rendimiento en móviles, accesibilidad y costo cero.

## Consecuencias

- Se reutilizan diseño y componentes entre productos, con coherencia visual.
- Toda decisión queda registrada y es revisable.
- El flujo añade un paso de aprobación por tarea; a cambio se evita trabajo fuera de alcance.
