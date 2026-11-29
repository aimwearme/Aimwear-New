# AIMWEAR Image Sequence Extractor (PowerShell)
# Usage: .\scripts\extract-sequence.ps1 -InputFile "raw\hero.mov" -OutputDir "public\sequences\hero"

param(
    [Parameter(Mandatory=$true)]
    [string]$InputFile,

    [Parameter(Mandatory=$true)]
    [string]$OutputDir
)

if (-not (Test-Path $OutputDir)) {
    New-Item -ItemType Directory -Path $OutputDir -Force | Out-Null
}

Write-Host "=== Extracting sequence frames: $InputFile -> $OutputDir ===" -ForegroundColor Cyan
Write-Host "Settings: 30 FPS, Max Width 1920px (Aspect preserved), WebP Quality 80" -ForegroundColor Gray

ffmpeg -y -i "$InputFile" -vf "fps=30,scale=1920:-1:flags=lanczos" -c:v libwebp -quality 80 -compression_level 6 "$OutputDir\frame_%04d.webp"

$Count = (Get-ChildItem -Path $OutputDir -Filter "frame_*.webp").Count
Write-Host "=== Extraction complete: $Count frames in $OutputDir ===" -ForegroundColor Green

