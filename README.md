# English Learning Lab

Productos educativos digitales para la enseñanza del inglés como segunda lengua (ESL), con calidad premium en pedagogía, diseño, accesibilidad y rendimiento.

> **Estado actual:** primera unidad interactiva orientada a A1. [Around Town](apps/english-learning-lab/README.md) practica *there is / there are* con vocabulario, frases, autocorrección y conversación.

## Equipo y roles

| Persona / agente | Rol | Responsabilidades principales |
|---|---|---|
| **Nathaly Castillo** | Product Owner y especialista pedagógica | Define la visión, aprueba especificaciones, aprueba Pull Requests y autoriza publicaciones o gastos. |
| **ChatGPT** | Product Manager, Instructional Designer, Creative Director y QA Reviewer | Redacta especificaciones y tareas en GitHub Issues, define criterios de aceptación y revisa la calidad. |
| **Claude Code** | Software Architect, Frontend Developer y responsable de implementación | Implementa lo aprobado, mantiene el código, ejecuta pruebas, documenta y abre Pull Requests. |

## Cómo trabajamos (resumen)

1. ChatGPT crea un **Issue** usando una plantilla (especificación, tarea o error).
2. Nathaly revisa y aprueba el Issue añadiendo la etiqueta `status: approved`.
3. Claude Code implementa en una rama propia, prueba y abre un **Pull Request**.
4. ChatGPT revisa la calidad y Nathaly da la aprobación final.
5. Solo después de esa aprobación se integra en la rama principal (`main`).

El protocolo completo está en [`docs/collaboration-protocol.md`](docs/collaboration-protocol.md).

## Estructura del repositorio

| Carpeta / archivo | Contenido |
|---|---|
| `CLAUDE.md` | Instrucciones permanentes para Claude Code. |
| `.claude/skills/` | Procedimientos reutilizables de Claude Code (por ejemplo, cómo implementar una tarea). |
| `.github/` | Plantillas de Issues y de Pull Requests. |
| `docs/` | Protocolo de colaboración, estándares de calidad y registro de decisiones. |
| `tasks/` | Especificaciones largas que acompañan a un Issue (opcional). |
| `design-system/` | Sistema de diseño compartido: colores, tipografía, componentes. |
| `apps/` | Cada producto educativo en su propia subcarpeta. |
| `question-banks/` | Bancos de preguntas y contenido pedagógico, separados del código. |
| `tests/` | Pruebas compartidas y documentación de cómo probar. |
| `releases/` | Historial de versiones y notas de entrega. |
| `scripts/` | Utilidades de mantenimiento del repositorio. |

## Reglas clave

- Las explicaciones para Nathaly se escriben en **español sencillo**.
- Las interfaces educativas (lo que ve el estudiante) se escriben en **inglés**.
- **No** se publica ningún producto, no se contratan servicios externos y no se realizan gastos sin autorización expresa de Nathaly.
- Nada se integra en `main` sin aprobación del Pull Request.
