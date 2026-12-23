@echo off
rem Opens the course in your browser. Double-click this file on Windows.
cd /d "%~dp0"
if not exist "index.html" goto missing
if not exist "assets\app.js" goto missing
start "" "index.html"
exit /b 0

:missing
echo.
echo  The course files are not here.
echo  If you opened a ZIP file: right-click it, choose "Extract All",
echo  then double-click start.cmd in the new folder.
echo.
pause
exit /b 1
