"""Code animation with syntax highlighting and typing effect."""
import logging
from pathlib import Path
from typing import List, Optional

logger = logging.getLogger(__name__)

# Monokai-style colors for Java
MONOKAI = {
    "background": "#272822",
    "keyword": "#F92672",
    "string": "#E6DB74",
    "comment": "#75715E",
    "name": "#66D9EF",
    "number": "#AE81FF",
    "operator": "#F92672",
    "punctuation": "#F8F8F2",
}


def _get_java_tokens(code: str) -> List[tuple]:
    """Tokenize Java code for syntax highlighting."""
    try:
        from pygments import lex
        from pygments.lexers import JavaLexer
    except ImportError:
        raise ImportError("Pygments not installed. Run: pip install Pygments")

    lexer = JavaLexer()
    return list(lex(code, lexer))


def _token_to_color(tok_type: str) -> str:
    """Map Pygments token type to Monokai color."""
    s = str(tok_type)
    if "Keyword" in s:
        return MONOKAI["keyword"]
    if "String" in s:
        return MONOKAI["string"]
    if "Comment" in s:
        return MONOKAI["comment"]
    if "Name" in s and "Function" not in s:
        return MONOKAI["name"]
    if "Number" in s:
        return MONOKAI["number"]
    if "Operator" in s or "Punctuation" in s:
        return MONOKAI["punctuation"]
    return MONOKAI["punctuation"]


def create_code_frame(
    code: str,
    output_path: Path,
    width: int = 1920,
    height: int = 1080,
    font_size: int = 24,
    line_number: Optional[int] = None,
    chars_visible: Optional[int] = None,
) -> Path:
    """Create a single code frame (full or partial for typing effect).

    Args:
        code: Full code string.
        output_path: Output PNG path.
        width: Image width.
        height: Image height.
        font_size: Font size for code.
        line_number: If set, only render up to this line (1-based).
        chars_visible: If set, only render this many characters (typing effect).

    Returns:
        Path to created image.
    """
    try:
        from PIL import Image, ImageDraw, ImageFont
    except ImportError:
        raise ImportError("Pillow not installed. Run: pip install Pillow")

    bg_hex = MONOKAI["background"].lstrip("#")
    bg_rgb = tuple(int(bg_hex[i : i + 2], 16) for i in (0, 2, 4))

    img = Image.new("RGB", (width, height), bg_rgb)
    draw = ImageDraw.Draw(img)

    try:
        font = ImageFont.truetype("Consola.ttf", font_size)
    except OSError:
        try:
            font = ImageFont.truetype("C:/Windows/Fonts/consola.ttf", font_size)
        except OSError:
            font = ImageFont.load_default()

    lines = code.split("\n")
    if line_number is not None:
        lines = lines[:line_number]
    code_subset = "\n".join(lines)

    if chars_visible is not None:
        code_subset = code_subset[:chars_visible]

    tokens = _get_java_tokens(code_subset)
    line_height = int(font_size * 1.5)
    padding = 40
    x, y = padding, padding

    for tok_val, tok_type in tokens:
        color = _token_to_color(tok_type)
        hex_c = color.lstrip("#")
        rgb = tuple(int(hex_c[i : i + 2], 16) for i in (0, 2, 4))

        for char in tok_val:
            if char == "\n":
                x = padding
                y += line_height
                continue
            draw.text((x, y), char, fill=rgb, font=font)
            try:
                bbox = draw.textbbox((0, 0), char, font=font)
                x += bbox[2] - bbox[0]
            except AttributeError:
                cw = font.getsize(char)[0] if hasattr(font, "getsize") else font_size // 2
                x += cw

    output_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(str(output_path))
    return output_path


def _get_ffmpeg() -> str:
    try:
        import imageio_ffmpeg
        return str(imageio_ffmpeg.get_ffmpeg_exe())
    except Exception:
        return "ffmpeg"


def create_code_animation(
    code: str,
    output_path: Path,
    duration: float = 5.0,
    fps: int = 30,
    width: int = 1920,
    height: int = 1080,
) -> Path:
    """Create typing-effect video for code block.

    Uses FFmpeg (not MoviePy) for reliable WMP-compatible output.
    """
    import subprocess

    temp_dir = output_path.parent / f"_temp_{output_path.stem}"
    temp_dir.mkdir(parents=True, exist_ok=True)

    total_chars = len(code)
    num_keyframes = min(max(total_chars // 3, 10), int(duration * 5))  # 5 keyframes/sec max
    frame_duration = duration / num_keyframes

    for i in range(num_keyframes):
        progress = (i + 1) / num_keyframes
        chars = max(1, int(total_chars * progress))
        frame_path = temp_dir / f"frame_{i:05d}.png"
        create_code_frame(code, frame_path, width, height, chars_visible=chars)

    # Use ffmpeg to create video from image sequence (WMP compatible)
    ffmpeg = _get_ffmpeg()
    result = subprocess.run(
        [
            ffmpeg, "-y", "-loglevel", "error",
            "-framerate", str(1 / frame_duration),
            "-i", str(temp_dir / "frame_%05d.png"),
            "-vf", f"scale={width}:{height}",
            "-c:v", "libx264",
            "-pix_fmt", "yuv420p",
            "-profile:v", "baseline",
            "-level", "3.0",
            "-movflags", "+faststart",
            "-an",
            str(output_path),
        ],
        capture_output=True,
        text=True,
    )
    if result.returncode != 0:
        raise RuntimeError(f"ffmpeg code animation failed: {result.stderr or result.stdout}")

    import shutil
    shutil.rmtree(temp_dir, ignore_errors=True)
    return output_path
