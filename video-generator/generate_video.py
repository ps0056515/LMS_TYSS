#!/usr/bin/env python3
"""Automated video generation for Java Full Stack training.

Usage:
    python generate_video.py --script scripts/video_01.txt --voice free
    python generate_video.py --script scripts/video_01.txt --voice elevenlabs --api-key KEY
    python generate_video.py --batch scripts/ --voice free
"""
import argparse
import logging
import os
import sys
from pathlib import Path
from typing import List, Optional

# Add project root to path
PROJECT_ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(PROJECT_ROOT))

from dotenv import load_dotenv

load_dotenv(PROJECT_ROOT / ".env")

# Lazy imports for heavy deps
import yaml

from video_generator.parser import SectionType, load_script, validate_script
from video_generator.voice import generate_voiceover

# Configure logging
LOG_DIR = PROJECT_ROOT / "logs"
LOG_DIR.mkdir(exist_ok=True)


def setup_logging(verbose: bool = False) -> logging.Logger:
    """Configure logging to file and console."""
    level = logging.DEBUG if verbose else logging.INFO
    logging.basicConfig(
        level=level,
        format="%(asctime)s [%(levelname)s] %(message)s",
        handlers=[
            logging.FileHandler(LOG_DIR / "video_generator.log"),
            logging.StreamHandler(sys.stdout),
        ],
    )
    return logging.getLogger(__name__)


def load_config() -> dict:
    """Load config.yaml."""
    config_path = PROJECT_ROOT / "config.yaml"
    if not config_path.exists():
        return {}
    with open(config_path, encoding="utf-8") as f:
        return yaml.safe_load(f) or {}


def get_duration_audio(audio_path: Path) -> float:
    """Get duration of audio file in seconds."""
    try:
        try:
            from moviepy import AudioFileClip
        except ImportError:
            from moviepy.editor import AudioFileClip
        clip = AudioFileClip(str(audio_path))
        d = clip.duration
        clip.close()
        return d
    except Exception:
        return 3.0  # fallback


def get_duration_video(video_path: Path) -> float:
    """Get duration of video file in seconds."""
    try:
        try:
            from moviepy import VideoFileClip
        except ImportError:
            from moviepy.editor import VideoFileClip
        clip = VideoFileClip(str(video_path))
        d = clip.duration
        clip.close()
        return d
    except Exception:
        return 3.0


def progress_msg(step: int, total: int, msg: str, done: bool = False) -> None:
    """Print progress message."""
    icon = "[OK]" if done else "..."
    print(f"[{step}/{total}] {msg} {icon}")


