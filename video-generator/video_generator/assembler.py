"""Assemble video segments into final output.

Uses FFmpeg directly for final assembly (bypasses MoviePy write) to ensure
Windows Media Player compatibility and reliable video output.
"""
import logging
import subprocess
import tempfile
from pathlib import Path
from typing import List, Optional

logger = logging.getLogger(__name__)

# WMP-compatible encoding params
X264_PARAMS = [
    "-c:v", "libx264",
    "-pix_fmt", "yuv420p",
    "-profile:v", "baseline",
    "-level", "3.0",
    "-movflags", "+faststart",
]
AAC_PARAMS = ["-c:a", "aac", "-b:a", "128k"]


def _get_ffmpeg() -> str:
    """Get ffmpeg executable path (from imageio-ffmpeg if available)."""
    try:
        import imageio_ffmpeg
        return str(imageio_ffmpeg.get_ffmpeg_exe())
    except Exception:
        return "ffmpeg"


def _run_ffmpeg(args: List[str]) -> None:
    """Run ffmpeg, raise on failure."""
    cmd = [_get_ffmpeg(), "-y", "-loglevel", "error"] + args
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        raise RuntimeError(f"ffmpeg failed: {result.stderr or result.stdout}")


def assemble_video_ffmpeg(
    segments: List[tuple],
    output_path: Path,
    fps: int = 30,
    resolution: tuple = (1920, 1080),
) -> Path:
    """Assemble segments using FFmpeg only (no MoviePy). Best for WMP compatibility."""
    w, h = resolution
    output_path.parent.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory(prefix="vg_") as tmp:
        tmp_path = Path(tmp)
        encoded: List[Path] = []
        concat_lines: List[str] = []

        for i, (item, duration) in enumerate(segments):
            path = Path(item)
            if not path.exists():
                raise FileNotFoundError(f"Segment file not found: {path}")

            seg_out = tmp_path / f"seg_{i:03d}.mp4"
            suf = path.suffix.lower()

            if suf == ".png":
                # Image -> video: loop 1, scale, encode. Add silent audio for concat.
                _run_ffmpeg([
                    "-loop", "1", "-i", str(path),
                    "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo",
                    "-t", str(duration),
                    "-vf", f"scale={w}:{h}",
                    "-r", str(fps),
                    "-shortest", "-map", "0:v", "-map", "1:a",
                    *X264_PARAMS, *AAC_PARAMS,
                    str(seg_out),
                ])
            elif suf in (".mp3", ".wav"):
                # Color + audio
                _run_ffmpeg([
                    "-f", "lavfi", "-i", f"color=c=0x1e1e1e:s={w}x{h}:d={duration}:r={fps}",
                    "-i", str(path),
                    "-shortest", "-map", "0:v", "-map", "1:a",
                    *X264_PARAMS, *AAC_PARAMS,
                    str(seg_out),
                ])
            elif suf in (".mp4", ".avi", ".mov"):
                # Re-encode video for consistent format. Add silent audio if no audio.
                _run_ffmpeg([
                    "-i", str(path), "-t", str(duration),
                    "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo",
                    "-vf", f"scale={w}:{h}",
                    "-r", str(fps),
                    "-shortest", "-map", "0:v", "-map", "1:a",
                    *X264_PARAMS, *AAC_PARAMS,
                    str(seg_out),
                ])
            else:
                raise ValueError(f"Unsupported segment format: {suf}")

            encoded.append(seg_out)
            # Use forward slashes for Windows compatibility in concat list
            concat_lines.append(f"file '{seg_out.resolve().as_posix()}'")

        # Concat
        list_file = tmp_path / "concat.txt"
        list_file.write_text("\n".join(concat_lines), encoding="utf-8")
        _run_ffmpeg([
            "-f", "concat", "-safe", "0",
            "-i", str(list_file),
            "-c", "copy",
            str(output_path),
        ])

    return output_path


def assemble_video(
    segments: List[tuple],
    output_path: Path,
    fps: int = 30,
    resolution: tuple = (1920, 1080),
) -> Path:
    """Assemble list of (video_path, duration) or (audio_path, duration) into final video.

    Segments can be:
    - (video_path, duration): use video clip
    - (audio_path, duration): create blank video with audio
    """
    try:
        from moviepy import (
            AudioFileClip,
            ColorClip,
            concatenate_videoclips,
            ImageClip,
            VideoFileClip,
        )
    except ImportError:
        from moviepy.editor import (
            AudioFileClip,
            ColorClip,
            concatenate_videoclips,
            ImageClip,
            VideoFileClip,
        )

    def ensure_size(clip, target_size):
        """Resize clip to target (w, h) if needed. MoviePy 2 uses .resized(), v1 uses .resize()."""
        w, h = getattr(clip, "w", 0), getattr(clip, "h", 0)
        if (w, h) != (target_size[0], target_size[1]) and w and h:
            resize_fn = getattr(clip, "resized", None) or getattr(clip, "resize", None)
            if resize_fn:
                return resize_fn(target_size)
        return clip

    clips = []
    for item, duration in segments:
        path = Path(item)
        if not path.exists():
            raise FileNotFoundError(f"Segment file not found: {path}")

        suf = path.suffix.lower()
        if suf in (".mp4", ".avi", ".mov"):
            clip = VideoFileClip(str(path))
            if clip.duration > duration:
                sub = getattr(clip, "subclipped", None) or getattr(clip, "subclip", None)
                if sub:
                    clip = sub(0, duration)
            clip = ensure_size(clip, resolution)
            clips.append(clip)
        elif suf in (".mp3", ".wav"):
            audio = AudioFileClip(str(path))
            vid = ColorClip(size=resolution, color=(30, 30, 30), duration=duration)
            vid = vid.with_audio(audio)
            clips.append(vid)
        elif suf == ".png":
            # Load as RGB array to avoid MoviePy alpha/mask issues (black frames)
            from PIL import Image
            img = Image.open(path).convert("RGB")
            arr = np.array(img)
            clip = ImageClip(arr, transparent=False).with_duration(duration)
            clip = ensure_size(clip, resolution)
            clips.append(clip)
        else:
            raise ValueError(f"Unsupported segment format: {suf}")

    if not clips:
        raise ValueError("No valid segments to assemble")

    # Ensure all clips have same fps for clean concatenation
    clips = [c.with_fps(fps) if getattr(c, "with_fps", None) else c for c in clips]

    # Use chain: all clips are same size via ensure_size
    final = concatenate_videoclips(clips, method="chain")
    output_path.parent.mkdir(parents=True, exist_ok=True)
    final.write_videofile(
        str(output_path),
        fps=fps,
        codec="libx264",
        audio_codec="aac",
        logger=None,
        preset="medium",
        ffmpeg_params=["-pix_fmt", "yuv420p", "-profile:v", "baseline", "-level", "3.0"],
    )
    final.close()
    for c in clips:
        c.close()
    return output_path
