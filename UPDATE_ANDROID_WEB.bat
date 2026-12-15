@echo off
setlocal
cd /d "%~dp0"
if not exist "android\gradlew.bat" (echo Existing Android project not found. Put this file and the new index.html in the same Forzaro folder as your android folder. & pause & exit /b 1)
if not exist "node_modules\@capacitor\cli\bin\capacitor" (echo Existing Capacitor dependencies not found. Use your working Forzaro project folder. & pause & exit /b 1)
node scripts\prepare-web.mjs
if errorlevel 1 goto fail
node node_modules\@capacitor\cli\bin\capacitor copy android
if errorlevel 1 goto fail
echo Updated Android web assets. Open your existing Android project in Android Studio and click Run using your configured Java 21 JDK.
pause
exit /b 0
:fail
echo Update failed. Copy the error above.
pause
exit /b 1
