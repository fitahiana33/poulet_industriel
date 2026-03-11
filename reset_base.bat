@echo off
chcp 65001 > nul
echo.
echo ============================================
echo   REINITIALISATION BASE - ElevagePoulet
echo ============================================
echo.
echo ATTENTION : Cette operation va supprimer
echo TOUTES les donnees de la base de donnees !
echo.
set /p confirm="Confirmer ? (O/N) : "
if /i "%confirm%" neq "O" (
    echo Operation annulee.
    pause
    exit /b
)

echo.
echo Reinitialisation en cours...

"C:\Program Files\Microsoft SQL Server\Client SDK\ODBC\180\Tools\Binn\SQLCMD.EXE" -S localhost -U sa -P Admin123! -C -i "%~dp0database\reset.sql"

if %ERRORLEVEL% equ 0 (
    echo.
    echo [OK] Base de donnees videe avec succes !
) else (
    echo.
    echo [ERREUR] Echec de la reinitialisation.
    echo Verifiez que SQL Server est demarré.
)

echo.
pause
