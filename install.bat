@echo off
:: Включаем поддержку кириллицы
chcp 1251 >nul
title Установка AQUA-GLIDE
color 0b

echo ==========================================
echo    Установка проекта AQUA-GLIDE
echo ==========================================
echo.
echo Проверяем наличие Node.js на компьютере...

node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo [!] Node.js не найден. Начинаем скачивание и установку...
    echo [!] Во время установки может появиться окно Windows с просьбой разрешить установку - нажмите "Да".
    
    :: Скачиваем установщик с официального сайта
    curl -# -o node_setup.msi https://nodejs.org/dist/v20.11.1/node-v20.11.1-x64.msi
    
    :: Запускаем установку в пассивном режиме (показывает только полосу загрузки, без нажатий "Далее")
    msiexec.exe /i node_setup.msi /passive /norestart
    
    :: Удаляем инсталлятор после установки
    del node_setup.msi
    
    echo.
    echo [+] Node.js успешно установлен!
) else (
    echo [+] Node.js уже установлен.
)

echo.
echo Скачиваем зависимости проекта (node_modules)...
echo Пожалуйста, подождите...

:: Запускаем npm install. Если Node был установлен только что, PATH в этом окне еще не обновился.
:: Поэтому используем прямой путь, либо обычную команду npm.
if exist "C:\Program Files\nodejs\npm.cmd" (
    call "C:\Program Files\nodejs\npm.cmd" install
) else (
    call npm install
)

echo.
echo ==========================================
echo УСТАНОВКА ПОЛНОСТЬЮ ЗАВЕРШЕНА!
echo Теперь вы можете закрыть это окно и запускать start.bat
echo ==========================================
pause
