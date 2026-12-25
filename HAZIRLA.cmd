@echo off
title PIM Setup
cd /d "%~dp0"
if not exist hisse0 goto bad
echo Fayl hazirlanir, gozleyin...
copy /b hisse0+hisse1+hisse2+hisse3+hisse4+hisse5 PIM-Setup.exe >nul
if errorlevel 1 goto bad
certutil -hashfile PIM-Setup.exe SHA256 | findstr /i /c:"84d8e5bca3b08d684df416c607d39ee41571f3b7c6922a686de729f9f15f9236" >nul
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
