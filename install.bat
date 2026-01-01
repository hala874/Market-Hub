@echo off
echo ========================================
echo    MarketHub E-Commerce Installation
echo ========================================
echo.

echo Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Backend installation failed!
    pause
    exit /b 1
)
echo ✓ Backend dependencies installed successfully!
echo.

echo Installing Frontend Dependencies...
cd ../frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Frontend installation failed!
    pause
    exit /b 1
)
echo ✓ Frontend dependencies installed successfully!
echo.

echo Installing Root Dependencies (optional)...
cd ..
call npm install
echo ✓ Root dependencies installed successfully!
echo.

echo ========================================
echo    Installation Complete! 🎉
echo ========================================
echo.
echo Next steps:
echo 1. Make sure MongoDB is running locally
echo 2. Run: npm run dev (to start both frontend and backend)
echo 3. Visit: http://localhost:5000/api/seed (to populate database)
echo 4. Open: http://localhost:3000 (to view the website)
echo.
echo For detailed instructions, see SETUP_GUIDE.md
echo.
pause