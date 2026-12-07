@echo off
title GzLs Builder - Dev Mode
color 0A

echo.
echo  ███████╗██╗   ██╗███████╗██╗███╗   ██╗ ██████╗ ██████╗ ██╗  ██╗
echo  ██╔════╝██║   ██║██╔════╝██║████╗  ██║██╔════╝ ██╔══██╗╚██╗██╔╝
echo  █████╗  ██║   ██║█████╗  ██║██╔██╗ ██║██║  ███╗██████╔╝ ╚███╔╝
echo  ██╔══╝  ╚██╗ ██╔╝██╔══╝  ██║██║╚██╗██║██║   ██║██╔══██╗ ██╔██╗
echo  ██║     ╚████╔╝ ███████╗██║██║ ╚████║╚██████╔╝██║  ██║██╔╝ ██╗
echo  ╚═╝      ╚═══╝  ╚══════╝╚═╝╚═╝  ╚═══╝ ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝
echo.

echo Iniciando modo desenvolvimento...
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

echo Abrindo GzLs Builder...
electron .

if %errorlevel% neq 0 (
    echo.
    echo [ERRO] O Electron fechou com erro!
    echo Verifique o log acima.
    pause
)
