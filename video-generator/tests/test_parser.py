"""Tests for script parser. Run: python -m pytest tests/test_parser.py -v"""
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from video_generator.parser import SectionType, parse_script, validate_script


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


def test_parse_slide():
    content = """
[TITLE]
Test

[SLIDE]
Key Points

[NARRATION]
Summary.
"""
    sections = parse_script(content)
    assert len(sections) == 3
    assert sections[1].type == SectionType.SLIDE
    assert sections[2].type == SectionType.NARRATION


def test_validate_requires_title_first():
    from video_generator.parser import Section, validate_script
    sections = [Section(SectionType.NARRATION, "Hello")]
    err = validate_script(sections)
    assert err is not None
    assert "TITLE" in err


def test_validate_empty_fails():
    err = validate_script([])
    assert err is not None
