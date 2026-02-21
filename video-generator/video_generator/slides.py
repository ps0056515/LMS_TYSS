"""Create title and text slides for video."""
import logging
from pathlib import Path
from typing import Tuple

logger = logging.getLogger(__name__)


def create_slide_image(
    text: str,
    output_path: Path,
    width: int = 1920,
    height: int = 1080,
    bg_color: str = "#1e1e1e",
    font_size: int = 48,
    title_mode: bool = False,
) -> Path:
    """Create a single slide image.

    Args:
        text: Slide text (can be multi-line).
        output_path: Output PNG path.
        width: Image width.
        height: Image height.
        bg_color: Background hex color.
        font_size: Base font size.
        title_mode: Use larger font for titles.

    Returns:
        Path to created image.
    """
    try:
        from PIL import Image, ImageDraw, ImageFont
    except ImportError:
        raise ImportError("Pillow not installed. Run: pip install Pillow")

    # Parse background color
    hex_color = bg_color.lstrip("#")
    bg_rgb = tuple(int(hex_color[i : i + 2], 16) for i in (0, 2, 4))

    img = Image.new("RGB", (width, height), bg_rgb)
    draw = ImageDraw.Draw(img)

    # Try to load font
    font_size_actual = 64 if title_mode else font_size
    try:
        font = ImageFont.truetype("arial.ttf", font_size_actual)
    except OSError:
        try:
            font = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", font_size_actual)
        except OSError:
            font = ImageFont.load_default()

    lines = text.strip().split("\n")
    line_height = int(font_size_actual * 1.4)
    total_height = len(lines) * line_height
    y_start = (height - total_height) // 2

    for i, line in enumerate(lines):
        line = line.strip()
        if not line:
            continue
        # Text width for centering (Pillow 8+ has textbbox)
        try:
            bbox = draw.textbbox((0, 0), line, font=font)
            tw = bbox[2] - bbox[0]
        except AttributeError:
            if hasattr(font, "getsize"):
                tw, _ = font.getsize(line)
            else:
                tw = len(line) * (font_size_actual // 2)
        x = (width - tw) // 2
        y = y_start + i * line_height
        draw.text((x, y), line, fill=(255, 255, 255), font=font)

    output_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(str(output_path))
    return output_path


def slide_to_video_clip(
    slide_path: Path,
    duration: float,
    fps: int = 30,
) -> "VideoClip":
    """Convert slide image to video clip.

    Args:
        slide_path: Path to PNG image.
        duration: Duration in seconds.
        fps: Frame rate.

    Returns:
        MoviePy VideoClip.
    """
    try:
        from moviepy import ImageClip
    except ImportError:
        from moviepy.editor import ImageClip

    clip = ImageClip(str(slide_path)).with_duration(duration).with_fps(fps)
    return clip
