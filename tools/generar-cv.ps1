# =====================================================================
#  generar-cv.ps1 — Convierte cv.html en assets/docs/CV-Ignacio-Quijano.pdf
#  Usa Microsoft Edge o Google Chrome en modo "headless" (sin ventana).
#  Uso: doble clic en tools\generar-cv.bat  (o ejecutar este script)
# =====================================================================
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$html = Join-Path $root "cv.html"
$out  = Join-Path $root "assets\docs\CV-Ignacio-Quijano.pdf"

# Buscar un navegador compatible
$candidatos = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "$env:LocalAppData\Google\Chrome\Application\chrome.exe"
)
$browser = $candidatos | Where-Object { $_ -and (Test-Path $_) } | Select-Object -First 1
if (-not $browser) {
  Write-Host "No se encontró Edge ni Chrome. Abrí cv.html y usá Imprimir > Guardar como PDF." -ForegroundColor Red
  exit 1
}

$url = ([System.Uri]$html).AbsoluteUri
New-Item -ItemType Directory -Force (Split-Path $out) | Out-Null
if (Test-Path $out) { Remove-Item $out -Force }

Write-Host "Generando PDF con $(Split-Path -Leaf $browser)..."
$tmpProfile = Join-Path $env:TEMP "cv-pdf-profile"
$argList = @(
  "--headless=new", "--disable-gpu", "--no-first-run",
  "--user-data-dir=`"$tmpProfile`"",
  "--no-pdf-header-footer", "--print-to-pdf-no-header",
  "--virtual-time-budget=8000",
  "--print-to-pdf=`"$out`"",
  "`"$url`""
)
$p = Start-Process -FilePath $browser -ArgumentList $argList -Wait -PassThru -WindowStyle Hidden

if (Test-Path $out) {
  $kb = [math]::Round((Get-Item $out).Length / 1KB)
  Write-Host "Listo: $out ($kb KB)" -ForegroundColor Green
} else {
  Write-Host "No se pudo generar el PDF (código $($p.ExitCode))." -ForegroundColor Red
  exit 1
}
