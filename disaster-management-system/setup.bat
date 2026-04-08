@echo off
REM Disaster Management System - Quick Start Script
REM This script helps you setup the project quickly

echo.
echo ====================================
echo Disaster Management System Setup
echo ====================================
echo.

REM Check Node.js
echo [1/5] Checking Node.js...
node -v > nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js not found! Please install Node.js first.
    echo Download from: https://nodejs.org
    pause
    exit /b
) else (
    echo OK: Node.js found
    node -v
)

echo.

REM Check MySQL
echo [2/5] Checking MySQL...
mysql -v > nul 2>&1
if errorlevel 1 (
    echo WARNING: MySQL not found! Make sure MySQL is installed.
    echo Download from: https://dev.mysql.com/downloads/mysql/
) else (
    echo OK: MySQL found
    mysql -v
)

echo.

REM Setup Backend
echo [3/5] Setting up Backend...
cd backend
echo Installing backend dependencies...
call npm install > nul 2>&1

if not exist .env (
    echo Creating .env file...
    (
        echo PORT=5000
        echo DB_HOST=localhost
        echo DB_USER=root
        echo DB_PASSWORD=
        echo DB_NAME=disaster_management
        echo JWT_SECRET=your_secret_key_change_this
        echo NODE_ENV=development
    ) > .env
    echo .env file created! Please edit it with your MySQL password.
)

cd ..

echo.

REM Setup Frontend
echo [4/5] Setting up Frontend...
cd frontend
echo Installing frontend dependencies...
call npm install > nul 2>&1
cd ..

echo.

REM Database Setup
echo [5/5] Database Setup Instructions
echo ====================================
echo.
echo To create tables, run in PowerShell:
echo.
echo   cd backend
echo   mysql -u root -p < ..\database\schema.sql
echo.
echo To add sample data, run:
echo.
echo   mysql -u root -p < ..\database\sample_data.sql
echo.
echo.

REM Start services
echo ====================================
echo Setup Complete!
echo ====================================
echo.
echo To start the application:
echo.
echo Terminal 1 (Backend):
echo   cd backend
echo   npm run dev
echo.
echo Terminal 2 (Frontend):
echo   cd frontend
echo   npm start
echo.
echo Then visit: http://localhost:3000
echo.

pause
