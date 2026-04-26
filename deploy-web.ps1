$ErrorActionPreference = "Stop"

Write-Host "Building Web Application..." -ForegroundColor Cyan
npm.cmd run build

Write-Host "Installing Netlify CLI locally if missing..." -ForegroundColor Cyan
npm.cmd install netlify-cli --no-save

Write-Host "Triggering Netlify Login..." -ForegroundColor Cyan
Write-Host "IMPORTANT: A browser window will open. Click 'Authorize' to continue!" -ForegroundColor Yellow
npx.cmd netlify-cli login

Write-Host "Deploying to Netlify Production..." -ForegroundColor Cyan
npx.cmd netlify-cli deploy --prod

Write-Host "Deployment Complete! The link above is your final Live URL." -ForegroundColor Green
