# Auto Trainer - despliegue en GitHub Pages
# Crea el repositorio, sube la beta y activa la URL publica.
# El token NUNCA sale de este PC: se pide aqui y se usa una sola vez.
# Archivo en ASCII a proposito (Windows PowerShell 5.1).

param(
  [string]$Usuario = "",
  [string]$Repo = "auto-trainer-beta",
  [string]$Token = ""
)

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$raiz = $PSScriptRoot
Set-Location $raiz

Write-Host ""
Write-Host "  ===============================================" -ForegroundColor DarkGray
Write-Host "   AUTO TRAINER - subir a GitHub Pages" -ForegroundColor Green
Write-Host "  ===============================================" -ForegroundColor DarkGray
Write-Host ""

# --- 1. Usuario y token ---
if (-not $Usuario) { $Usuario = (Read-Host "  Tu usuario de GitHub (ej. MarlonRD)").Trim() }

if (-not $Token) {
  Write-Host "  Crea un token en: https://github.com/settings/tokens" -ForegroundColor Cyan
  Write-Host "  New token (classic) -> marca el permiso 'repo' -> Generate."
  $seguro = Read-Host "  Pega el token (no se vera en pantalla)" -AsSecureString
  $puntero = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($seguro)
  try { $Token = [Runtime.InteropServices.Marshal]::PtrToStringAuto($puntero) }
  finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($puntero) }
}

$Token = $Token.Trim()
if (-not $Token) { Write-Host "  Sin token no puedo continuar." -ForegroundColor Red; Read-Host "  Enter para salir"; exit 1 }

$cabeceras = @{
  Authorization = "Bearer $Token"
  "User-Agent"  = "AutoTrainerBeta"
  Accept        = "application/vnd.github+json"
}

# --- 2. Comprobar el token ---
try {
  $yo = Invoke-RestMethod -Uri "https://api.github.com/user" -Headers $cabeceras -Method Get
} catch {
  Write-Host "  Token invalido o sin permiso 'repo'." -ForegroundColor Red
  Read-Host "  Enter para salir"
  exit 1
}
if ($Usuario -and $yo.login -ne $Usuario) {
  Write-Host "  El token pertenece a '$($yo.login)'; uso ese usuario." -ForegroundColor Yellow
}
$Usuario = $yo.login
Write-Host "  Cuenta: $Usuario" -ForegroundColor Green

# --- 3. Crear el repositorio si hace falta ---
$existe = $true
try { Invoke-RestMethod -Uri "https://api.github.com/repos/$Usuario/$Repo" -Headers $cabeceras -Method Get | Out-Null }
catch { $existe = $false }

if (-not $existe) {
  $cuerpo = @{ name = $Repo; description = "Auto Trainer beta - gym y nutricion"; private = $false } | ConvertTo-Json
  Invoke-RestMethod -Uri "https://api.github.com/user/repos" -Headers $cabeceras -Method Post -Body $cuerpo -ContentType "application/json" | Out-Null
  Write-Host "  Repositorio '$Repo' creado." -ForegroundColor Green
  Start-Sleep -Seconds 2
} else {
  Write-Host "  El repositorio '$Repo' ya existe: lo actualizo." -ForegroundColor Green
}

# --- 4. Commit local y push ---
if (-not (Test-Path (Join-Path $raiz ".git"))) {
  git init -b main | Out-Null
} else {
  git branch -M main 2>$null | Out-Null
}
Set-Content -Path (Join-Path $raiz ".nojekyll") -Value "" -Encoding ASCII -NoNewline

git add -A
git -c user.name="Auto Trainer" -c user.email="beta@autotrainer.local" commit -m "Auto Trainer beta v0.2" 2>$null | Out-Null

$urlPush = "https://${Usuario}:$Token@github.com/$Usuario/$Repo.git"
git -c http.sslBackend=openssl -c credential.helper= push $urlPush main --force
if ($LASTEXITCODE -ne 0) {
  Write-Host "  Fallo el push. Revisa que el token tenga permiso 'repo'." -ForegroundColor Red
  Read-Host "  Enter para salir"
  exit 1
}

git remote remove origin 2>$null | Out-Null
git remote add origin "https://github.com/$Usuario/$Repo.git"

# --- 5. Activar GitHub Pages ---
$paginas = @{ source = @{ branch = "main"; path = "/" } } | ConvertTo-Json
$activado = $false
try {
  Invoke-RestMethod -Uri "https://api.github.com/repos/$Usuario/$Repo/pages" -Headers $cabeceras -Method Post -Body $paginas -ContentType "application/json" | Out-Null
  $activado = $true
} catch {
  try {
    Invoke-RestMethod -Uri "https://api.github.com/repos/$Usuario/$Repo/pages" -Headers $cabeceras -Method Put -Body $paginas -ContentType "application/json" | Out-Null
    $activado = $true
  } catch { $activado = $false }
}

$enlace = "https://$($Usuario.ToLower()).github.io/$Repo/"
Write-Host ""
Write-Host "  Listo." -ForegroundColor Green
if ($activado) {
  Write-Host "  Tu URL publica (tarda 1-2 minutos en activarse):" -ForegroundColor Cyan
} else {
  Write-Host "  Subido, pero no pude activar Pages automaticamente." -ForegroundColor Yellow
  Write-Host "  Activalo en: https://github.com/$Usuario/$Repo/settings/pages" -ForegroundColor Yellow
  Write-Host "  Source: Deploy from a branch -> main -> / (root) -> Save" -ForegroundColor Yellow
  Write-Host "  Tu URL sera:" -ForegroundColor Cyan
}
Write-Host "  $enlace" -ForegroundColor Green
Write-Host ""
Write-Host "  Cuando la abras, prueba tambien la demo: ${enlace}?demo=1"
Write-Host ""
Read-Host "  Enter para terminar"
