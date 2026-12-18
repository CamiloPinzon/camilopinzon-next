<#
.SYNOPSIS
  Hace obligatoria la skill selector-modelo en un proyecto:
  1) agrega la regla al CLAUDE.md del proyecto (entre marcadores, sin duplicar);
  2) agrega un hook UserPromptSubmit en .claude/settings.json que la recuerda en cada mensaje.
  Es idempotente: se puede ejecutar varias veces.
#>
param([Parameter(Mandatory)][string]$Project)
$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$tag  = 'selector-modelo'

# --- 1) CLAUDE.md ---
$claudeMd = Join-Path $Project 'CLAUDE.md'
$block = @"
<!-- $tag`:start -->
## Selección de modelo y esfuerzo (obligatorio)
Al inicio de cada tarea nueva, aplica la skill ``selector-modelo``: puntúa la complejidad, recomienda modelo y esfuerzo, y muéstralo en el formato de 3 líneas de la skill antes de trabajar. Si el modelo o el esfuerzo de la sesión no coinciden con lo recomendado (por exceso o por defecto), o si el esfuerzo no está confirmado, detente y pregunta antes de empezar. El esfuerzo actual te lo informa un hook como "Dato del sistema"; no lo deduzcas de los settings. No repitas el análisis en mensajes de seguimiento de la misma tarea. Al lanzar subagentes, fija su modelo y esfuerzo con la misma tabla.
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

# --- 2) Hook en .claude/settings.json ---
$settingsPath = Join-Path $Project '.claude\settings.json'
$hookScript = '.claude/skills/selector-modelo/scripts/hook.ps1'
$settings = if (Test-Path $settingsPath) { [IO.File]::ReadAllText($settingsPath) | ConvertFrom-Json } else { New-Object psobject }
if (-not $settings.PSObject.Properties['hooks']) { $settings | Add-Member hooks (New-Object psobject) }
$changed = $false
foreach ($pair in @(@('UserPromptSubmit','Prompt'), @('Stop','Stop'))) {
  $ev = $pair[0]; $arg = $pair[1]
  if (-not $settings.hooks.PSObject.Properties[$ev]) { $settings.hooks | Add-Member $ev @() }
  # Migración: quitar el hook antiguo basado en echo (versiones previas de esta skill)
  $groups = @()
  foreach ($g in @($settings.hooks.$ev)) {
    $keep = @(@($g.hooks) | Where-Object { $_.command -notlike "echo Recordatorio $tag*" })
    if ($keep.Count -ne @($g.hooks).Count) { $changed = $true; Write-Host "  settings.json: hook antiguo (echo) retirado de $ev" }
    if ($keep.Count -gt 0) { $g.hooks = $keep; $groups += $g }
  }
  $settings.hooks.$ev = $groups
  $has = $false
  foreach ($g in @($settings.hooks.$ev)) { foreach ($h in @($g.hooks)) { if ($h.command -like "*selector-modelo/scripts/hook.ps1*") { $has = $true } } }
  if (-not $has) {
    $entry = [pscustomobject]@{ hooks = @([pscustomobject]@{ type = 'command'; command = "powershell -NoProfile -File $hookScript -Event $arg" }) }
    $settings.hooks.$ev = @($settings.hooks.$ev) + $entry
    $changed = $true; Write-Host "  settings.json: hook $ev agregado"
  } else { Write-Host "  settings.json: hook $ev ya estaba" }
}
if ($changed) {
  New-Item -ItemType Directory -Force (Split-Path $settingsPath) | Out-Null
  [IO.File]::WriteAllText($settingsPath, ($settings | ConvertTo-Json -Depth 20), $utf8)
}
