@echo off
echo Starting Customer Management System...
echo.

echo Installing dependencies...
call npm install

echo.
echo Starting backend server...
start "Backend Server" cmd /k "npm run dev"

echo.
echo Waiting for server to start...
timeout /t 3

echo.
echo Testing API endpoints...
node test-api.js

echo.
echo Backend is ready! You can now:
echo 1. Test API at http://localhost:3000
echo 2. View customers at http://localhost:3000/api/customers
echo 3. Check health at http://localhost:3000/health
echo.
echo For mobile app, run in another terminal:
echo cd mobile
echo npm install
echo ns run android
echo.
pause
