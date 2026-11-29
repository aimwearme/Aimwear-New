#!/usr/bin/env bash
# AIMWEAR Video Processing Script (FFmpeg)
# Usage: ./scripts/process-video.sh <input_file> <output_name>
# Example: ./scripts/process-video.sh raw/hero_clip.mov public/video/hero

set -euo pipefail

if [ "$#" -lt 2 ]; then
  echo "Usage: $0 <input_video_path> <output_name_without_extension>"
  echo "Example: $0 ./raw/hero.mov ./public/video/hero"
  exit 1
fi

INPUT="$1"
OUTPUT_DIR="$(dirname "$2")"
BASENAME="$(basename "$2")"

mkdir -p "$OUTPUT_DIR"

echo "=== Processing video for web streaming: $INPUT ==="

# 1. H.264 MP4 with faststart (instant playback buffer)
echo "Generating H.264 MP4..."
ffmpeg -y -i "$INPUT" \
  -c:v libx264 -crf 23 -preset slow \
  -pix_fmt yuv420p \
  -movflags +faststart \
  -an \
  "${OUTPUT_DIR}/${BASENAME}.mp4"

# 2. WebM (VP9) for modern browser bandwidth efficiency
echo "Generating WebM (VP9)..."
ffmpeg -y -i "$INPUT" \
  -c:v libvpx-vp9 -b:v 0 -crf 30 \
  -pix_fmt yuv420p \
  -an \
  "${OUTPUT_DIR}/${BASENAME}.webm"

# 3. Poster frame extraction at 0.1s
echo "Generating poster frame..."
ffmpeg -y -ss 00:00:00.100 -i "$INPUT" \
  -vframes 1 \
  -q:v 2 \
  "${OUTPUT_DIR}/${BASENAME}_poster.webp"

echo "=== Processing complete: ==="
echo "- MP4:    ${OUTPUT_DIR}/${BASENAME}.mp4"
echo "- WebM:   ${OUTPUT_DIR}/${BASENAME}.webm"
echo "- Poster: ${OUTPUT_DIR}/${BASENAME}_poster.webp"

