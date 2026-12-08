# Bancos de preguntas y contenido pedagógico

El contenido educativo se guarda aquí como **datos**, separado del código, para que Nathaly y ChatGPT puedan revisarlo y editarlo sin programar.

> **Estado:** vacío. El formato de archivo (por ejemplo JSON o YAML) y su esquema se definirán con la primera especificación que lo necesite y se registrarán en un ADR.

## Convenciones previstas

- Una carpeta por banco: `question-banks/<bank-slug>/`.
- Cada banco tiene un `README.md` con: nivel MCER, objetivos, variante del inglés (US/UK), autoría y estado de revisión.
- Cada ítem tendrá como mínimo: identificador único, tipo de actividad, nivel MCER, enunciado, respuesta(s) correcta(s), retroalimentación explicativa y etiquetas (habilidad, tema).
- Todo contenido nuevo requiere revisión pedagógica de Nathaly antes de usarse en una aplicación.
- Si se usan imágenes o audios, se documenta su licencia y origen.
