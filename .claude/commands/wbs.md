---
description: Crea o retoma el WBS global del proyecto (args opcionales - status, siguiente, hecho <id>, rehacer)
argument-hint: [status | siguiente | hecho <id> | rehacer]
---
<!-- creado-por: wbs-proyecto -->
Usa la skill `wbs-proyecto` para este proyecto. Argumentos del usuario (pueden estar vacíos): $ARGUMENTS

Sin argumentos: si no hay plan, créalo; si ya existe, retómalo (estado y reconciliación). El script de la skill está en `.claude/skills/wbs-proyecto/scripts/wbs.ps1`.