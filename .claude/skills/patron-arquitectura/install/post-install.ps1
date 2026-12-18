<#
.SYNOPSIS
  Crea el atajo /arq en el proyecto (.claude/commands/arq.md) para invocar la skill patron-arquitectura.
  Idempotente. No sobrescribe un /arq que no haya creado esta skill.
#>
param([Parameter(Mandatory)][string]$Project)
$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$marker = '<!-- creado-por: patron-arquitectura -->'
$path = Join-Path $Project '.claude\commands\arq.md'

$content = @"
---
description: Analiza el proyecto y recomienda un patrón de arquitectura (skill patron-arquitectura)
argument-hint: [ruta o indicaciones opcionales]
---
$marker
Usa la skill ``patron-arquitectura`` sobre este proyecto y sigue todas sus fases y compuertas: no modifiques nada antes de mi aprobación.

Indicaciones adicionales del usuario (pueden estar vacías): `$ARGUMENTS
"@

if (Test-Path $path) {
  $current = [IO.File]::ReadAllText($path)
  if ($current -notmatch [regex]::Escape($marker)) {
    Write-Warning "  Ya existe un /arq propio del proyecto en $path. No se modifica; invoca la skill con /patron-arquitectura."
    return
  }
  if ($current -eq $content) { Write-Host "  /arq: ya estaba al día"; return }
}
New-Item -ItemType Directory -Force (Split-Path $path) | Out-Null
[IO.File]::WriteAllText($path, $content, $utf8)
Write-Host "  /arq: comando creado en .claude/commands/arq.md"
