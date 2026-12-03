@echo off
title Auto Trainer - URL publica
cd /d "%~dp0"

echo.
echo   ==========================================================
echo    AUTO TRAINER - BETA - URL PUBLICA
echo   ==========================================================
echo.

start "Auto Trainer servidor" powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0servidor.ps1" -Puerto 8080
timeout /t 3 /nobreak >nul

echo   Creando el tunel publico (necesitas internet)...
echo   Copia el enlace https://.... que aparece abajo.
echo   Mientras esta ventana siga abierta, cualquiera puede entrar
echo   desde el movil o desde otra red. La camara en vivo funciona
echo   porque el enlace es HTTPS.
echo.

ssh -T -o StrictHostKeyChecking=no -o UserKnownHostsFile=NUL -o ServerAliveInterval=30 -R 80:localhost:8080 nokey@localhost.run

echo.
echo   El tunel se cerro. Pulsa una tecla para salir.
pause >nul
