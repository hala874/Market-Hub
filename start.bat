@echo off
echo ========================================
echo    Starting MarketHub E-Commerce
echo ========================================
echo.

echo Checking if dependencies are installed...
if not exist "backend\node_modules" (
    echo Backend dependencies not found. Installing...
    cd backend
    call npm install
    cd ..
)

if not exist "frontend\node_modules" (
    echo Frontend dependencies not found. Installing...
    cd frontend
    call npm install
    cd ..
)

if not exist "node_modules" (
    echo Root dependencies not found. Installing...
    call npm install
)

echo.
echo Starting both Frontend and Backend...
echo.
echo Backend will run on: http://localhost:5000
echo Frontend will run on: http://localhost:3000
echo.
echo Don't forget to:
echo 1. Ensure MongoDB is running
echo 2. Visit http://localhost:5000/api/seed to populate database
echo.
echo Press Ctrl+C to stop both servers
echo.

npm run dev