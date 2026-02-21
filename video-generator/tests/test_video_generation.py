"""Integration test: generate one complete video."""
import pytest
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

# Skip if heavy deps not installed
pytest.importorskip("moviepy")
pytest.importorskip("PIL")
pytest.importorskip("gtts")


def test_generate_quick_test_video():
    """Generate video_00_quick_test and verify output exists."""
    from generate_video import process_script, load_config

    project = Path(__file__).resolve().parent.parent
    script_path = project / "scripts" / "video_00_quick_test.txt"
    output_dir = project / "output"
    temp_dir = project / "temp"
    config = load_config()

    result = process_script(
        script_path,
        output_dir,
        temp_dir,
        voice_type="free",
        api_key=None,
        config=config,
        logger=__import__("logging").getLogger("test"),
    )
    assert result is not None
    assert result.exists()
    assert result.suffix == ".mp4"
    assert result.stat().st_size > 1000
