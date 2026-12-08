# Sistema de diseño

Fuente única de la identidad visual de English Learning Lab, compartida por todas las aplicaciones de `apps/`.

> **Estado:** sin definir. La paleta, la tipografía y los componentes se crearán a partir de una especificación aprobada por Nathaly (dirección creativa: ChatGPT).

## Estructura prevista

| Carpeta | Contenido |
|---|---|
| `tokens/` | Colores, tipografía, espaciado, radios, sombras, movimiento (formato a decidir en un ADR). |
| `components/` | Componentes reutilizables (botones, tarjetas de actividad, retroalimentación, barra de progreso…). |
| `guidelines/` | Reglas de uso: tono visual, iconografía, ilustración, accesibilidad. |

## Principios

1. **Accesible por defecto:** todo token de color se valida para contraste AA.
2. **Claro antes que decorativo:** el diseño apoya el aprendizaje, no lo distrae.
3. **Coherente:** las aplicaciones no definen colores ni tamaños propios fuera de los tokens.
4. **Adaptable:** funciona desde 320 px y respeta movimiento reducido y modo oscuro cuando se especifique.
