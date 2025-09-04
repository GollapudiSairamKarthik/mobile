@echo off
echo Testing Customer Management Backend API...
echo.

echo Starting backend server on port 3001...
start "Backend Server" cmd /k "npm run dev"

echo Waiting for server to start...
timeout /t 5

echo.
echo Testing API endpoints...
node test-api.js

echo.
echo You can also test manually:
echo curl http://localhost:3001/health
echo curl http://localhost:3001/api/customers
echo.
pause
