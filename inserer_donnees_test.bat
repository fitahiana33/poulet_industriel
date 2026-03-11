@echo off
chcp 65001 > nul
echo.
echo ============================================
echo   INSERTION DONNEES DE TEST - ElevagePoulet
echo ============================================
echo.
echo Race : Borboneze (S0-S25)
echo Lot 1 : 500 poulets, 01/01/2026
echo Mortalite : 15 morts, 01/02/2026
echo Oeufs : 100 + 150
echo.
set /p confirm="Inserer les donnees ? (O/N) : "
if /i "%confirm%" neq "O" (
    echo Operation annulee.
    pause
    exit /b
)

echo.
echo Insertion en cours...

"C:\Program Files\Microsoft SQL Server\Client SDK\ODBC\180\Tools\Binn\SQLCMD.EXE" -S localhost -U sa -P Admin123! -C -i "%~dp0database\test_data.sql"

if %ERRORLEVEL% equ 0 (
    echo.
    echo [OK] Donnees inserees avec succes !
) else (
    echo.
    echo [ERREUR] Echec de l'insertion.
)

echo.
pause
