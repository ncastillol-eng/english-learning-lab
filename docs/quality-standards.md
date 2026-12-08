# Estándares de calidad

Todo Pull Request se revisa contra estos estándares. Los criterios de aceptación de cada Issue pueden añadir requisitos más estrictos, nunca más flexibles, salvo aprobación de Nathaly.

## 1. Calidad pedagógica

- El contenido corresponde al **nivel MCER (CEFR)** indicado en la especificación (Pre-A1 a C2).
- Cada actividad tiene un **objetivo de aprendizaje** explícito y medible.
- Las **instrucciones** son breves, claras y en inglés adaptado al nivel.
- La **retroalimentación** explica por qué una respuesta es correcta o incorrecta; no se limita a marcarla.
- El inglés es correcto. Se indica la variante (US / UK) si la especificación lo requiere y se mantiene coherente.
- El contenido es inclusivo y culturalmente respetuoso; evita estereotipos.
- El contenido pedagógico vive en `question-banks/`, no en el código, para que pueda revisarse sin programar.
- Claude Code **no inventa contenido pedagógico**. Si falta, lo solicita en el Issue.

## 2. Diseño visual

- Se usan exclusivamente los tokens y componentes de `design-system/`.
- Jerarquía visual clara: una acción principal por pantalla.
- Diseño adaptable (*responsive*) desde 320 px de ancho.
- Consistencia entre productos de la misma línea.

## 3. Accesibilidad (mínimo WCAG 2.2 AA)

- Contraste de texto ≥ 4.5:1 (≥ 3:1 para texto grande y elementos de interfaz).
- Todo se puede usar solo con teclado, con foco visible.
- Áreas táctiles de al menos 24 × 24 px (recomendado 44 × 44 px).
- Imágenes con texto alternativo; audio con transcripción; video con subtítulos.
- Estructura semántica (encabezados, etiquetas de formulario, regiones ARIA cuando corresponda).
- Se respeta `prefers-reduced-motion`; nada parpadea más de 3 veces por segundo.
- La información nunca depende solo del color (por ejemplo, correcto/incorrecto también lleva icono o texto).
- Atributo `lang="en"` en las interfaces educativas.

## 4. Rendimiento (presupuestos iniciales, revisables por ADR)

- Lighthouse Performance ≥ 90 en perfil móvil.
- Largest Contentful Paint < 2.5 s en 4G lenta simulada.
- JavaScript inicial < 150 KB comprimido por aplicación.
- Imágenes en formatos modernos y con tamaño adecuado.
- Funciona en navegadores modernos (últimas 2 versiones de Chrome, Safari, Firefox, Edge).

## 5. Mantenibilidad

- Código en inglés, con nombres descriptivos.
- Componentes pequeños con una sola responsabilidad.
- Sin código muerto, sin `console.log` olvidados, sin secretos en el repositorio.
- Cada aplicación tiene un README con cómo ejecutarla y probarla.
- Las decisiones técnicas relevantes se registran en `docs/decisions/`.
- Dependencias justificadas: licencia compatible, mantenimiento activo y tamaño razonable.

## 6. Privacidad y seguridad

- No se recopilan datos personales de estudiantes sin especificación aprobada.
- No se incluyen rastreadores ni analítica de terceros sin autorización.
- No se guardan claves ni contraseñas en el repositorio.