def process_script(
    script_path: Path,
    output_dir: Path,
    temp_dir: Path,
    voice_type: str,
    api_key: Optional[str],
    config: dict,
    logger: logging.Logger,
) -> Optional[Path]:
    """Process single script and generate video."""
    script_name = script_path.stem
    logger.info("Processing %s", script_name)

    # Step 1: Parse
    progress_msg(1, 5, "Parsing script...", done=True)
    try:
        sections = load_script(script_path)
    except Exception as e:
        logger.error("Parse error: %s", e)
        progress_msg(1, 5, f"Parse failed: {e}", done=False)
        return None

    err = validate_script(sections)
    if err:
        logger.error("Validation: %s", err)
        return None

    # Step 2: Generate voiceover for narrations
    progress_msg(2, 5, "Generating voiceover...")
    cache_dir = temp_dir / "audio_cache"
    segments: List[tuple] = []
    resolution = (
        config.get("video", {}).get("resolution", "1920x1080").split("x")
    )
    width = int(resolution[0]) if len(resolution) >= 1 else 1920
    height = int(resolution[1]) if len(resolution) >= 2 else 1080
    slide_duration = config.get("slides", {}).get("duration", 3)
    code_duration = config.get("code", {}).get("typing_speed", 5)

    for i, sec in enumerate(sections):
        out_seg = temp_dir / f"seg_{i:03d}"
        out_seg.parent.mkdir(parents=True, exist_ok=True)

        if sec.type == SectionType.TITLE:
            from video_generator.slides import create_slide_image
            img_path = out_seg.with_suffix(".png")
            create_slide_image(
                sec.content,
                img_path,
                width=width,
                height=height,
                title_mode=True,
                font_size=config.get("slides", {}).get("title_font_size", 64),
            )
            segments.append((str(img_path), slide_duration))

        elif sec.type == SectionType.NARRATION:
            audio_path = out_seg.with_suffix(".mp3")
            try:
                generate_voiceover(
                    sec.content,
                    audio_path,
                    voice_type=voice_type,
                    api_key=api_key,
                    cache_dir=cache_dir,
                )
            except Exception as e:
                logger.error("Voice failed: %s", e)
                raise
            dur = get_duration_audio(audio_path)
            segments.append((str(audio_path), dur))

        elif sec.type == SectionType.SLIDE:
            from video_generator.slides import create_slide_image
            img_path = out_seg.with_suffix(".png")
            create_slide_image(
                sec.content,
                img_path,
                width=width,
                height=height,
                font_size=config.get("slides", {}).get("font_size", 48),
            )
            segments.append((str(img_path), slide_duration))

        elif sec.type == SectionType.CODE:
            from video_generator.code_anim import create_code_animation
            vid_path = out_seg.with_suffix(".mp4")
            create_code_animation(
                sec.content,
                vid_path,
                duration=code_duration,
                fps=config.get("video", {}).get("fps", 30),
                width=width,
                height=height,
            )
            dur = get_duration_video(vid_path)
            segments.append((str(vid_path), dur))

    progress_msg(2, 5, "Generating voiceover...", done=True)
    progress_msg(3, 5, "Creating code animations...", done=True)
    progress_msg(4, 5, "Creating slides...", done=True)

    # Step 5: Assemble (FFmpeg-based for WMP compatibility)
    progress_msg(5, 5, "Assembling video...")
    from video_generator.assembler import assemble_video_ffmpeg

    final_path = output_dir / f"{script_name}.mp4"
    assemble_video_ffmpeg(
        segments,
        final_path,
        fps=config.get("video", {}).get("fps", 30),
        resolution=(width, height),
    )
    progress_msg(5, 5, "Assembling video...", done=True)

    duration = get_duration_video(final_path)
    size_mb = final_path.stat().st_size / (1024 * 1024)
    print(f"\nVideo generated: {final_path}")
    print(f"Duration: {int(duration // 60)}:{int(duration % 60):02d}")
    print(f"Size: {size_mb:.1f} MB")
    return final_path


def main() -> int:
    """Main entry point."""
    parser = argparse.ArgumentParser(
        description="Generate Java Full Stack training videos from scripts."
    )
    parser.add_argument(
        "--script",
        type=Path,
        help="Path to single script file",
    )
    parser.add_argument(
        "--batch",
        type=Path,
        help="Path to directory of scripts (batch mode)",
    )
    parser.add_argument(
        "--voice",
        choices=["free", "elevenlabs"],
        default="free",
        help="Voice engine (default: free)",
    )
    parser.add_argument(
        "--api-key",
        type=str,
        default=os.getenv("ELEVENLABS_API_KEY"),
        help="ElevenLabs API key (or set ELEVENLABS_API_KEY)",
    )
    parser.add_argument(
        "--output-dir",
        type=Path,
        default=PROJECT_ROOT / "output",
        help="Output directory",
    )
    parser.add_argument(
        "-v", "--verbose",
        action="store_true",
        help="Verbose logging",
    )
    args = parser.parse_args()

    if not args.script and not args.batch:
        parser.error("Provide --script or --batch")
    if args.voice == "elevenlabs" and not args.api_key:
        parser.error("ElevenLabs requires --api-key or ELEVENLABS_API_KEY")

    logger = setup_logging(args.verbose)
    config = load_config()
    temp_dir = PROJECT_ROOT / "temp"
    output_dir = args.output_dir
    output_dir.mkdir(parents=True, exist_ok=True)
    temp_dir.mkdir(exist_ok=True)

    scripts: List[Path] = []
    if args.script:
        scripts = [Path(args.script)]
    else:
        scripts = sorted(Path(args.batch).glob("*.txt"))

    success = 0
    for sp in scripts:
        try:
            result = process_script(
                sp,
                output_dir,
                temp_dir,
                args.voice,
                args.api_key,
                config,
                logger,
            )
            if result:
                success += 1
        except Exception as e:
            logger.exception("Failed: %s", e)
            print(f"ERROR: {e}")

    print(f"\nCompleted: {success}/{len(scripts)} videos")
    return 0 if success == len(scripts) else 1


if __name__ == "__main__":
    sys.exit(main())
