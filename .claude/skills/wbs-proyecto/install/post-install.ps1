<#
.SYNOPSIS
  Instala los atajos /wbs y /wbs-status en el proyecto y agrega la regla de mantenimiento del plan al CLAUDE.md.
  Idempotente. No sobrescribe comandos que no haya creado esta skill.
#>
param([Parameter(Mandatory)][string]$Project)
$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$tag = 'wbs-proyecto'
$marker = '<!-- creado-por: wbs-proyecto -->'
$script = '.claude/skills/wbs-proyecto/scripts/wbs.ps1'

function Write-Command($name, $content) {
  $path = Join-Path $Project ".claude\commands\$name.md"
  if (Test-Path $path) {
    $current = [IO.File]::ReadAllText($path)
    if ($current -notmatch [regex]::Escape($marker)) { Write-Warning "  Ya existe un /$name propio del proyecto. No se modifica."; return }
    if ($current -eq $content) { Write-Host "  /$name`: ya estaba al día"; return }
  }
  New-Item -ItemType Directory -Force (Split-Path $path) | Out-Null
  [IO.File]::WriteAllText($path, $content, $utf8)
  Write-Host "  /$name`: comando creado"
}

# /wbs-status: el estado se calcula con el script ANTES de llegar al modelo (sin razonamiento extra)
Write-Command 'wbs-status' @"
---
description: Estado actual del proyecto según su WBS global (avance, siguientes tareas, bloqueos)
allowed-tools: Bash(powershell:*)
---
$marker
Estado del WBS (calculado por el script, no lo recalcules):

!``powershell -NoProfile -File $script -Action status``

Muestra este estado al usuario tal cual y añade una sola línea con la tarea que conviene hacer primero. No leas el plan completo ni el código. Si dice SIN_PLAN, ofrece crearlo con /wbs.
"@

# /wbs: crear, retomar, siguiente, hecho <id>
Write-Command 'wbs' @"
---
description: Crea o retoma el WBS global del proyecto (args opcionales - status, siguiente, hecho <id>, rehacer)
argument-hint: [status | siguiente | hecho <id> | rehacer]
---
$marker
Usa la skill ``wbs-proyecto`` para este proyecto. Argumentos del usuario (pueden estar vacíos): `$ARGUMENTS

Sin argumentos: si no hay plan, créalo; si ya existe, retómalo (estado y reconciliación). El script de la skill está en ``$script``.
"@

# --- .gitignore: el plan no debe cambiar con la rama ---
if (Test-Path (Join-Path $Project '.git')) {
  $gi = Join-Path $Project '.gitignore'
  $giText = if (Test-Path $gi) { [IO.File]::ReadAllText($gi) } else { '' }
  if ($giText -notmatch '(?m)^\s*/?\.wbs/?\s*$') {
    $nl = if ($giText -and -not $giText.EndsWith("`n")) { "`r`n" } else { '' }
    [IO.File]::WriteAllText($gi, $giText + $nl + "# Plan WBS (independiente de la rama)`r`n.wbs/`r`n", $utf8)
    Write-Host "  .gitignore: .wbs/ agregado"
  } else { Write-Host "  .gitignore: .wbs/ ya estaba" }
}

# --- Permiso acotado: solo este script, para marcar tareas y ver el estado sin pedir confirmación ---
$settingsPath = Join-Path $Project '.claude\settings.json'
$rule = "Bash(powershell -NoProfile -File $script`:*)"
$settings = if (Test-Path $settingsPath) { [IO.File]::ReadAllText($settingsPath) | ConvertFrom-Json } else { New-Object psobject }
if (-not $settings.PSObject.Properties['permissions']) { $settings | Add-Member permissions (New-Object psobject) }
if (-not $settings.permissions.PSObject.Properties['allow']) { $settings.permissions | Add-Member allow @() }
if (@($settings.permissions.allow) -notcontains $rule) {
  $settings.permissions.allow = @($settings.permissions.allow) + $rule
  New-Item -ItemType Directory -Force (Split-Path $settingsPath) | Out-Null
  [IO.File]::WriteAllText($settingsPath, ($settings | ConvertTo-Json -Depth 20), $utf8)
  Write-Host "  settings.json: permiso agregado solo para wbs.ps1"
} else { Write-Host "  settings.json: el permiso ya estaba" }

# --- Regla en CLAUDE.md (entre marcadores, sin duplicar) ---
$claudeMd = Join-Path $Project 'CLAUDE.md'
$block = @"
<!-- $tag`:start -->
## Plan de trabajo (WBS)
El plan de este proyecto es único para todas las ramas y sesiones: ``.wbs/plan.md`` en la raíz (ignorado por git; ruta exacta con ``powershell -File $script -Action path``). Estado rápido: ``/wbs-status``. Al terminar y verificar una tarea del plan, márcala con ``wbs.ps1 -Action done -Id <id>`` al momento. Si surge trabajo nuevo, agrégalo al plan sin renumerar los IDs existentes. Antes de decidir qué hacer a continuación, consulta el estado del plan.
<!-- $tag`:end -->
"@
$existing = if (Test-Path $claudeMd) { [IO.File]::ReadAllText($claudeMd) } else { "# CLAUDE.md`r`n" }
$pattern = "(?s)<!-- $tag`:start -->.*?<!-- $tag`:end -->"
if ($existing -notmatch "<!-- $tag`:start -->") {
  $sep = if ($existing.EndsWith("`n")) { "`r`n" } else { "`r`n`r`n" }
  [IO.File]::WriteAllText($claudeMd, $existing + $sep + $block + "`r`n", $utf8)
  Write-Host "  CLAUDE.md: regla agregada"
} else {
  $updated = [regex]::Replace($existing, $pattern, { param($m) $block.TrimEnd() })
  if ($updated -ne $existing) { [IO.File]::WriteAllText($claudeMd, $updated, $utf8); Write-Host "  CLAUDE.md: regla actualizada" }
  else { Write-Host "  CLAUDE.md: la regla ya estaba al día" }
}
