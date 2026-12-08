# English Learning Lab · A1

Plataforma de unidades A1. Cada unidad sigue el recorrido Learn → Match → Build → Check → Speak: ejemplos, seis asociaciones, tres frases para construir, cinco preguntas con retroalimentación y una práctica oral con autoevaluación.

| Unidad | Banco | Enlace directo |
|---|---|---|
| 01 · Around Town | `question-banks/around-town-a1/content.json` | el archivo sin nada más, o `#around-town-a1` |
| 02 · Meet Someone | `question-banks/meet-someone-a1/content.json` | `#meet-someone-a1` al final de la dirección |

Desde la raíz del repositorio, ejecutar `python3 apps/english-learning-lab/build.py /tmp/English-Learning-Lab-A1.html` y abrir ese archivo en el navegador. Funciona sin conexión. Al abrirlo sin enlace directo se muestra Around Town, como antes. La fila "Unit 01 / Unit 02" arriba de la portada cambia de unidad.

Cada unidad guarda sus actividades completadas por separado en el navegador, cuando este permite almacenamiento local. "Reset lesson progress" borra solo la unidad abierta. El progreso guardado de Around Town en versiones anteriores se conserva.

Para añadir una unidad: crear su carpeta en `question-banks/` con la misma estructura y añadir su nombre a `UNITS` en `build.py`. El generador se detiene y explica el problema si un banco tiene respuestas imposibles.

## Ruta inicial propuesta

| Unidad | El estudiante podrá |
|---|---|
| Around Town · disponible | Describir lugares del barrio y hacer una pregunta sencilla. |
| Meet Someone · disponible | Presentarse y pedir información personal básica. |
| My Day | Describir una rutina y decir a qué hora realiza una actividad. |
| At the Café | Pedir alimentos, preguntar un precio y confirmar un pedido. |
| Proyecto de cierre | Completar un intercambio cotidiano breve y autoevaluar su comprensión y producción. |

El alcance definitivo y los niveles siguientes quedan abiertos.
