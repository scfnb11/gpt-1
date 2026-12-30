@echo off
setlocal
node.exe -e "process.exit(Number(process.versions.node.split('.')[0]) >= 22 ? 0 : 1)" 2>nul
if errorlevel 1 (
  echo Please install Node.js 22 or newer from https://nodejs.org/ and reopen start.cmd
  pause
  exit /b 1
)
node.exe "%~dp0check.cjs" stores
pause
