@echo off
setlocal enabledelayedexpansion

set PORT=5000

echo ==========================================
echo Liberando porta %PORT%...
echo ==========================================

for /f "tokens=5" %%P in ('netstat -aon ^| findstr :%PORT%') do (
  if not "%%P"=="0" (
    echo Encerrando PID %%P na porta %PORT%...
    taskkill /F /PID %%P >nul 2>&1
  )
)

echo.
echo ==========================================
echo Iniciando aplicacao na porta %PORT%...
echo ==========================================

if exist package.json (
  call npm run dev -- -p %PORT%
) else (
  echo ERRO: package.json nao encontrado na pasta atual.
  echo Execute este .bat dentro da pasta do projeto.
  pause
  exit /b 1
)
