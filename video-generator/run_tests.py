"""Run parser tests without pytest."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from video_generator.parser import SectionType, Section, parse_script, validate_script


def test_parse_title_narration():
    content = """
[TITLE]
Spring Boot Intro

[NARRATION]
Welcome to the course.
"""
    sections = parse_script(content)
    assert len(sections) == 2
    assert sections[0].type == SectionType.TITLE
    assert "Spring Boot Intro" in sections[0].content
    assert sections[1].type == SectionType.NARRATION
    assert "Welcome" in sections[1].content
    print("test_parse_title_narration: OK")


def test_parse_code_section():
    content = """
[TITLE]
Test

[CODE]
public class Main {}
"""
    sections = parse_script(content)
    assert len(sections) == 2
    assert sections[1].type == SectionType.CODE
    assert "public class Main" in sections[1].content
    print("test_parse_code_section: OK")


def test_validate_requires_title_first():
    sections = [Section(SectionType.NARRATION, "Hello")]
    err = validate_script(sections)
    assert err is not None
    assert "TITLE" in err
    print("test_validate_requires_title_first: OK")


if __name__ == "__main__":
    test_parse_title_narration()
    test_parse_code_section()
    test_validate_requires_title_first()
    print("\nAll parser tests passed.")
