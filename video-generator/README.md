# Video Generator for Java Full Stack Training

Automated video generation system for creating professional training videos with AI voiceover, code animations, and slides.

## Quick Start (5 Minutes)

```bash
# 1. Install dependencies
cd video-generator
pip install -r requirements.txt

# 2. Generate your first video (uses free gTTS voice)
python generate_video.py --script scripts/video_00_quick_test.txt --voice free

# 3. Find output
# output/video_00_quick_test.mp4
```

## Installation

### Windows

```bash
# Python 3.8+ required
pip install -r requirements.txt

# FFmpeg may be needed for moviepy (usually bundled)
# Download from https://ffmpeg.org/download.html if needed
```

### Mac / Linux

```bash
pip install -r requirements.txt
# FFmpeg: brew install ffmpeg  (Mac) or apt install ffmpeg (Ubuntu)
```

## Script Format

Create `.txt` files with these section markers:

| Marker | Purpose |
|--------|---------|
| `[TITLE]` | Title slide (required first) |
| `[NARRATION]` | Spoken text (AI voiceover) |
| `[CODE]` | Java code with typing animation |
| `[SLIDE]` | Text slide |

### Example

```
[TITLE]
Spring Boot Introduction

[NARRATION]
Welcome to Spring Boot. Today you'll learn...

[CODE]
@SpringBootApplication
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}

[NARRATION]
This is all you need to start!

[SLIDE]
Key Benefits of Spring Boot

[NARRATION]
Spring Boot provides auto-configuration...
```

## Command Line

```bash
# Single video with free voice (gTTS)
python generate_video.py --script scripts/video_01_spring_boot_intro.txt --voice free

# Single video with ElevenLabs (higher quality)
python generate_video.py --script scripts/video_01.txt --voice elevenlabs --api-key YOUR_KEY

# Batch generate all scripts in a directory
python generate_video.py --batch scripts/ --voice free

# Custom output directory
python generate_video.py --script scripts/video_01.txt --voice free --output-dir my_videos/

# Verbose logging
python generate_video.py --script scripts/video_01.txt --voice free -v
```

## Configuration (config.yaml)

| Setting | Default | Description |
|---------|---------|-------------|
| video.resolution | 1920x1080 | Output resolution |
| video.fps | 30 | Frame rate |
| voice.default | free | free or elevenlabs |
| code.typing_speed | 5 | Seconds per code block |
| slides.duration | 3 | Seconds per slide |
| output.format | mp4 | Output format |

## Voice Options

- **free** (gTTS): No API key, requires internet, good quality
- **elevenlabs**: Paid API, best quality. Set `ELEVENLABS_API_KEY` in `.env` or use `--api-key`

## Project Structure

```
video-generator/
├── scripts/          # Input .txt scripts
├── output/           # Generated videos
├── temp/             # Temporary files & cache
├── logs/             # Log files
├── config.yaml       # Configuration
├── generate_video.py  # Main entry point
└── video_generator/  # Package modules
```

## Troubleshooting

### "ModuleNotFoundError: No module named 'gTTS'"
Run `pip install -r requirements.txt`

### "FFmpeg not found"
Install FFmpeg and ensure it's in your PATH. MoviePy uses it for video encoding.

### "Permission denied" on Windows
Run terminal as Administrator, or use a directory you have write access to for output.

### Voice sounds robotic
Use `--voice elevenlabs` with an API key for higher quality.

### Code animation is slow
Reduce `code.typing_speed` in config.yaml (e.g., 3 seconds).

## FAQ

**Q: Can I use other languages besides Java?**  
A: Yes. The code highlighter supports Java by default; you can extend for other languages.

**Q: How long does one video take?**  
A: ~2-5 minutes per minute of video, depending on code blocks and hardware.

**Q: Is internet required?**  
A: Yes for gTTS. Use pyttsx3 (offline) by modifying the voice module if needed.

**Q: Can I add background music?**  
A: Yes. Use moviepy to mix an audio track—see `assembler.py` for the composition logic.

## Testing

```bash
# Run parser tests
python -m pytest tests/test_parser.py -v

# Run full integration test (generates a video)
python -m pytest tests/test_video_generation.py -v
```

## License

Part of SkillForge training platform.
