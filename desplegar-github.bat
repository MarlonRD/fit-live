@echo off
title Auto Trainer - subir a GitHub
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0desplegar-github.ps1"
pause
