# Build frontend and start backend for public sharing
# Run: .\go-public.ps1
# Then in another terminal: ngrok http 5000

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot

Write-Host "Building frontend..." -ForegroundColor Cyan
Set-Location "$root\frontend"
npm run build
if ($LASTEXITCODE -ne 0) { exit 1 }

Write-Host "`nStarting backend (serves frontend + API)..." -ForegroundColor Green
Write-Host "App will be at http://localhost:5000" -ForegroundColor Yellow
Write-Host "For public URL, run in another terminal: ngrok http 5000" -ForegroundColor Yellow
Write-Host ""

Set-Location "$root\backend"
npm start
