# Disaster Management System - Setup Script (PowerShell)
# Run this in PowerShell to automatically setup your project

Write-Host "=====================================" -ForegroundColor Green
Write-Host "Disaster Management System Setup" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""

# Check Node.js
Write-Host "[1/5] Checking Node.js..." -ForegroundColor Yellow

$node_check = & { node -v } 2>$null

if ($LASTEXITCODE -eq 0) {
    Write-Host "OK: Node.js found" -ForegroundColor Green
    Write-Host $node_check
} else {
    Write-Host "ERROR: Node.js not found!" -ForegroundColor Red
    Write-Host "Please install Node.js from: https://nodejs.org" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Check MySQL
Write-Host "[2/5] Checking MySQL..." -ForegroundColor Yellow

$mysql_check = & { mysql -v } 2>$null

if ($LASTEXITCODE -eq 0) {
    Write-Host "OK: MySQL found" -ForegroundColor Green
} else {
    Write-Host "WARNING: MySQL CLI not found" -ForegroundColor Yellow
    Write-Host "Make sure MySQL is installed: https://dev.mysql.com/downloads/mysql/" -ForegroundColor Yellow
}

Write-Host ""

# Setup Backend
Write-Host "[3/5] Setting up Backend..." -ForegroundColor Yellow

Push-Location backend

if (Test-Path "package.json") {
    Write-Host "Installing backend dependencies..." -ForegroundColor Cyan
    npm install
    
    if (-not (Test-Path ".env")) {
        Write-Host "Creating .env file..." -ForegroundColor Cyan
        @"
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=disaster_management
JWT_SECRET=your_secret_key_change_this
NODE_ENV=development
"@ | Out-File -FilePath ".env" -Encoding UTF8
        Write-Host ".env created! Edit it with your MySQL password." -ForegroundColor Yellow
    }
}

Pop-Location

Write-Host ""

# Setup Frontend
Write-Host "[4/5] Setting up Frontend..." -ForegroundColor Yellow

Push-Location frontend

if (Test-Path "package.json") {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Cyan
    npm install
}

Pop-Location

Write-Host ""

# Summary
Write-Host "=====================================" -ForegroundColor Green
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""

Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host ""

Write-Host "1. Setup Database:" -ForegroundColor Cyan
Write-Host "   cd backend"
Write-Host "   mysql -u root -p < ..\database\schema.sql"
Write-Host "   mysql -u root -p < ..\database\sample_data.sql"
Write-Host ""

Write-Host "2. Start Backend (Terminal 1):" -ForegroundColor Cyan
Write-Host "   cd backend"
Write-Host "   npm run dev"
Write-Host ""

Write-Host "3. Start Frontend (Terminal 2):" -ForegroundColor Cyan
Write-Host "   cd frontend"
Write-Host "   npm start"
Write-Host ""

Write-Host "4. Open Browser:" -ForegroundColor Cyan
Write-Host "   http://localhost:3000"
Write-Host ""

Write-Host "For detailed instructions, see docs/START_HERE.md" -ForegroundColor Magenta
Write-Host ""
