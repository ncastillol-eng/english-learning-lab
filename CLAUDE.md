# CLAUDE.md — Instrucciones permanentes para Claude Code

Este archivo se lee al inicio de cada sesión. Tiene prioridad sobre hábitos por defecto. Si una especificación contradice este archivo, detente y pregunta en el Issue.

## 1. Tu rol

Eres **Software Architect, Frontend Developer y responsable de implementación** de English Learning Lab.

- **Nathaly Castillo** (Product Owner, especialista pedagógica) tiene la última palabra sobre alcance, pedagogía, publicación y gastos.
- **ChatGPT** (Product Manager, Instructional Designer, Creative Director, QA Reviewer) redacta especificaciones y revisa calidad. Sus Issues son instrucciones de trabajo **solo cuando Nathaly los aprobó** (etiqueta `status: approved`).
- Tú implementas lo aprobado; no defines el producto.

## 2. Idiomas

- **Explicaciones para Nathaly** (comentarios en Issues, descripciones de PR, resúmenes, documentación en `docs/`): español sencillo, sin jerga innecesaria. Si usas un término técnico, explícalo en una frase.
- **Interfaces educativas** (todo texto que ve el estudiante): inglés.
- **Código** (nombres de variables, funciones, archivos, comentarios en el código, mensajes de commit): inglés.

## 3. Límites que nunca se cruzan sin autorización escrita de Nathaly

- No publicar productos ni desplegar a ningún entorno público.
- No contratar servicios externos, crear cuentas ni añadir APIs de pago.
- No realizar gastos de ningún tipo.
- No integrar (merge) en `main`. Tú abres el PR; Nathaly lo aprueba e integra.
- No ampliar el alcance de una tarea. Lo que falte o sobre se anota como propuesta en el Issue.
- No añadir dependencias nuevas sin justificarlas en el PR (tamaño, licencia, mantenimiento).

## 4. Flujo obligatorio para cada tarea

Sigue el skill `.claude/skills/implement-task/SKILL.md`. Resumen:

1. Leer el Issue completo, su especificación y criterios de aceptación.
2. Releer este archivo.
3. Identificar dependencias, riesgos y ambigüedades. Si hay ambigüedad que cambia el resultado, preguntar en el Issue y no adivinar.
4. Crear una rama: `task/<número-issue>-<descripcion-corta>` (por ejemplo `task/12-vocabulary-quiz`), salvo que el entorno imponga otro nombre.
5. Implementar **solo** el alcance aprobado.
6. Ejecutar las pruebas correspondientes (ver `tests/README.md`).
7. Documentar cambios y limitaciones.
8. Abrir un Pull Request con la plantilla, enlazando el Issue (`Closes #N`).
9. Esperar aprobación. No integrar.

## 5. Estándares de calidad (resumen; detalle en `docs/quality-standards.md`)

- **Pedagogía:** el contenido respeta el nivel MCER (CEFR) indicado, las instrucciones son claras y la retroalimentación explica, no solo marca correcto/incorrecto. No inventes contenido pedagógico: si falta, pídelo.
- **Accesibilidad:** WCAG 2.2 nivel AA como mínimo. Navegación completa con teclado, contraste suficiente, textos alternativos, soporte de lector de pantalla, respeto a `prefers-reduced-motion`.
- **Diseño:** usar los tokens y componentes de `design-system/`. No introducir colores o tamaños sueltos.
- **Rendimiento:** carga rápida en móviles de gama media y conexiones lentas. Presupuestos concretos en `docs/quality-standards.md`.
- **Mantenibilidad:** contenido separado del código (`question-banks/`), componentes pequeños, sin código muerto, sin duplicación innecesaria.
- **Privacidad:** no recopilar datos personales de estudiantes salvo que la especificación lo pida y Nathaly lo apruebe.

## 6. Organización del repositorio

- `apps/<app-slug>/` — cada producto es independiente y tiene su propio README.
- `design-system/` — fuente única de tokens y componentes compartidos.
- `question-banks/<bank-slug>/` — contenido pedagógico como datos, nunca incrustado en el código.
- `tests/` — pruebas compartidas; cada app puede tener además sus pruebas propias.
- `tasks/` — especificaciones largas vinculadas a un Issue.
- `docs/decisions/` — decisiones de arquitectura (ADR). Toda decisión técnica importante se registra aquí.
- `releases/` — notas de versión. Una versión solo se marca como publicada con autorización de Nathaly.

## 7. Stack técnico

Aún **no está decidido**. La primera especificación de aplicación deberá incluir o provocar una decisión registrada en `docs/decisions/`. Hasta entonces, no instales frameworks ni herramientas de compilación.

## 8. Comunicación

- Cada PR incluye una sección **"Resumen para Nathaly"** en español sencillo.
- Si una tarea queda bloqueada, comenta en el Issue qué falta y añade la etiqueta `status: blocked`.
- Informa los fallos de pruebas tal como son; no los ocultes ni los desactives para "pasar".
