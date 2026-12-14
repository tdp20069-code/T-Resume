# One-click local Windows Portable (.exe) build script — keeps ALL caches & temp files on Drive D
$ErrorActionPreference = "Stop"

Set-Location "D:\T-Resume"

New-Item -ItemType Directory -Force -Path "D:\T-Resume\.cache\electron" | Out-Null
New-Item -ItemType Directory -Force -Path "D:\T-Resume\.cache\electron-builder" | Out-Null
New-Item -ItemType Directory -Force -Path "D:\T-Resume\.cache\tmp" | Out-Null

$env:TEMP = "D:\T-Resume\.cache\tmp"
$env:TMP = "D:\T-Resume\.cache\tmp"
$env:npm_config_cache = "D:\T-Resume\.npm-cache"
$env:ELECTRON_CACHE = "D:\T-Resume\.cache\electron"
$env:ELECTRON_BUILDER_CACHE = "D:\T-Resume\.cache\electron-builder"

Write-Host "[1/3] Installing npm dependencies & Electron runtime (cached on Drive D)..."
npm install --no-audit --no-fund --cache "D:\T-Resume\.npm-cache"
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "[2/3] Building TypeScript + Vite web bundle..."
npm run build
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "[3/3] Packaging Windows Portable .exe into D:\T-Resume\release\..."
npx electron-builder --win portable
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "Done! Check D:\T-Resume\release\"
Get-ChildItem "D:\T-Resume\release\*.exe" | Select-Object Name, Length, FullName
