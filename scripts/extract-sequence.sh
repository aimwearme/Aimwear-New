#!/usr/bin/env bash
# AIMWEAR Image Sequence Extractor (FFmpeg)
# Extracts 30 fps, 1920px wide, WebP ~q80 frames with zero padding
# Usage: ./scripts/extract-sequence.sh <input_video> <output_dir>
# Example: ./scripts/extract-sequence.sh raw/hero_sequence.mov public/sequences/hero

set -euo pipefail

if [ "$#" -lt 2 ]; then
  echo "Usage: $0 <input_video_path> <output_directory>"
  echo "Example: $0 ./raw/hero.mov ./public/sequences/hero"
  exit 1
fi

INPUT="$1"
OUTPUT_DIR="$2"

mkdir -p "$OUTPUT_DIR"

echo "=== Extracting sequence frames: $INPUT -> $OUTPUT_DIR ==="
echo "Settings: 30 FPS, Max Width 1920px (Aspect preserved), WebP Quality 80"

ffmpeg -y -i "$INPUT" \
  -vf "fps=30,scale=1920:-1:flags=lanczos" \
  -c:v libwebp \
  -quality 80 \
  -compression_level 6 \
  "${OUTPUT_DIR}/frame_%04d.webp"

TOTAL_FRAMES=$(find "$OUTPUT_DIR" -maxdepth 1 -name "frame_*.webp" | wc -l)
echo "=== Extraction complete: $TOTAL_FRAMES frames generated in $OUTPUT_DIR ==="

