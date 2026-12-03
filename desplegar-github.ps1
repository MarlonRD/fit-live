# Fit Live - despliegue en GitHub Pages
# Crea el repositorio, sube la beta y activa la URL publica.
# El token NUNCA sale de este PC: se pide aqui y se usa una sola vez.
# Archivo en ASCII a proposito (Windows PowerShell 5.1).

param(
  [string]$Usuario = "",
  [string]$Repo = "fit-live",
  [string]$Token = ""
)

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$raiz = $PSScriptRoot
Set-Location $raiz
$log = Join-Path $raiz "despliegue-log.txt"
Set-Content -Path $log -Value ("Fit Live - despliegue " + (Get-Date).ToString("s")) -Encoding UTF8

function Anotar($texto, $color) {
  if ($color) { Write-Host $texto -ForegroundColor $color } else { Write-Host $texto }
  Add-Content -Path $log -Value $texto
}

function Fallar($texto, $sugerencia) {
  Anotar ""
  Anotar ("  ERROR: " + $texto) Red
  if ($sugerencia) { Anotar ("  " + $sugerencia) Yellow }
  Anotar ("  Detalle guardado en: " + $log) Yellow
  Read-Host "  Enter para salir"
  exit 1
}

$cabeceras = @{
  Authorization = "Bearer $Token"
  "User-Agent"  = "FitLiveBeta"
  Accept        = "application/vnd.github+json"
}

Anotar ""
Anotar "  ===============================================" DarkGray
Anotar "   FIT LIVE - subir a GitHub Pages" Green
Anotar "  ===============================================" DarkGray
Anotar ""

# --- comprobaciones previas ---
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Fallar "No encuentro 'git' en este PC." "Instalalo desde https://git-scm.com/download/win y vuelve a intentar."
}

if (-not $Usuario) { $Usuario = (Read-Host "  Tu usuario de GitHub (ej. MarlonRD)").Trim() }

if (-not $Token) {
  Anotar "  Crea el token en: https://github.com/settings/tokens" Cyan
  Anotar "  Generate new token (classic) -> marca 'repo' -> Generate -> copia."
  Anotar ""
  $seguro = Read-Host "  Pega el token (no se vera en pantalla)" -AsSecureString
  $puntero = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($seguro)
  try { $Token = [Runtime.InteropServices.Marshal]::PtrToStringAuto($puntero) }
  finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($puntero) }
}

$Token = $Token.Trim()
if (-not $Token) { Fallar "No escribiste ningun token." "El script necesita un token con permiso 'repo'." }

# --- 1. validar token ---
Anotar "  [1/5] Validando el token..." DarkGray
$yo = $null
try {
  $yo = Invoke-RestMethod -Uri "https://api.github.com/user" -Headers $cabeceras -Method Get -TimeoutSec 30
} catch {
  $estado = ""
  if ($_.Exception.Response) { try { $estado = " (HTTP " + [int]$_.Exception.Response.StatusCode + ")" } catch { } }
  Fallar ("No pude validar el token" + $estado + ": " + $_.Exception.Message) "Suele ser token mal copiado, expirado o sin permiso 'repo'. Prueba a generar otro."
}

if (-not $yo -or -not $yo.login) { Fallar "GitHub no devolvio la cuenta." "Vuelve a generar el token." }
if ($Usuario -and $yo.login -ne $Usuario) {
  Anotar ("  Ojo: el token es de '" + $yo.login + "'. Uso esa cuenta.") Yellow
}
$Usuario = $yo.login
Anotar ("  Cuenta: " + $Usuario) Green

# --- 2. repo ---
Anotar "  [2/5] Comprobando el repositorio '$Repo'..." DarkGray
$existe = $true
try { $null = Invoke-RestMethod -Uri "https://api.github.com/repos/$Usuario/$Repo" -Headers $cabeceras -Method Get -TimeoutSec 30 }
catch { $existe = $false }

if (-not $existe) {
  try {
    $cuerpo = @{ name = $Repo; description = "Fit Live beta - gym y nutricion"; private = $false; has_issues = $true; auto_init = $false } | ConvertTo-Json
    $null = Invoke-RestMethod -Uri "https://api.github.com/user/repos" -Headers $cabeceras -Method Post -Body $cuerpo -ContentType "application/json" -TimeoutSec 30
    Anotar ("  Repositorio '" + $Repo + "' creado.") Green
  } catch {
    Fallar ("No pude crear el repositorio: " + $_.Exception.Message) "Revisa que el token tenga el permiso 'repo' (classic) o 'Contents: Read and write' (fine-grained)."
  }
  Start-Sleep -Seconds 2
} else {
  Anotar ("  El repositorio ya existe: lo actualizo.") Green
}

