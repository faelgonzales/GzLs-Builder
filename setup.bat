@echo off
title GzLs Builder - Setup
color 0A

echo.
echo  ███████╗██╗   ██╗███████╗██╗███╗   ██╗ ██████╗ ██████╗ ██╗  ██╗
echo  ██╔════╝██║   ██║██╔════╝██║████╗  ██║██╔════╝ ██╔══██╗╚██╗██╔╝
echo  █████╗  ██║   ██║█████╗  ██║██╔██╗ ██║██║  ███╗██████╔╝ ╚███╔╝
echo  ██╔══╝  ╚██╗ ██╔╝██╔══╝  ██║██║╚██╗██║██║   ██║██╔══██╗ ██╔██╗
echo  ██║     ╚████╔╝ ███████╗██║██║ ╚████║╚██████╔╝██║  ██║██╔╝ ██╗
echo  ╚═╝      ╚═══╝  ╚══════╝╚═╝╚═╝  ╚═══╝ ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝
echo.
echo  Automatic SNES Game Creator
echo  ==============================
echo.

echo Verificando Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    color 0C
    echo [ERRO] Node.js nao esta instalado!
    echo.
    echo Instale Node.js 18+ em: https://nodejs.org
    echo Depois execute este setup novamente.
    timeout /t 10 >nul
    exit /b 1
)

echo Node.js encontrado:
node --version

echo.
echo Instalando dependencias...
npm install --ignore-scripts
if %errorlevel% neq 0 (
    color 0C
    echo [ERRO] Falha ao instalar dependencias
    timeout /t 5 >nul
    exit /b 1
)

color 0A
echo.
echo [OK] Dependencias instaladas com sucesso!
echo.
echo Para iniciar o GzLs Builder, execute: npm run dev
echo.
pause