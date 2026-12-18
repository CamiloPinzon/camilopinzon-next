<#
.SYNOPSIS
  Utilidad determinista del WBS global de un proyecto (no requiere razonamiento del modelo).
  Acciones:
    path    Imprime la ruta global del plan del proyecto y si existe.
    status  Resumen: avance total y por fase, tareas siguientes, bloqueadas.
    next    Solo las tareas siguientes (dependencias cumplidas).
    done    Marca una tarea como hecha:  -Action done -Id 2.3
    undo    Desmarca una tarea:           -Action undo -Id 2.3
.EXAMPLE
  .\wbs.ps1 -Action status -Project C:\ruta\proyecto
#>
param(
  [Parameter(Mandatory)][ValidateSet('path','status','next','done','undo')][string]$Action,
  [string]$Project = (Get-Location).Path,
  [string]$Id
)
$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding($false)

# --- Ruta del plan: <raíz del proyecto>\.wbs\plan.md ---
# Independiente de rama, sesión y worktree: la raíz es siempre la del repo principal
# (si es git) y el archivo está ignorado por git, así un checkout no lo toca.
$full = (Resolve-Path $Project).Path.TrimEnd('\','/')
$root = $full
$common = $null
try { $common = (& git -C $full rev-parse --path-format=absolute --git-common-dir 2>$null) } catch {}
if ($LASTEXITCODE -eq 0 -and $common) { $root = (Split-Path (($common | Select-Object -First 1) -replace '/','\') -Parent) }
$slug = ($root | Split-Path -Leaf)
$dir  = Join-Path $root '.wbs'
$plan = Join-Path $dir 'plan.md'

if ($Action -eq 'path') {
  "PLAN=$plan"
  "EXISTE=$(Test-Path $plan)"
  "RAIZ=$root"
  return
}
if (-not (Test-Path $plan)) {
  Write-Output "SIN_PLAN: no hay WBS para este proyecto. Se guardaría en: $plan"
  Write-Output "Crea uno con /wbs"
  return
}

# --- Parseo ---
$lines = [IO.File]::ReadAllLines($plan, $utf8)
$phase = ''; $tasks = @()
for ($i = 0; $i -lt $lines.Count; $i++) {
  $l = $lines[$i]
  if ($l -match '^##\s+(.+)$') { $phase = $Matches[1].Trim(); continue }
  if ($l -match '^\s*-\s\[( |x)\]\s+(\d+(?:\.\d+)*)\s+(.+)$') {
    $isDone = ($Matches[1] -eq 'x'); $taskId = $Matches[2]; $title = $Matches[3]
    $deps = @(); if ($title -match '\(dep:\s*([^)]*)\)') { $deps = $Matches[1] -split '[,\s]+' | Where-Object { $_ } }
    $tasks += [pscustomobject]@{ Line=$i; Done=$isDone; Id=$taskId; Title=($title -replace '\s*\((dep|hecho):[^)]*\)','').Trim(); Deps=$deps; Phase=$phase }
  }
}
if (-not $tasks) { throw "El plan no tiene tareas con el formato '- [ ] <id> <título>': $plan" }

# --- Marcar / desmarcar ---
if ($Action -in 'done','undo') {
  if (-not $Id) { throw "Falta -Id (por ejemplo -Id 2.3)" }
  $t = $tasks | Where-Object { $_.Id -eq $Id }
  if (-not $t) { throw "No existe la tarea $Id en el plan" }
  $l = $lines[$t.Line]
  if ($Action -eq 'done') {
    if ($t.Done) { Write-Output "La tarea $Id ya estaba hecha."; return }
    $l = $l -replace '\[ \]','[x]'
    $l = $l.TrimEnd() + " (hecho: $(Get-Date -Format 'yyyy-MM-dd'))"
  } else {
    if (-not $t.Done) { Write-Output "La tarea $Id ya estaba pendiente."; return }
    $l = $l -replace '\[x\]','[ ]' -replace '\s*\(hecho:[^)]*\)',''
  }
  $lines[$t.Line] = $l
  $stamp = "actualizado: $(Get-Date -Format 'yyyy-MM-dd')"
  for ($i = 0; $i -lt [Math]::Min(12, $lines.Count); $i++) { if ($lines[$i] -match '^actualizado:') { $lines[$i] = $stamp } }
  [IO.File]::WriteAllText($plan, (($lines -join "`r`n") + "`r`n"), $utf8)
  Write-Output ("{0} {1}: {2}" -f $(if ($Action -eq 'done') {'Hecha'} else {'Reabierta'}), $Id, $t.Title)
  $tasks = $tasks | ForEach-Object { if ($_.Id -eq $Id) { $_.Done = ($Action -eq 'done') }; $_ }
}

# --- Cálculo de estado ---
$doneIds = @{}; $tasks | Where-Object Done | ForEach-Object { $doneIds[$_.Id] = $true }
$pending = @($tasks | Where-Object { -not $_.Done })
$ready   = @($pending | Where-Object { @($_.Deps | Where-Object { -not $doneIds[$_] }).Count -eq 0 })
$blocked = @($pending | Where-Object { @($_.Deps | Where-Object { -not $doneIds[$_] }).Count -gt 0 })
$total = $tasks.Count; $hechas = $total - $pending.Count
$pct = [Math]::Round(100 * $hechas / $total)

if ($Action -eq 'next') {
  if (-not $ready) { Write-Output "No hay tareas pendientes con dependencias cumplidas."; return }
  $ready | Select-Object -First 5 | ForEach-Object { "  [ ] {0}  {1}  ({2})" -f $_.Id, $_.Title, $_.Phase }
  return
}

$updated = ($lines | Select-String '^actualizado:\s*(.+)$' | Select-Object -First 1)
$updatedTxt = if ($updated) { $updated.Matches[0].Groups[1].Value } else { 'desconocido' }
$bar = ('#' * [Math]::Round($pct / 5)).PadRight(20, '-')
Write-Output "WBS: $slug   [$bar] $pct%  ($hechas/$total tareas)"
Write-Output "Plan: $plan"
Write-Output "Actualizado: $updatedTxt"
Write-Output ""
Write-Output "Por fase:"
$tasks | Group-Object Phase | ForEach-Object {
  $d = @($_.Group | Where-Object Done).Count
  $mark = if ($d -eq $_.Count) { 'OK' } elseif ($d -gt 0) { '..' } else { '  ' }
  "  {0} {1}  {2}/{3}" -f $mark, $_.Name, $d, $_.Count
}
Write-Output ""
if ($pending.Count -eq 0) { Write-Output "Proyecto completo: todas las tareas están hechas."; return }
Write-Output "Siguientes (listas para trabajar):"
$ready | Select-Object -First 5 | ForEach-Object { "  [ ] {0}  {1}" -f $_.Id, $_.Title }
if ($ready.Count -gt 5) { "  ... y $($ready.Count - 5) más" }
if ($blocked.Count) {
  Write-Output ""
  Write-Output "Bloqueadas por dependencias: $($blocked.Count)"
  $blocked | Select-Object -First 3 | ForEach-Object {
    $faltan = ($_.Deps | Where-Object { -not $doneIds[$_] }) -join ', '
    "  {0}  {1}  (espera: {2})" -f $_.Id, $_.Title, $faltan
  }
}
