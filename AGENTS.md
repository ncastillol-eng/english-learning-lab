# English Learning Lab

Lee [el protocolo](docs/collaboration-protocol.md) y [los estándares de calidad](docs/quality-standards.md). ChatGPT prepara especificaciones, contenido pedagógico y revisiones. Claude Code implementa dentro de la rama de cada tarea. Nathaly aprueba el alcance, revisa los PR, integra en `main` y decide sobre publicación, acceso y gastos.

Usa el Issue y su PR enlazado como registro compartido. Comprueba la aprobación antes de derivar una tarea a implementación. Revisa los criterios contra el SHA del PR e indica qué comprobaciones ejecutaste y cuáles quedaron pendientes. Los mensajes para Nathaly van en español y la interfaz educativa va en inglés.

Usa estas instrucciones compartidas según la tarea:

| Trabajo | Procedimiento |
|---|---|
| Diseñar una lección o actividad | [Diseño ESL](.claude/skills/esl-lesson-design/SKILL.md) |
| Crear o auditar un banco o evaluación | [Evaluación ESL](.claude/skills/esl-assessment/SKILL.md) |
| Revisar un PR o preparar una entrega | [Revisión ESL](.claude/skills/esl-release-review/SKILL.md) |

Ejecuta `python3 scripts/check-project.py` y `bash -n scripts/setup-labels.sh`. Nunca publiques, despliegues, contrates servicios o incorpores datos de estudiantes sin aprobación expresa.
