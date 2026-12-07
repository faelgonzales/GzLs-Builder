@echo off
title GzLs Builder - Build
color 0A

echo.
echo  ███████╗██╗   ██╗███████╗██╗███╗   ██╗ ██████╗ ██████╗ ██╗  ██╗
echo  ██╔════╝██║   ██║██╔════╝██║████╗  ██║██╔════╝ ██╔══██╗╚██╗██╔╝
echo  █████╗  ██║   ██║█████╗  ██║██╔██╗ ██║██║  ███╗██████╔╝ ╚███╔╝
echo  ██╔══╝  ╚██╗ ██╔╝██╔══╝  ██║██║╚██╗██║██║   ██║██╔══██╗ ██╔██╗
echo  ██║     ╚████╔╝ ███████╗██║██║ ╚████║╚██████╔╝██║  ██║██╔╝ ██╗
echo  ╚═╝      ╚═══╝  ╚══════╝╚═╝╚═╝  ╚═══╝ ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝
echo.

echo Verificando Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    color 0C
    echo [ERRO] Node.js nao esta instalado!
    echo Instale em: https://nodejs.org
    timeout /t 5 >nul
    exit /b 1
)

echo.
echo Instalando dependencias...
npm install --ignore-scripts
if %errorlevel% neq 0 (
    color 0C
    echo [ERRO] Falha ao instalar
    timeout /t 5 >nul
    exit /b 1
)

echo.
echo Gerando instalador Windows...
npx electron-builder --win
if %errorlevel% neq 0 (
    color 0C
    echo [ERRO] Falha no build
    timeout /t 5 >nul
    exit /b 1
)

color 0A
echo.
echo [OK] Instalador gerado em dist/
echo Abra dist/GzLs+Builder+Setup.exe para instalar
timeout /t 5 >nul