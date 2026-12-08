# Protocolo de colaboración

Este documento explica cómo Nathaly, ChatGPT y Claude Code trabajan juntos usando GitHub. **GitHub Issues es el sistema principal de gestión de tareas.**

## 1. Vista general

```
 ChatGPT                Nathaly                 Claude Code              ChatGPT + Nathaly
 ───────                ───────                 ───────────              ─────────────────
 Redacta el Issue  →    Revisa y aprueba   →    Implementa en rama  →    Revisan el PR
 (plantilla)            (status: approved)      Prueba y abre PR         Nathaly integra
```

## 2. Tipos de Issue

Hay tres plantillas en `.github/ISSUE_TEMPLATE/`:

| Plantilla | Cuándo se usa | Etiqueta automática |
|---|---|---|
| **Especificación de producto** (`spec`) | Describe un producto o una funcionalidad grande: objetivo pedagógico, público, nivel MCER, experiencia esperada. Puede agrupar varias tareas. | `type: spec` |
| **Tarea de implementación** (`task`) | Un trabajo concreto que Claude Code puede terminar en un solo Pull Request. | `type: task` |
| **Reporte de error** (`bug`) | Algo que no funciona como se especificó. | `type: bug` |

Regla práctica: si no cabe en un Pull Request revisable en una sesión, es una especificación y se divide en tareas.

## 3. Cómo registra ChatGPT especificaciones y tareas

ChatGPT puede trabajar de dos maneras, según el acceso que tenga a GitHub:

**Opción A — ChatGPT con acceso de escritura a GitHub**
1. Crea el Issue usando la plantilla correspondiente.
2. Rellena todas las secciones obligatorias, en especial los **criterios de aceptación**.
3. Añade la etiqueta `status: needs-approval`.

**Opción B — ChatGPT sin acceso de escritura (lo más habitual)**
1. ChatGPT entrega el texto del Issue siguiendo exactamente las secciones de la plantilla.
2. Nathaly abre *Issues → New issue*, elige la plantilla y pega cada sección.

**Especificaciones largas:** si el contenido es extenso (guiones de lecciones, rúbricas, tablas de vocabulario), se guarda como archivo en `tasks/` siguiendo `tasks/_template.md` y el Issue enlaza a ese archivo.

## 4. Etiquetas

Las etiquetas se crean con `scripts/setup-labels.sh` (ver sección 9).

**Tipo**
- `type: spec`, `type: task`, `type: bug`, `type: docs`, `type: chore`

**Estado** (un Issue tiene un solo estado a la vez)
| Etiqueta | Significado | Quién la pone |
|---|---|---|
| `status: needs-approval` | Redactado, esperando revisión de Nathaly. | ChatGPT / Nathaly |
| `status: approved` | Aprobado. Claude Code puede empezar. | **Solo Nathaly** |
| `status: in-progress` | Claude Code está trabajando. | Claude Code |
| `status: blocked` | Falta información o hay una dependencia sin resolver. | Cualquiera |
| `status: in-review` | Hay un PR abierto esperando revisión. | Claude Code |
| `status: changes-requested` | La revisión pidió cambios. | ChatGPT / Nathaly |

Cuando el PR se integra, el Issue se cierra automáticamente (gracias a `Closes #N`).

**Área**
- `area: pedagogy`, `area: design`, `area: accessibility`, `area: performance`, `area: content`, `area: infrastructure`

**Prioridad**
- `priority: high`, `priority: medium`, `priority: low`

## 5. Qué hace Claude Code con cada tarea

Claude Code solo empieza un Issue con `status: approved`. Luego sigue estos pasos (detalle en `.claude/skills/implement-task/SKILL.md`):

1. **Leer** la especificación y los criterios de aceptación.
2. **Revisar** `CLAUDE.md`.
3. **Identificar** dependencias y riesgos. Si algo es ambiguo, pregunta en el Issue y pone `status: blocked`.
4. **Crear una rama** independiente: `task/<número>-<descripcion-corta>`.
5. **Implementar** únicamente el alcance aprobado.
6. **Ejecutar** las pruebas correspondientes.
7. **Documentar** cambios y limitaciones.
8. **Abrir un Pull Request** con la plantilla, enlazando el Issue.
9. **Esperar aprobación.** No integra en `main`.

## 6. Revisión de Pull Requests

1. **ChatGPT (QA)** revisa calidad pedagógica, visual y de accesibilidad contra los criterios de aceptación. Deja su revisión como comentario en el PR (o se la entrega a Nathaly para que la pegue).
2. Si hay cambios, se marca el Issue con `status: changes-requested` y Claude Code los aplica en la **misma rama**.
3. **Nathaly** da la aprobación final y hace el *merge*. Nadie más integra en `main`.

## 7. Cambios de alcance

- Si durante la implementación aparece algo que no estaba en la especificación, Claude Code **no lo implementa**: lo anota en el PR, sección "Fuera de alcance / propuestas".
- Si la propuesta interesa, ChatGPT redacta un nuevo Issue.

## 8. Autorizaciones especiales

Requieren un comentario explícito de Nathaly en el Issue o PR:

- Publicar o desplegar cualquier producto.
- Contratar servicios externos o crear cuentas en terceros.
- Cualquier gasto.
- Añadir recopilación de datos de estudiantes.

## 9. Configuración y verificación de acceso

1. Verifica la rama principal y el SHA de la infraestructura de referencia antes de retomar una sesión interrumpida.
2. Comprueba las etiquetas. Si faltan, `bash scripts/setup-labels.sh` crea o actualiza las 20 etiquetas con una sesión de `gh` que tenga permisos sobre este repositorio. El script usa `jq`.
3. En GitHub, comprueba por separado el acceso de cada aplicación a este repositorio. Para Claude, distingue la lectura mediante el conector de chat de los permisos que usa Claude Code al subir una rama. El acceso informado para una cuenta no prueba qué credenciales usó una sesión concreta.
4. Cuando Nathaly autorice el cambio, verifica el circuito con una rama y un PR de prueba. En caso de 403, conserva el SHA local y el texto del error sin credenciales. Comprueba el destino, la instalación de la aplicación y las reglas de ramas antes de reintentar.

## 10. Entrega y revisión

| Señal | Acción |
|---|---|
| Nathaly etiqueta una tarea con `status: approved` | Claude consulta el Issue y su contexto usando el número o URL. Registra el inicio, la rama y cualquier bloqueo en ese mismo Issue. |
| Claude abre un PR enlazado | GitHub Actions ejecuta las comprobaciones del proyecto. Claude registra el SHA probado y enlaza el PR desde el Issue. |
| El PR queda listo para revisión | ChatGPT revisa ese SHA contra el Issue, las comprobaciones de CI y la evidencia pedagógica. |
| La revisión pide cambios | Claude continúa en la rama del PR, conserva el alcance aprobado y registra el nuevo SHA. |
| Nathaly aprueba | Nathaly integra. La publicación requiere su autorización expresa. |

GitHub mantiene el historial de las tareas. Un Issue aprobado asigna trabajo pero requiere abrir o invocar una sesión de Claude Code mientras no haya un disparador autenticado. Para reanudar una tarea en curso, verifica la aprobación previa de Nathaly en el mismo Issue, conserva la rama vinculada y comprueba que el alcance siga aprobado.

Las comprobaciones deterministas de GitHub Actions usan permisos de lectura y carecen de claves de IA. Si Nathaly autoriza automatizar la invocación de Claude, revisar el método OAuth de Claude Code, los límites de suscripción, el control de quién puede dispararlo y el alcance de sus credenciales. La automatización de revisión conserva la aprobación humana final.
