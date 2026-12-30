---
name: wbs-proyecto
description: Crea y mantiene un WBS (plan de trabajo por tareas) detallado, en orden lógico de producción, guardado de forma global para trabajarlo en varias sesiones, marcando las tareas hechas. También informa el estado actual del proyecto. Úsala cuando el usuario escriba /wbs o /wbs-status, o pida crear el plan del proyecto, planificar el trabajo, ver el avance, el estado o qué sigue, o marcar una tarea como hecha.
---

# wbs-proyecto

El plan es **uno por proyecto**, independiente de la rama, la sesión y los worktrees: vive en `<raíz del proyecto>/.wbs/plan.md`, está **ignorado por git** (un `checkout` o un merge no lo toca) y, en un worktree, se resuelve a la raíz del repo principal para que todos compartan el mismo archivo. Cualquier sesión retoma donde se quedó. La utilidad `scripts/wbs.ps1` (ruta relativa a esta skill) calcula todo lo mecánico sin gastar razonamiento: ruta del plan, estado, tareas siguientes y marcado.

Ejecuta el script **siempre con esta forma exacta**, desde la raíz del proyecto (es la única que el proyecto tiene permitida sin confirmación): `powershell -NoProfile -File .claude/skills/wbs-proyecto/scripts/wbs.ps1 -Action <acción> [-Id <id>]`. No uses rutas absolutas ni cambies el orden de los parámetros. Sin `-Project` el script usa la carpeta actual.

## Modos (según los argumentos del usuario)
| El usuario escribe | Qué hacer |
|---|---|
| `/wbs-status`, `/wbs status`, "¿cómo vamos?" | **Estado**: ejecuta `-Action status`, muestra la salida tal cual y comenta en una línea qué conviene hacer. No leas el plan completo ni el código. |
| `/wbs siguiente`, "¿qué sigue?" | Ejecuta `-Action next` y propone empezar por la primera. |
| `/wbs hecho 2.3` | Ejecuta `-Action done -Id 2.3` (ver "Marcar tareas"). `-Action undo` para reabrir. |
| `/wbs` sin plan existente | **Crear** (abajo). |
| `/wbs` con plan existente | **Retomar**: estado + reconciliación (abajo). No recrear. |
| `/wbs rehacer` | Regenerar el plan conservando lo ya hecho. Pide confirmación antes de reemplazar. |

Primero siempre: `-Action path`. Si `EXISTE=False` y el modo no es "crear", dilo y ofrece crearlo.

## Crear el plan

### 1. Leer el estado actual del proyecto (solo lectura)
Stack y estructura, `README`, `CLAUDE.md`, `docs/`, cualquier plan o TODO existente (incluye `~/.claude/plans/` si el usuario lo menciona), `git log` reciente, tests y build. Identifica qué **ya existe y funciona** para no planificarlo de nuevo.

### 2. Preguntar solo lo que el proyecto no responde
Objetivo y alcance de la entrega, qué significa "terminado", plazo o hitos, restricciones (stack, equipo, presupuesto) y qué queda fuera. Máximo una o dos rondas. No asumas alcance que el usuario no confirmó.

### 3. Construir el WBS
Orden lógico de producción: **cimientos antes que lo que depende de ellos.** Secuencia típica (omite las fases que no apliquen):
1. Fundamentos: repo, entorno, configuración, CI.
2. Arquitectura y modelo de datos.
3. Núcleo: funcionalidad sin la cual nada más tiene sentido.
4. Funcionalidades secundarias, de la más a la menos importante.
5. Integraciones externas.
6. Calidad: pruebas, seguridad, rendimiento, accesibilidad.
7. Documentación y despliegue.
8. Lanzamiento y seguimiento.

Reglas de cada tarea:
- **Pequeña y verificable**: una persona la termina en una sesión de trabajo. Si es mayor, divídela.
- Empieza con un verbo y termina con un criterio de terminado cuando no sea obvio: `Crear endpoint POST /orders (listo: devuelve 201 y hay test)`.
- Dependencias explícitas `(dep: 1.2, 2.1)` solo cuando una tarea de verdad no puede empezar sin otra. Menos dependencias, más flexibilidad.
- IDs jerárquicos: fase `1`, tarea `1.1`, subtarea `1.1.1`. Solo las tareas con casilla cuentan para el avance.
- Lo que ya está hecho se crea como `[x]` **solo con evidencia** (código, tests, commit). En duda, déjalo pendiente.
- Detalle proporcional: un proyecto pequeño, 15 a 40 tareas; uno grande, por fases (detalla a fondo la fase actual y la siguiente, y deja las lejanas en tareas más gruesas que se afinan al llegar).

Formato exacto en [references/plantilla.md](references/plantilla.md). **No cambies la sintaxis**: el script la lee.

### 4. Aprobación y guardado
Muestra el WBS como resumen (fases, número de tareas, primeras tareas, hitos y supuestos). Con el visto bueno del usuario, guárdalo en la ruta que dio `-Action path` (crea la carpeta si falta). Si el proyecto es git, asegúrate de que `.wbs/` esté en el `.gitignore` de la raíz (agrégalo si falta; es lo que lo hace independiente de la rama). Ejecuta `-Action status` para confirmar que se lee bien. Dile al usuario dónde quedó y cómo retomarlo: `/wbs` y `/wbs-status`. Si quiere compartir el plan con su equipo en el repo, es decisión suya quitarlo del `.gitignore`; entonces seguirá la rama que lo contenga.

## Retomar un plan existente
1. `-Action status` y muéstralo.
2. **Reconcilia** brevemente con la realidad: revisa `git log` desde la fecha de `actualizado:` y verifica si alguna tarea pendiente ya está hecha (o una "hecha" se rompió). Marca solo con evidencia; lo dudoso se pregunta.
3. Si el trabajo real se salió del plan (tareas nuevas, cambios de alcance), propón ajustes al WBS y aplícalos con aprobación.
4. Pregunta por cuál tarea quiere seguir, o propón la primera de "Siguientes".

## Marcar tareas
- Marca una tarea **al terminarla y verificarla** (tests o comprobación según su criterio), no antes ni en lote al final. Usa `-Action done -Id <id>`.
- Si descubres trabajo nuevo, agrégalo al plan en la fase y posición lógicas, con ID nuevo que no cambie los existentes.
- No renumeres tareas ya creadas: los IDs son estables entre sesiones.
- Edita el plan a mano solo para agregar o ajustar tareas; para el marcado usa siempre el script.
- El plan viaja con la carpeta del proyecto: si la renombras o la mueves completa, el plan va con ella. Si se clona el repo en otra máquina, el plan no viaja (está ignorado por git): cópialo a mano.
