@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1 || (echo Install Node.js 22 or newer first. & pause & exit /b 1)
call npm install
if errorlevel 1 goto fail
call npm run android:debug
if errorlevel 1 goto fail
echo Build complete: builds\Forzaro-5.6-debug.apk
pause
exit /b 0
:fail
echo Build failed. Copy the error above for troubleshooting.
pause
exit /b 1
