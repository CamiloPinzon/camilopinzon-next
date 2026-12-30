@AGENTS.md

## Copy de usuario (blog y sitio)

1. Todo texto que lea un visitante (entradas del blog, excerpts, FAQs, alt de imágenes, UI) se
   escribe siguiendo la voz de marca `.claude/skills/copy-camilopinzon/`.
2. Esa misma copy pasa luego por `.claude/skills/humanizer/` como última pasada, **siempre
   después** de `copy-camilopinzon`, nunca antes. Aplica a la versión en español y en inglés.

<!-- selector-modelo:start -->
## Selección de modelo y esfuerzo (obligatorio)
Al inicio de cada tarea nueva, aplica la skill `selector-modelo`: puntúa la complejidad, recomienda modelo y esfuerzo, y muéstralo en el formato de 3 líneas de la skill antes de trabajar. Si el modelo o el esfuerzo de la sesión no coinciden con lo recomendado (por exceso o por defecto), o si el esfuerzo no está confirmado, detente y pregunta antes de empezar. El esfuerzo actual te lo informa un hook como "Dato del sistema"; no lo deduzcas de los settings. No repitas el análisis en mensajes de seguimiento de la misma tarea. Al lanzar subagentes, fija su modelo y esfuerzo con la misma tabla.
<!-- selector-modelo:end -->

<!-- wbs-proyecto:start -->
## Plan de trabajo (WBS)
El plan de este proyecto es único para todas las ramas y sesiones: `.wbs/plan.md` en la raíz (ignorado por git; ruta exacta con `powershell -File .claude/skills/wbs-proyecto/scripts/wbs.ps1 -Action path`). Estado rápido: `/wbs-status`. Al terminar y verificar una tarea del plan, márcala con `wbs.ps1 -Action done -Id <id>` al momento. Si surge trabajo nuevo, agrégalo al plan sin renumerar los IDs existentes. Antes de decidir qué hacer a continuación, consulta el estado del plan.
<!-- wbs-proyecto:end -->
