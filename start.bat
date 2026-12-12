@echo off
setlocal enabledelayedexpansion
cd /d "%~dp0"

set "PORT=5173"

rem Locate Node.js: PATH -> common install dirs -> portable dir under the user profile
set "NODE="
for /f "delims=" %%i in ('where node 2^>nul') do if not defined NODE set "NODE=%%i"
if not defined NODE if exist "%ProgramFiles%\nodejs\node.exe" set "NODE=%ProgramFiles%\nodejs\node.exe"
if not defined NODE if exist "%ProgramFiles(x86)%\nodejs\node.exe" set "NODE=%ProgramFiles(x86)%\nodejs\node.exe"
if not defined NODE if exist "%LOCALAPPDATA%\Programs\nodejs\node.exe" set "NODE=%LOCALAPPDATA%\Programs\nodejs\node.exe"
if not defined NODE for /d %%d in ("%USERPROFILE%\.local\node-v*-win-x64") do if not defined NODE if exist "%%d\node.exe" set "NODE=%%d\node.exe"
if defined NODE for %%i in ("%NODE%") do set "PATH=%%~dpi;%PATH%"

if not exist "dist\stellar.js" (
  if not defined NODE (
    echo [STELLAR] dist\stellar.js is missing and Node.js was not found.
    echo [STELLAR] Please install Node.js 18 or newer: https://nodejs.org/
    pause
    exit /b 1
  )
  echo [STELLAR] Build output not found. Installing dependencies and building...
  call npm install
  if errorlevel 1 (
    echo [STELLAR] npm install failed.
    pause
    exit /b 1
  )
  call npm run build
  if errorlevel 1 (
    echo [STELLAR] Build failed.
    pause
    exit /b 1
  )
)

if not defined NODE (
  echo [STELLAR] Node.js not found. Opening index.html directly, no server needed.
  start "" "%~dp0index.html"
  exit /b 0
)

echo [STELLAR] Starting local server at http://127.0.0.1:%PORT%/ - your browser will open automatically.
echo [STELLAR] Keep this window open. Press Ctrl+C to stop.
node tools\serve.mjs %PORT% --open
endlocal
