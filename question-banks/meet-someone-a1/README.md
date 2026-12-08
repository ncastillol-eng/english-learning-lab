# Meet Someone · A1 Unit 2

- **Nivel MCER:** A1.
- **Objetivo:** presentarse con nombre y ciudad, preguntar el nombre y el lugar de origen de otra persona y despedirse en un intercambio de cuatro turnos.
- **Variante del inglés:** británica en las instrucciones (*practise*), igual que Around Town.
- **Personajes:** Maya y Alex son ficticios. La práctica oral permite inventar nombre y ciudad, y no guarda datos personales.
- **Origen:** el diálogo, las seis frases de Match y las tres frases de Build vienen del issue #2.
- **Estado de revisión:** borrador pendiente de revisión pedagógica de Nathaly. Claude Code redactó los textos que el issue no daba literalmente: los nombres en inglés de cada función en Match, las pistas de Build, las cinco preguntas de Check con sus explicaciones y las frases de la autoevaluación oral.

## Cómo editar

Todo el contenido está en `content.json`. Después de editarlo, genera el HTML (ver el README de la app). El generador revisa que cada respuesta exista, que las fichas no empiecen ya ordenadas y que cada pregunta tenga explicación.

| Campo | Qué controla |
|---|---|
| `learn.dialogue` | Los cuatro turnos del diálogo modelo. |
| `match.items` | Cada frase (`prompt`) y su función (`answer`). |
| `build.items` | `tokens` en el orden correcto y `order`, el orden desordenado en que aparecen. |
| `quiz.items` | Pregunta, opciones, posición de la respuesta correcta (empieza en 0) y explicación (`why`). |
| `speak.checklist` | Las tres frases de autoevaluación. |
