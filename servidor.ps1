# Auto Trainer - servidor local para la beta
# Sirve esta carpeta por HTTP para abrirla en el PC y en el movil (misma Wi-Fi).
# Nota: archivo en ASCII a proposito (Windows PowerShell 5.1 lee los .ps1 como ANSI).

param(
  [int]$Puerto = 8080
)

$ErrorActionPreference = 'Stop'
$raiz = (Resolve-Path $PSScriptRoot).Path

$mimes = @{
  '.html' = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.svg'  = 'image/svg+xml'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.ico'  = 'image/x-icon'
  '.txt'  = 'text/plain; charset=utf-8'
  '.md'   = 'text/plain; charset=utf-8'
}

function Obtener-IpLocal {
  try {
    $udp = New-Object System.Net.Sockets.UdpClient
    $udp.Connect('8.8.8.8', 65530)
    $ip = $udp.Client.LocalEndPoint.Address.ToString()
    $udp.Close()
    if ($ip -and $ip -notlike '127.*') { return $ip }
  } catch { }
  try {
    $otra = (Get-NetIPAddress -AddressFamily IPv4 |
      Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' } |
      Sort-Object InterfaceMetric | Select-Object -First 1).IPAddress
    if ($otra) { return $otra }
  } catch { }
  return '127.0.0.1'
}

$escucha = $null
$puertoFinal = $Puerto
for ($p = $Puerto; $p -lt ($Puerto + 20); $p++) {
  try {
    $escucha = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Any, $p)
    $escucha.Start()
    $puertoFinal = $p
    break
  } catch {
    $escucha = $null
  }
}

if (-not $escucha) {
  Write-Host ""
  Write-Host "  No pude abrir un puerto libre entre $Puerto y $($Puerto + 19)." -ForegroundColor Red
  Write-Host "  Cierra la otra ventana que use el puerto o prueba: .\servidor.ps1 -Puerto 9090"
  Write-Host ""
  Read-Host "  Enter para salir"
  exit 1
}

$ip = Obtener-IpLocal
Write-Host ""
Write-Host "  ===============================================" -ForegroundColor DarkGray
Write-Host "   AUTO TRAINER - BETA - servidor local" -ForegroundColor Green
Write-Host "  ===============================================" -ForegroundColor DarkGray
Write-Host ""
Write-Host "   En este PC   :  http://localhost:$puertoFinal" -ForegroundColor Cyan
Write-Host "   En el movil  :  http://${ip}:$puertoFinal" -ForegroundColor Cyan
Write-Host "                   (el movil debe estar en la misma Wi-Fi)"
Write-Host ""
Write-Host "   La camara en vivo solo funciona en HTTPS o localhost."
Write-Host "   En el movil entra a la app y usa 'Subir foto'."
Write-Host ""
Write-Host "   Deten el servidor con Ctrl + C" -ForegroundColor Yellow
Write-Host ""

try {
  while ($true) {
    try {
      $cliente = $escucha.AcceptTcpClient()
      try {
        $cliente.ReceiveTimeout = 5000
        $cliente.SendTimeout = 5000
        $flujo = $cliente.GetStream()
        $buffer = New-Object byte[] 8192
        $texto = [System.Text.StringBuilder]::new()
        for ($i = 0; $i -lt 12; $i++) {
          $leido = $flujo.Read($buffer, 0, $buffer.Length)
          if ($leido -le 0) { break }
          [void]$texto.Append([System.Text.Encoding]::ASCII.GetString($buffer, 0, $leido))
          if ($texto.ToString().Contains("`r`n`r`n")) { break }
        }
        $peticion = $texto.ToString()
        if ([string]::IsNullOrWhiteSpace($peticion)) { continue }

        $primera = ($peticion -split "`r`n")[0]
        $partes = $primera -split ' '
        $metodo = if ($partes.Length -gt 0) { $partes[0] } else { 'GET' }
        $destino = if ($partes.Length -gt 1) { $partes[1] } else { '/' }

        $ruta = [System.Uri]::UnescapeDataString(($destino -split '\?')[0]).TrimStart('/')
        if ([string]::IsNullOrWhiteSpace($ruta)) { $ruta = 'index.html' }

        $contenido = $null
        $tipo = 'application/octet-stream'
        try {
          $completo = [System.IO.Path]::GetFullPath((Join-Path $raiz $ruta))
          if ($completo.StartsWith($raiz, [System.StringComparison]::OrdinalIgnoreCase) -and
              (Test-Path -LiteralPath $completo -PathType Leaf)) {
            $contenido = [System.IO.File]::ReadAllBytes($completo)
            $ext = [System.IO.Path]::GetExtension($completo).ToLowerInvariant()
            if ($mimes.ContainsKey($ext)) { $tipo = $mimes[$ext] }
          }
        } catch { $contenido = $null }

        if ($null -ne $contenido) {
          $cabecera = "HTTP/1.1 200 OK`r`nContent-Type: $tipo`r`nContent-Length: " + $contenido.Length + "`r`nCache-Control: no-store`r`nConnection: close`r`n`r`n"
        } else {
          $contenido = [System.Text.Encoding]::UTF8.GetBytes('404 - No encontrado')
          $cabecera = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: " + $contenido.Length + "`r`nConnection: close`r`n`r`n"
        }

        $bytesCabecera = [System.Text.Encoding]::ASCII.GetBytes($cabecera)
        $flujo.Write($bytesCabecera, 0, $bytesCabecera.Length)
        if ($metodo -ne 'HEAD') { $flujo.Write($contenido, 0, $contenido.Length) }
        $flujo.Flush()
      } catch {
        # conexion cortada por el navegador: siguiente peticion
      } finally {
        if ($cliente) { $cliente.Close() }
      }
    } catch {
      Start-Sleep -Milliseconds 120
    }
  }
} finally {
  if ($escucha) { $escucha.Stop() }
}
