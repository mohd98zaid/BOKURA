@echo off
setlocal EnableExtensions

cd /d "%~dp0"

echo ==================================================
echo   BOKURA Accounting ^& Bookkeeping L.L.C - Launcher
echo ==================================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Node.js was not found in PATH. Please install Node.js 20+ and try again.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo [INFO] Installing workspace dependencies...
  where pnpm >nul 2>&1
  if errorlevel 1 (
    call npx.cmd --yes pnpm@9.15.9 install --frozen-lockfile
  ) else (
    call pnpm install --frozen-lockfile
  )
  if errorlevel 1 (
    echo [ERROR] Dependency installation failed.
    pause
    exit /b 1
  )
)

if not exist "artifacts\api-server\dist\index.mjs" (
  echo [INFO] Building API server...
  pushd "artifacts\api-server"
  call node ./build.mjs
  if errorlevel 1 (
    popd
    echo [ERROR] API server build failed.
    pause
    exit /b 1
  )
  popd
)

set "API_PORT=3001"
set "WEB_PORT=3000"

echo [INFO] Starting API server on http://localhost:%API_PORT% ...
set "PORT=%API_PORT%"
set "NODE_ENV=development"
start "BOKURA API Server (%API_PORT%)" /D "%~dp0artifacts\api-server" cmd /k node --enable-source-maps ./dist/index.mjs

timeout /t 2 /nobreak >nul

echo [INFO] Starting Web Frontend on http://localhost:%WEB_PORT% ...
echo [INFO] Press Ctrl+C in this window to stop the frontend server.
echo.

start "" "http://localhost:%WEB_PORT%/"

cd /d "%~dp0artifacts\bokura-landing"
set "PORT=%WEB_PORT%"
set "BASE_PATH=/"
set "API_PROXY_TARGET=http://localhost:%API_PORT%"
call "node_modules\.bin\vite.cmd" --config vite.config.ts --host 0.0.0.0

endlocal
