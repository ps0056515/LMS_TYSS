"""Script parser for video generation.

Parses input text files with [TITLE], [NARRATION], [CODE], [SLIDE] sections.
"""
import re
from dataclasses import dataclass
from enum import Enum
from pathlib import Path
from typing import List, Optional


class SectionType(str, Enum):
    """Section types in script format."""
    TITLE = "title"
    NARRATION = "narration"
    CODE = "code"
    SLIDE = "slide"


@dataclass
class Section:
    """Represents a parsed section from the script."""
    type: SectionType
    content: str

    def __repr__(self) -> str:
        preview = self.content[:50].replace("\n", " ") + "..." if len(self.content) > 50 else self.content
        return f"Section({self.type.value}, {repr(preview)})"


def parse_script(content: str) -> List[Section]:
    """Parse script content into ordered list of sections.

    Args:
        content: Raw script text with [TITLE], [NARRATION], [CODE], [SLIDE] markers.

    Returns:
        List of Section objects in order of appearance.

    Raises:
        ValueError: If script format is invalid.
    """
    pattern = r'\[(TITLE|NARRATION|CODE|SLIDE)\]\s*\n?(.*?)(?=\n\[(?:TITLE|NARRATION|CODE|SLIDE)\]|\Z)'
    matches = re.findall(pattern, content, re.DOTALL | re.IGNORECASE)

    sections: List[Section] = []
    for tag, body in matches:
        tag_upper = tag.upper()
        body = body.strip()
        if not body and tag_upper != "NARRATION":
            raise ValueError(f"Empty content for [{tag}] section")
        try:
            st = SectionType(tag_upper.lower())
        except ValueError:
            raise ValueError(f"Unknown section type: [{tag}]")
        sections.append(Section(type=st, content=body))

    if not sections:
        raise ValueError("No valid sections found in script. Use [TITLE], [NARRATION], [CODE], or [SLIDE].")

    return sections


def load_script(path: Path) -> List[Section]:
    """Load and parse script from file.

    Args:
        path: Path to script file.

    Returns:
        List of Section objects.

    Raises:
        FileNotFoundError: If script file doesn't exist.
        ValueError: If script format is invalid.
    """
    if not path.exists():
        raise FileNotFoundError(f"Script not found: {path}")

    content = path.read_text(encoding="utf-8")
    return parse_script(content)


def validate_script(sections: List[Section]) -> Optional[str]:
    """Validate parsed sections. Returns error message or None if valid."""
    if not sections:
        return "Script has no sections."

    if sections[0].type != SectionType.TITLE:
        return "Script must start with [TITLE] section."

    for i, s in enumerate(sections):
        if s.type == SectionType.NARRATION and not s.content.strip():
            return f"Empty [NARRATION] at section {i + 1}."
    return None
