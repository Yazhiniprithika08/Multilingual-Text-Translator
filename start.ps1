# VoxDial Startup Script

Write-Host "Starting VoxDial System..." -ForegroundColor Green

# 1. Server Setup
Write-Host "Setting up Server..." -ForegroundColor Yellow
cd server
if (!(Test-Path "node_modules")) {
    Write-Host "Installing Server Dependencies..."
    npm install
}
# Check for .env
if (!(Test-Path ".env")) {
    Write-Host "WARNING: .env file missing in server/. Please create it with DB credentials!" -ForegroundColor Red
}

# Start Server in background
Write-Host "Starting Server..." -ForegroundColor Cyan
Start-Process -FilePath "npm" -ArgumentList "start" -WindowStyle Minimized
cd ..

# 2. Client Setup
Write-Host "Setting up Client..." -ForegroundColor Yellow
cd client
if (!(Test-Path "node_modules")) {
    Write-Host "Installing Client Dependencies..."
    npm install
}

# Start Client
Write-Host "Starting Client..." -ForegroundColor Cyan
Write-Host "The browser should open shortly. If you see a blank screen, check the console (F12)." -ForegroundColor Magenta
npm run dev
