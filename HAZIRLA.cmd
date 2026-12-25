@echo off
title PIM Setup
cd /d "%~dp0"
if not exist hisse0 goto bad
echo Fayl hazirlanir, gozleyin...
copy /b hisse0+hisse1+hisse2+hisse3+hisse4+hisse5 PIM-Setup.exe >nul
if errorlevel 1 goto bad
certutil -hashfile PIM-Setup.exe SHA256 | findstr /i /c:"dedeee1b0ef5b3b86d88dc8de81058ce5eaa65e5ac14e27bc64745ebac6248ab" >nul
if errorlevel 1 goto bad
del hisse0 hisse1 hisse2 hisse3 hisse4 hisse5
echo.
echo HAZIRDIR. PIM-Setup.exe bu qovluqdadir.
pause
exit /b 0
:bad
echo.
echo ALINMADI. Bu pencerenin seklini Claude-a gonderin.
pause
exit /b 1
