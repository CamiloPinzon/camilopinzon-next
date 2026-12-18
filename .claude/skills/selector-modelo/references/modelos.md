# Modelos y esfuerzo (referencia, actualizada 2026-11)

Revisar cuando salga un modelo nuevo; los precios cambian.

## Modelos actuales (de menor a mayor capacidad)
| Modelo | ID | Entrada / salida por 1M tokens | Para qué conviene |
|---|---|---|---|
| Haiku 5.5 | `claude-haiku-5-5` | $0.10 / $0.50 | Consultas directas, ediciones mecánicas, renombres, formato, búsquedas y lectura masiva en subagentes. |
| Sonnet 5.5 | `claude-sonnet-5-5` | $2 / $10 | Programación y trabajo agéntico del día a día: features acotadas, scripts, bugs con causa probable, documentos. |
| Opus 5.5 | `claude-opus-5-5` | $4 / $20 | Diseño y arquitectura, bugs difíciles, refactors grandes, migraciones, seguridad, trabajo largo con muchas decisiones. |
| Fable 5.2 | `claude-fable-5-2` | $8 / $40 | Lo más exigente: razonamiento muy difícil, tareas largas y autónomas de alto riesgo, o cuando Opus no alcanzó. Turnos más largos. |

Relación de costo aproximada (salida): Haiku 1 · Sonnet 20 · Opus 40 · Fable 80.

## Niveles de esfuerzo
`low` · `medium` · `high` · `xhigh` · `max`. Controlan cuánto piensa el modelo y cuántos tokens gasta en total (razonamiento, llamadas a herramientas, preámbulos).

- **low**: tareas simples, chat, subagentes de lectura. Menos llamadas a herramientas, respuestas escuetas.
- **medium**: punto de partida para programación agéntica y tareas de varios pasos en Sonnet 5.5. Es el default de Opus 5.5 y Haiku 5.5.
- **high**: mínimo para trabajo donde la inteligencia importa. Suele ser el mejor equilibrio calidad/tokens. Punto de partida recomendado en Fable 5.2.
- **xhigh**: código y tareas agénticas largas que de verdad lo requieren. En Fable 5.2 solo si high no alcanzó.
- **max**: casi nunca. Solo si la corrección importa mucho más que el costo y xhigh se quedó corto.

## Reglas de ahorro que no sacrifican calidad
- Mide por **tarea terminada**, no por mensaje: un modelo barato que necesita reintentos sale más caro.
- Antes de subir de modelo, prueba el mismo modelo con más esfuerzo, y viceversa: el modelo más capaz con esfuerzo bajo a menudo iguala o supera al menor con esfuerzo alto.
- Cambiar de modelo a mitad de sesión invalida la caché del prompt. Cambia al inicio de un bloque de trabajo, no por cada mensaje.
- Delega lecturas y búsquedas amplias a subagentes baratos (Haiku o Sonnet en low) para no llenar el contexto del modelo caro.
