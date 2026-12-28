"""Exercise a generated review in Chromium with a synthetic layout and no footage."""

import json
import os
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

from playwright.sync_api import sync_playwright


def _test_editor(root: Path) -> None:
    layout = {
        "title": "Test hall",
        "key": "test-hall",
        "hall": [[0, 0], [4, 0], [4, 2], [0, 2]],
        "doors": [[1, 0, 1, 100, "Test door", "y"]],
    }
    (root / "layout.json").write_text(json.dumps(layout))
    (root / "1920").mkdir()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
        page = browser.new_page()
        page.screenshot(path=root / "1920/00100.jpg")
        build = Path(__file__).with_name("build.py")
        subprocess.run([sys.executable, build, root], check=True)
        page.goto((root / "Hallway.html").as_uri())
        assert page.is_disabled("#scan")
        for mode in ("plan", "model"):
            page.click("#" + mode)
            for key in ("Enter", "Escape"):
                position = page.evaluate("({x:hits[0].x,y:hits[0].y})")
                page.locator("#view").dblclick(position=position)
                page.keyboard.type(mode if key == "Enter" else "discard")
                page.keyboard.press(key)
                assert page.evaluate("hits[0].t") == mode
        page.reload()
        assert page.input_value("#label") == "model"
        page.fill("#label", "new")
        page.click("#title")
        assert page.evaluate("hits[0].t") == "new"
        browser.close()


if __name__ == "__main__":
    with TemporaryDirectory() as directory:
        _test_editor(Path(directory))
