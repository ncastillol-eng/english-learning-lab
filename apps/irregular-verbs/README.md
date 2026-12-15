# Irregular Verbs Lab

Plataforma interactiva para practicar los **verbos irregulares en inglés** (pasado simple y participio pasado), del nivel **A1 al C1** del MCER.

> **Estado:** borrador para revisión de Nathaly. El contenido pedagógico (selección de verbos por nivel y frases de ejemplo) está pendiente de revisión.

## Qué incluye

- **5 niveles** (A1, A2, B1, B2, C1), cada uno con **3 subniveles ("stages")** y un **desafío final** del nivel. En total, 95 verbos.
- **Tabla de estudio** de cada subnivel: forma base, pasado, participio y significado en español.
- **Flashcards** (tarjetas que se voltean) con ejemplos en contexto y botón para escuchar la pronunciación (voz del propio navegador, si está disponible).
- **Quiz de 10 preguntas** por subnivel (12 en el desafío final). Los tipos de pregunta aumentan en dificultad según el nivel:

  | Nivel | Tipos de pregunta |
  |---|---|
  | A1 | Elegir la forma (opción múltiple), escribir la forma, completar la frase (con pista del tiempo verbal) |
  | A2 | Igual que A1, con más escritura y frases |
  | B1 | + Identificar el patrón del verbo (A-A-A, A-B-B, A-B-A, A-B-C) |
  | B2 | Escribir, frases sin pista, completar la tabla (pasado y participio), patrones |
  | C1 | Sobre todo frases en contexto y tablas completas |

- **Retroalimentación que explica**: no solo dice "correcto/incorrecto". Detecta errores típicos (por ejemplo *goed*, confundir pasado con participio, usar la forma base o errores de ortografía) y muestra las tres formas, el patrón y notas de uso (por ejemplo, *lie/lay* o *born/borne*).
- **Progreso y motivación**: estrellas (60 % = 1, 75 % = 2, 90 % = 3), puntos XP y racha de aciertos. Con 1 estrella se desbloquea el siguiente subnivel; con los 3 subniveles aprobados se abre el desafío final.
- **Modo docente**: casilla "Open all stages" en la página inicial que abre todos los subniveles (útil para clase).

## Cómo abrirla

No necesita instalación ni internet. Abre `apps/irregular-verbs/index.html` en el navegador (doble clic). El contenido se carga desde `question-banks/irregular-verbs/verbs.js`, así que la carpeta del repositorio debe estar completa.

## Cómo probarla

```bash
node --test "tests/**/*.test.js"
```

Las pruebas revisan el banco de verbos (niveles, campos, frases con un solo hueco) y la lógica (respuestas aceptadas, variantes US/UK, explicación de errores, patrones, estrellas y generación de quizzes). Además se probó manualmente en Chromium (escritorio y móvil de 375 px) sin errores en consola.

## Archivos

| Archivo | Qué hace |
|---|---|
| `index.html` | Estructura de la página. |
| `styles.css` | Estilos y variables de diseño (colores, espacios, tamaños). |
| `logic.js` | Lógica sin interfaz: corregir respuestas, explicar errores, patrones, estrellas y crear quizzes. |
| `app.js` | Pantallas, navegación y guardado del progreso. |

## Accesibilidad

- Todo se puede usar con teclado. En opción múltiple se puede responder con las teclas **1–4**; **Enter** confirma.
- La retroalimentación se anuncia a lectores de pantalla (`aria-live`), y el foco pasa al título de cada pantalla nueva y al botón "Next".
- Los colores de nivel cumplen contraste AA con texto blanco; el estado correcto/incorrecto no depende solo del color (hay texto).
- Respeta `prefers-reduced-motion`. Funciona desde 320 px de ancho.

## Privacidad

El progreso (estrellas, XP) se guarda solo en el navegador del estudiante (`localStorage`). No se recopilan datos personales ni se envía nada a internet.

## Limitaciones conocidas

- `design-system/` todavía no tiene tokens: la app define sus propias variables en `styles.css`, listas para reemplazarse cuando exista el sistema de diseño.
- El stack (HTML, CSS y JavaScript sin frameworks) sigue el mismo enfoque que Memory Quest; falta registrarlo en un ADR.
- La voz del botón "Listen" depende del navegador; en algunos puede no estar disponible (entonces el botón no aparece).
- Variante del inglés: US por defecto; se aceptan variantes UK frecuentes (*learnt*, *got*, etc.).
