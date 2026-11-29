# AIMWEAR Video Processing Script (PowerShell)
# Usage: .\scripts\process-video.ps1 -InputFile "raw\hero.mov" -OutputBase "public\video\hero"

param(
    [Parameter(Mandatory=$true)]
    [string]$InputFile,

    [Parameter(Mandatory=$true)]
    [string]$OutputBase
)

$OutputDir = Split-Path -Parent $OutputBase
if (-not (Test-Path $OutputDir)) {
    New-Item -ItemType Directory -Path $OutputDir -Force | Out-Null
}

$BaseName = Split-Path -Leaf $OutputBase

Write-Host "=== Processing video for web streaming: $InputFile ===" -ForegroundColor Cyan

# 1. H.264 MP4 with faststart
Write-Host "Generating H.264 MP4..." -ForegroundColor Yellow
ffmpeg -y -i "$InputFile" -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -movflags +faststart -an "$OutputDir\$BaseName.mp4"

# 2. WebM VP9
Write-Host "Generating WebM (VP9)..." -ForegroundColor Yellow
ffmpeg -y -i "$InputFile" -c:v libvpx-vp9 -b:v 0 -crf 30 -pix_fmt yuv420p -an "$OutputDir\$BaseName.webm"

# 3. Poster frame
Write-Host "Generating Poster Frame..." -ForegroundColor Yellow
ffmpeg -y -ss 00:00:00.100 -i "$InputFile" -vframes 1 -q:v 2 "$OutputDir\${BaseName}_poster.webp"

Write-Host "=== Processing complete! ===" -ForegroundColor Green

