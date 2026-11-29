# /scripts — AIMWEAR Asset Processing Pipeline

Automated FFmpeg scripts to generate production-ready video loops, poster stills, and frame sequences:

### Available Scripts

1. **`process-video.sh` / `process-video.ps1`**:
   - Compresses source raw video into web-optimized H.264 MP4 (with `+faststart` for instant streaming).
   - Compresses into high-efficiency VP9 WebM.
   - Extracts a high-res poster JPEG/WebP frame at 0.1s.

2. **`extract-sequence.sh` / `extract-sequence.ps1`**:
   - Extracts frames at 30 fps.
   - Scales to max width 1920px (preserving aspect ratio).
   - Encodes frames into WebP at quality 80 with sequential 4-digit zero padding (`frame_%04d.webp`).

### Source Video Recommendations

- **Resolution**: 4K (3840x2160) or 1080p (1920x1080) ProRes, DNxHR, or high-bitrate MP4 source.
- **Frame Rate**: Constant 30 fps (or 60 fps conforming to 30 fps for cinematic consistency).
- **Audio**: Muted / stripped for web loops.
