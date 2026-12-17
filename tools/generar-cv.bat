@echo off
REM Genera assets\docs\CV-Ignacio-Quijano.pdf a partir de cv.html y data.js
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0generar-cv.ps1"
echo.
pause