# --- 3. commit local ---
Anotar "  [3/5] Preparando los archivos..." DarkGray
if (-not (Test-Path (Join-Path $raiz ".git"))) {
  git init -b main 2>&1 | Out-Null
} else {
  git branch -M main 2>&1 | Out-Null
}
if (-not (Test-Path (Join-Path $raiz ".nojekyll"))) {
  Set-Content -Path (Join-Path $raiz ".nojekyll") -Value "" -Encoding ASCII -NoNewline
}
git add -A 2>&1 | Out-Null
git -c user.name="Fit Live" -c user.email="beta@fitlive.local" commit -m "Fit Live beta v0.2" 2>&1 | Out-Null

# --- 4. push ---
Anotar "  [4/5] Subiendo a GitHub..." DarkGray
$urlPush = "https://${Usuario}:$Token@github.com/$Usuario/$Repo.git"
$salida = git -c http.sslBackend=openssl -c credential.helper= push $urlPush main --force 2>&1 | Out-String
if ($LASTEXITCODE -ne 0) {
  Add-Content -Path $log -Value $salida
  Fallar ("Fallo el push: " + ($salida -replace "https://[^ ]*@", "https://***@").Trim()) "Si dice 403, al token le falta el permiso 'repo'. Si dice 404, el repositorio no se creo bien."
}
git remote remove origin 2>&1 | Out-Null
git remote add origin "https://github.com/$Usuario/$Repo.git"
Anotar "  Archivos subidos." Green

# --- 5. Pages ---
Anotar "  [5/5] Activando GitHub Pages..." DarkGray
$paginas = @{ source = @{ branch = "main"; path = "/" } } | ConvertTo-Json
$activado = $false
try {
  $null = Invoke-RestMethod -Uri "https://api.github.com/repos/$Usuario/$Repo/pages" -Headers $cabeceras -Method Post -Body $paginas -ContentType "application/json" -TimeoutSec 30
  $activado = $true
} catch {
  try {
    $null = Invoke-RestMethod -Uri "https://api.github.com/repos/$Usuario/$Repo/pages" -Headers $cabeceras -Method Put -Body $paginas -ContentType "application/json" -TimeoutSec 30
    $activado = $true
  } catch { $activado = $false }
}

$enlace = "https://$($Usuario.ToLower()).github.io/$Repo/"
Anotar ""
if ($activado) { Anotar "  Pages activado." Green }
else {
  Anotar "  Subido, pero no pude activar Pages automaticamente." Yellow
  Anotar ("  Activalo en: https://github.com/" + $Usuario + "/" + $Repo + "/settings/pages") Yellow
  Anotar "  Source: Deploy from a branch -> main -> / (root) -> Save" Yellow
}

# --- espera y comprobacion ---
Anotar ""
Anotar ("  URL publica: " + $enlace) Cyan
Anotar "  Esperando a que GitHub la publique (hasta 2 minutos)..."
$vivo = $false
for ($i = 1; $i -le 12; $i++) {
  Start-Sleep -Seconds 10
  try {
    $r = Invoke-WebRequest -Uri $enlace -UseBasicParsing -TimeoutSec 25 -Method Get
    if ($r.StatusCode -eq 200 -and $r.Content -match "Fit Live") {
      Anotar ("  LISTO: la pagina ya responde (intento " + $i + ").") Green
      $vivo = $true
      break
    }
  } catch { }
  Write-Host ("  ...intento " + $i + " de 12") -NoNewline
  Write-Host ""
}

if ($vivo) {
  Anotar ("  Abre: " + $enlace) Green
  Anotar ("  Demo: " + $enlace + "?demo=1") Green
} else {
  Anotar "  Todavia no responde. Suele tardar 1-2 min mas." Yellow
  Anotar ("  Mira el estado en: https://github.com/" + $Usuario + "/" + $Repo + "/actions") Yellow
}
Anotar ""
Read-Host "  Enter para terminar"
