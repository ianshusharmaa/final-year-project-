@echo off
echo ========================================
echo    Society Hub - Project Setup
echo ========================================
echo.

REM Change to backend directory
echo Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Error installing backend dependencies
    pause
    exit /b 1
)

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the project, run these commands in separate terminals:
echo.
echo Terminal 1 (Backend - Port 5000):
echo   cd backend
echo   npm start
echo.
echo Terminal 2 (Admin Panel - Port 5173):
echo   cd admin-panel
echo   python -m http.server 5173
echo.
echo Terminal 3 (Resident Panel - Port 5174):
echo   cd resident-panel
echo   python -m http.server 5174
echo.
echo Then access:
echo   - Admin Panel: http://localhost:5173
echo   - Resident Panel: http://localhost:5174
echo.
pause
