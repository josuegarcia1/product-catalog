# Run from any directory in Windows PowerShell; no automatic commits or deployment.
param([Parameter(Mandatory=$true)][string]$AssetsZip)
$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')
function Run-Native {
 param([string]$Command,[string[]]$Arguments)
 & $Command @Arguments
 if ($LASTEXITCODE -ne 0) { throw "Falló: $Command $($Arguments -join ' ')" }
}
$zip = (Resolve-Path -LiteralPath $AssetsZip).Path
$branch = git branch --show-current
if ($LASTEXITCODE -ne 0 -or $branch -ne 'feat/p03-e05-initial') { throw 'Usa exclusivamente feat/p03-e05-initial.' }
if ((git status --porcelain)) { throw 'El árbol debe estar limpio antes de ejecutar la validación.' }
Run-Native 'node' @('scripts/preflight.mjs')
$temp = Join-Path ([System.IO.Path]::GetTempPath()) ('p03-assets-' + [guid]::NewGuid())
try {
 Expand-Archive -LiteralPath $zip -DestinationPath $temp
 Run-Native 'node' @('scripts/import-editorial-assets.mjs',$temp)
 Run-Native 'node' @('scripts/check-editorial-assets.mjs','--required')
 if (!(Test-Path 'package-lock.json')) { Run-Native 'npm.cmd' @('install','--package-lock-only','--ignore-scripts','--no-audit','--no-fund') }
 Run-Native 'npm.cmd' @('ci')
 Run-Native 'npm.cmd' @('audit','--omit=dev')
 Run-Native 'npm.cmd' @('run','lint')
 Run-Native 'npm.cmd' @('run','typecheck')
 Run-Native 'npm.cmd' @('test')
 Run-Native 'npm.cmd' @('run','build')
 Run-Native 'npx.cmd' @('playwright','install','chromium')
 Run-Native 'npm.cmd' @('run','test:e2e')
 Write-Host 'Validación finalizada. Revisa git status y conserva la evidencia. Sin commit, push ni despliegue automático.'
} finally { if(Test-Path $temp){Remove-Item -LiteralPath $temp -Recurse -Force} }
