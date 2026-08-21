@echo off
chcp 1251 >nul
title AQUA-GLIDE

echo Запускаем сайт AQUA-GLIDE...
echo.

if exist node_modules\ goto :ready

echo [!] Ошибка: компоненты сайта не установлены!
echo Сначала запустите файл install.bat
echo.
pause
exit

:ready
npm run dev

pause