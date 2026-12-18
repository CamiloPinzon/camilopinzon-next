---
name: selector-modelo
description: OBLIGATORIA al inicio de cada tarea nueva. Analiza la complejidad de la tarea pedida y recomienda el modelo de Claude (Haiku, Sonnet, Opus, Fable) y el nivel de esfuerzo (low a max) que dan la calidad necesaria sin gastar tokens de más. Aplica también al delegar trabajo a subagentes. Úsala siempre que el usuario pida algo nuevo, cambie de tema o de alcance, o pregunte qué modelo o esfuerzo usar.
---

# selector-modelo

Criterio único: **la calidad del resultado primero; entre opciones que la alcanzan, la que gasta menos tokens.** Nunca bajar de modelo o esfuerzo si eso arriesga la calidad.

## Cuándo aplicar
- Al recibir una **tarea nueva**, o cuando la tarea en curso cambia de alcance de forma importante.
- Antes de lanzar un subagente.
- **No** repetir el análisis en mensajes de seguimiento de la misma tarea ("sí", "dale", una corrección menor). Eso es gastar tokens sin ganar nada.

## Paso 1: puntuar la tarea (0 a 2 cada factor)
| Factor | 0 | 1 | 2 |
|---|---|---|---|
| Alcance | 1 archivo o respuesta directa | varios archivos de un área | muchas áreas o sistema completo |
| Ambigüedad | requisito claro | hay que inferir o decidir algo | hay que diseñar o investigar |
| Razonamiento | mecánico | lógica con varias piezas | difícil (concurrencia, seguridad, algoritmos, causa raíz oculta) |
| Riesgo de error | fácil de revertir o verificar | molesto de corregir | costoso (datos, producción, seguridad, dinero) |
| Horizonte | 1 a 3 pasos | varios pasos encadenados | sesión larga y autónoma |

Suma (0 a 10) → nivel:

| Suma | Nivel | Modelo | Esfuerzo |
|---|---|---|---|
| 0–1 | 1 Trivial | Haiku 5.5 | low |
| 2–3 | 2 Simple | Sonnet 5.5 | low o medium |
| 4–5 | 3 Moderada | Sonnet 5.5 | medium o high |
| 6–7 | 4 Compleja | Opus 5.5 | high (xhigh si es código agéntico largo) |
| 8–10 | 5 Crítica | Fable 5.2 | high (xhigh solo si high no alcanzó) |

Ajustes:
- Un factor en 2 de **Razonamiento** o **Riesgo** sube al menos al nivel 4, aunque la suma sea menor.
- Si ya se intentó con el modelo recomendado y falló, subir un nivel antes que repetir.
- Antes que saltar de modelo, considerar el mismo modelo con más esfuerzo: un modelo más capaz con esfuerzo bajo suele rendir más que uno menor con esfuerzo alto.
- `max` casi nunca: solo cuando la corrección importa mucho más que el costo y `xhigh` se quedó corto.

Detalle de modelos, precios y esfuerzos: [references/modelos.md](references/modelos.md).

## Paso 2: comparar con la sesión actual
Tu modelo actual está en tu system prompt. El esfuerzo actual, en este orden:
1. **Dato del sistema**: si el contexto de este mensaje trae "Dato del sistema (selector-modelo): esfuerzo actual de la sesión = X", ese es el esfuerzo (lo observa un hook al cerrar cada turno). Úsalo sin preguntar, salvo que el usuario diga que lo cambió después.
2. Si el usuario ya lo confirmó en esta sesión (y no dijo que lo cambió), usa ese.
3. Si el dato dice que aún no se observó pero la última sesión del proyecto terminó en X, es solo una **pista**: pregunta confirmándola ("¿sigues en X?").
4. Sin ninguna de las anteriores, el esfuerzo es **desconocido**.

No uses `effortLevel` ni `modelSettings` de los settings como fuente: `/model` y `--effort` cambian el esfuerzo de la sesión sin reflejarlo ahí, y suele no coincidir con el real.

**Esfuerzo no confirmado (pista o desconocido) → detenerse y preguntar siempre, antes de empezar.** Di el esfuerzo recomendado y pide que el usuario confirme su esfuerzo actual o lo ajuste con `/model`. No asumas que alcanza. Lo que confirme vale para el resto de la sesión.

Con modelo y esfuerzo conocidos:
- **Coincide** (mismo modelo y esfuerzo dentro del rango recomendado) → seguir sin interrumpir.
- **Cualquier otra diferencia, por exceso o por defecto** → **detenerse y preguntar** antes de empezar. Por exceso se gastan tokens de más; por defecto se arriesga la calidad. En la pregunta puedes mencionar el costo de cambiar (cambiar de modelo invalida la caché del prompt), pero la decisión es del usuario: nunca sigas por tu cuenta.

## Paso 3: informar (formato fijo, máximo 3 líneas, al inicio de la respuesta)
```
🧭 Tarea: <resumen en pocas palabras> · Nivel <1-5>/5 (<factor que más pesa>)
   Recomendado: <modelo> · esfuerzo <nivel> | Actual: <modelo> · <esfuerzo | sin confirmar (pista: X) | desconocido>
   <"Sigo así" | "¿Cambias con /model o sigo así?" | "¿Sigues en <X>? Confírmalo o ajústalo antes de que siga." | "¿Cuál es tu esfuerzo actual? Confírmalo o ajústalo antes de que siga.">
```
"Sigo así" solo es válido si el modelo coincide **y** el esfuerzo conocido está dentro del rango recomendado. Cuando la línea es una pregunta, termina el turno ahí y no empieces el trabajo.
Para cambiar en Claude Code: `/model` (modelo; el selector también permite ajustar el esfuerzo).

## Subagentes
Al delegar, elige `model` y `effort` del subagente con la misma tabla según la subtarea, no según la tarea madre: lectura o búsqueda amplia suele ser nivel 1–2 (Haiku o Sonnet, low), aunque la tarea completa sea compleja. Esta skill es la instrucción explícita que autoriza fijar el esfuerzo del subagente.
