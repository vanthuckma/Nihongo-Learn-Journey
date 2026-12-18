@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Please install Node.js first.
 pause
 exit /b 1
)
start "Nihongo Pro Journey" cmd /k "node tools\serve.cjs"
timeout /t 2 /nobreak >nul
start "" http://localhost:8080
