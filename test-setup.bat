@echo off
echo ========================================
echo    Testing MarketHub Setup
echo ========================================
echo.

echo Checking Node.js version...
node --version
echo.

echo Checking npm version...
npm --version
echo.

echo Checking if backend dependencies are installed...
if exist "backend\node_modules" (
    echo ✓ Backend dependencies found
) else (
    echo ✗ Backend dependencies missing - run: cd backend && npm install
)

echo Checking if frontend dependencies are installed...
if exist "frontend\node_modules" (
    echo ✓ Frontend dependencies found
) else (
    echo ✗ Frontend dependencies missing - run: cd frontend && npm install
)

echo.
echo Checking backend configuration...
if exist "backend\.env" (
    echo ✓ Backend .env file found
    echo Environment variables:
    type backend\.env
) else (
    echo ✗ Backend .env file missing
)

echo.
echo Checking frontend configuration...
if exist "frontend\package.json" (
    echo ✓ Frontend package.json found
    findstr "proxy" frontend\package.json
) else (
    echo ✗ Frontend package.json missing
)

echo.
echo ========================================
echo    Setup Test Complete
echo ========================================
echo.
echo Next steps:
echo 1. Ensure MongoDB is running
echo 2. Run: start.bat (to start the application)
echo 3. Visit: http://localhost:5000/api/seed
echo 4. Open: http://localhost:3000
echo.
pause