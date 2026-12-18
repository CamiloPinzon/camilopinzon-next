<#
.SYNOPSIS
  Hook de selector-modelo. Eventos:
    Stop    al cerrar cada turno anota el esfuerzo real observado (el sistema solo lo informa en eventos de herramienta y Stop).
    Prompt  en cada mensaje del usuario entrega a Claude ese dato y el recordatorio de aplicar la skill.
  Nunca debe romper la sesión: ante cualquier fallo sale en silencio con código 0.
#>
param([Parameter(Mandatory)][ValidateSet('Prompt','Stop')][string]$Event)
try {
  $utf8 = New-Object System.Text.UTF8Encoding($false)
  try { [Console]::InputEncoding = $utf8; [Console]::OutputEncoding = $utf8 } catch {}
  $raw = [Console]::In.ReadToEnd().TrimStart([char]0xFEFF)
  if (-not $raw) { exit 0 }
  $in = $raw | ConvertFrom-Json
  $dir = Join-Path $env:LOCALAPPDATA 'claude-selector-modelo'
  $session = ([string]$in.session_id) -replace '[^A-Za-z0-9-]',''
  $cwd = if ($in.cwd) { [string]$in.cwd } else { (Get-Location).Path }
  $sha = [Security.Cryptography.SHA1]::Create()
  $proj = (($sha.ComputeHash([Text.Encoding]::UTF8.GetBytes($cwd.ToLower())) | ForEach-Object { $_.ToString('x2') }) -join '').Substring(0,8)
  $fSession = Join-Path $dir "sesion-$session.txt"
  $fProject = Join-Path $dir "proyecto-$proj.txt"

  if ($Event -eq 'Stop') {
    $lvl = [string]$in.effort.level
    if (-not $lvl) { exit 0 }
    New-Item -ItemType Directory -Force $dir | Out-Null
    [IO.File]::WriteAllText($fSession, $lvl, $utf8)
    [IO.File]::WriteAllText($fProject, $lvl, $utf8)
    # limpieza de sesiones viejas (más de 7 días)
    Get-ChildItem $dir -Filter 'sesion-*.txt' -ErrorAction SilentlyContinue | Where-Object { $_.LastWriteTime -lt (Get-Date).AddDays(-7) } | Remove-Item -Force -ErrorAction SilentlyContinue
    exit 0
  }

  # Event = Prompt
  $base = "Recordatorio selector-modelo: si este mensaje inicia una tarea nueva o cambia el alcance, aplica la skill selector-modelo antes de actuar; si es seguimiento de la misma tarea, no la repitas."
  if (Test-Path $fSession) {
    $lvl = ([IO.File]::ReadAllText($fSession, $utf8)).Trim()
    $dato = "Dato del sistema (selector-modelo): esfuerzo actual de la sesión = $lvl (observado al cerrar el turno anterior). Úsalo como esfuerzo actual y no preguntes por él, salvo que el usuario diga que lo cambió."
  } elseif (Test-Path $fProject) {
    $lvl = ([IO.File]::ReadAllText($fProject, $utf8)).Trim()
    $dato = "Dato del sistema (selector-modelo): en esta sesión aún no se ha observado el esfuerzo. La última sesión de este proyecto terminó en esfuerzo ${lvl}. Antes de empezar, pregunta confirmando ese valor (por ejemplo: ¿sigues en ${lvl}?)."
  } else {
    $dato = "Dato del sistema (selector-modelo): el esfuerzo actual es desconocido (sin observaciones previas en este proyecto). Antes de empezar, pregunta cuál es."
  }
  @{ hookSpecificOutput = @{ hookEventName = 'UserPromptSubmit'; additionalContext = "$base $dato" } } | ConvertTo-Json -Depth 5 -Compress
  exit 0
} catch {
  try { Add-Content -Path (Join-Path $env:TEMP 'selector-modelo-hook.log') -Value ("{0} {1} linea {2}: {3}" -f (Get-Date -Format s), $Event, $_.InvocationInfo.ScriptLineNumber, $_.Exception.Message) } catch {}
  exit 0
}
