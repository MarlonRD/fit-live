@echo off
title Auto Trainer - BETA
cd /d "%~dp0"

echo.
echo   ==========================================
echo    AUTO TRAINER - BETA
echo    Iniciando el servidor local...
echo   ==========================================
echo.

start "Auto Trainer servidor" powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0servidor.ps1" -Puerto 8080
timeout /t 3 /nobreak >nul

start "" "http://localhost:8080"

echo.
echo   PC    : http://localhost:8080
echo   MOVIL : http://LA-IP-QUE-MUESTRA-EL-SERVIDOR:8080
echo           (el telefono debe estar en la misma red Wi-Fi)
echo.
echo   Para una URL publica HTTPS usa:  publicar.bat
echo   Cierra la ventana "Auto Trainer servidor" para detenerlo.
echo.
timeout /t 8 >nul
