---
description: Estado actual del proyecto según su WBS global (avance, siguientes tareas, bloqueos)
allowed-tools: Bash(powershell:*)
---
<!-- creado-por: wbs-proyecto -->
Estado del WBS (calculado por el script, no lo recalcules):

!`powershell -NoProfile -File .claude/skills/wbs-proyecto/scripts/wbs.ps1 -Action status`

Muestra este estado al usuario tal cual y añade una sola línea con la tarea que conviene hacer primero. No leas el plan completo ni el código. Si dice SIN_PLAN, ofrece crearlo con /wbs.