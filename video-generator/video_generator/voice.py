"""Voice generation for narration.

Supports gTTS (free), pyttsx3 (free), and ElevenLabs API.
"""
import hashlib
import logging
import time
from pathlib import Path
from typing import Optional

logger = logging.getLogger(__name__)


def _cache_key(text: str, voice_type: str) -> str:
    """Generate cache key for audio."""
    return hashlib.md5(f"{voice_type}:{text}".encode()).hexdigest()


def _get_cache_path(cache_dir: Path, key: str) -> Path:
    """Get cached audio file path."""
    return cache_dir / f"{key}.mp3"


def generate_tts_gtts(text: str, output_path: Path, lang: str = "en") -> Path:
    """Generate speech using gTTS (free).

    Args:
        text: Text to speak.
        output_path: Where to save MP3.
        lang: Language code.

    Returns:
        Path to generated audio file.
    """
    try:
        from gtts import gTTS
    except ImportError:
        raise ImportError("gTTS not installed. Run: pip install gTTS")

    tts = gTTS(text=text, lang=lang)
    tts.save(str(output_path))
    return output_path


def generate_tts_pyttsx3(text: str, output_path: Path, rate: int = 150) -> Path:
    """Generate speech using pyttsx3 (free, offline).

    Args:
        text: Text to speak.
        output_path: Where to save. pyttsx3 saves WAV, we convert to mp3 via moviepy.
        rate: Words per minute.

    Returns:
        Path to generated audio file.
    """
    try:
        import pyttsx3
    except ImportError:
        raise ImportError("pyttsx3 not installed. Run: pip install pyttsx3")

    engine = pyttsx3.init()
    engine.setProperty("rate", rate)
    engine.save_to_file(text, str(output_path.with_suffix(".wav")))
    engine.runAndWait()

    wav_path = output_path.with_suffix(".wav")
    if not wav_path.exists():
        raise RuntimeError("pyttsx3 failed to generate audio")

    # Convert WAV to MP3 using moviepy if available
    try:
        try:
            from moviepy import AudioFileClip
        except ImportError:
            from moviepy.editor import AudioFileClip
        clip = AudioFileClip(str(wav_path))
        clip.write_audiofile(str(output_path), logger=None)
        clip.close()
        wav_path.unlink(missing_ok=True)
        return output_path
    except Exception:
        # Fallback: rename wav to mp3 (FFmpeg might handle it) or use wav
        wav_path.rename(output_path.with_suffix(".wav"))
        return output_path.with_suffix(".wav")


def generate_tts_elevenlabs(
    text: str,
    output_path: Path,
    api_key: str,
    voice_id: str = "21m00Tcm4TlvDq8ikWAM",
) -> Path:
    """Generate speech using ElevenLabs API."""
    try:
        from elevenlabs.client import ElevenLabs
    except ImportError:
        try:
            from elevenlabs import ElevenLabs
        except ImportError:
            raise ImportError("elevenlabs not installed. Run: pip install elevenlabs")

    client = ElevenLabs(api_key=api_key)
    # New SDK: text_to_speech.convert
    try:
        audio = client.text_to_speech.convert(
            text=text,
            voice_id=voice_id,
        )
    except AttributeError:
        # Fallback for older SDK
        audio = client.generate(text=text, voice_id=voice_id)

    output_path.parent.mkdir(parents=True, exist_ok=True)
    if hasattr(audio, "read"):
        output_path.write_bytes(audio.read())
    else:
        output_path.write_bytes(audio)
    return output_path


def generate_voiceover(
    text: str,
    output_path: Path,
    voice_type: str = "free",
    api_key: Optional[str] = None,
    cache_dir: Optional[Path] = None,
) -> Path:
    """Generate voiceover for narration text.

    Args:
        text: Narration text.
        output_path: Output file path.
        voice_type: "free" (gTTS) or "elevenlabs".
        api_key: Required for elevenlabs.
        cache_dir: Optional cache directory for reuse.

    Returns:
        Path to generated audio file.
    """
    text = text.strip()
    if not text:
        raise ValueError("Empty narration text")

    voice_lower = voice_type.lower()
    key = _cache_key(text, voice_lower)

    if cache_dir:
        cached = _get_cache_path(cache_dir, key)
        if cached.exists():
            logger.debug("Using cached audio for narration")
            output_path.parent.mkdir(parents=True, exist_ok=True)
            import shutil
            shutil.copy(cached, output_path)
            return output_path

    output_path.parent.mkdir(parents=True, exist_ok=True)

    for attempt in range(3):
        try:
            if voice_lower == "elevenlabs":
                if not api_key:
                    raise ValueError("API key required for ElevenLabs. Set ELEVENLABS_API_KEY or use --api-key")
                generate_tts_elevenlabs(text, output_path, api_key)
            else:
                # Default: gTTS (more reliable than pyttsx3 on Windows)
                generate_tts_gtts(text, output_path)
            break
        except Exception as e:
            if attempt < 2:
                logger.warning("Voice generation failed, retrying: %s", e)
                time.sleep(2)
            else:
                raise

    if cache_dir:
        cache_dir.mkdir(parents=True, exist_ok=True)
        cache_path = _get_cache_path(cache_dir, key)
        import shutil
        shutil.copy(output_path, cache_path)

    return output_path
