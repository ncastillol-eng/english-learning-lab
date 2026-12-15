# Banco: verbos irregulares (A1–C1)

- **Archivo:** `verbs.js` (se carga directamente en la página, sin servidor).
- **Usado por:** `apps/irregular-verbs/`.
- **Nivel MCER:** A1 a C1, 3 subniveles por nivel, 95 verbos.
- **Objetivo:** reconocer y producir el pasado simple y el participio pasado de verbos irregulares, aislados y en contexto.
- **Variante:** inglés de EE. UU. por defecto; se aceptan variantes británicas frecuentes.
- **Autoría:** borrador generado con Claude Code.
- **Estado de revisión:** ⚠️ **pendiente de revisión pedagógica de Nathaly** (asignación de verbos a cada nivel, frases de ejemplo y traducciones).

## Cómo editar

Cada verbo tiene esta forma:

```js
{ base: "go", past: "went", pp: "gone", es: "ir",
  note: "Nota opcional que aparece en la explicación.",
  examples: [
    { form: "past", text: "We ___ to the beach last Sunday." },
    { form: "pp",   text: "Dad has ___ to the supermarket." }
  ] }
```

- Varias respuestas válidas se separan con `/` (por ejemplo `"learned/learnt"`).
- `___` marca el hueco de la frase (uno por frase).
- `answer` solo se usa cuando la frase admite una única variante (por ejemplo `"was"` y no `"were"`).
- Después de editar, ejecuta `node --test "tests/**/*.test.js"` para comprobar que el banco sigue siendo válido.

## Criterio usado para asignar niveles (a validar)

Frecuencia de uso y complejidad: A1 = verbos de la vida diaria; A2 = tiempo libre, casa y viajes; B1 = estudio, trabajo y sentimientos; B2 = verbos menos frecuentes y pares confusos (*lie/lay*); C1 = verbos formales o literarios, variantes aceptadas (*dwelt/dwelled*) y verbos con prefijo (*foresee*, *undergo*).
