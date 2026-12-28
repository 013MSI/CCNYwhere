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
        # The stairs stop on the middle floor, where the elevator starts.
        layout["doors"].extend([
            ["Stairs", 1, 0, 100, "Stairs", "x"],
            ["Lift", 3, 0, 100, "Lift", "x"],
            [2, 4, 1, 100, "Second door", "y"],
        ])
        layout["routing"] = {
            "floors": ["Lower", "Middle", "Upper"],
            "source": 2,
            "walks": [[[0.5, 1, "D01"], [1, 1, "Stairs"], [3, 1, "Lift"], [3.5, 1, "D02"]]],
            "connectors": {
                "Stairs": {"type": "stairs", "stops": [0, 1]},
                "Lift": {"type": "elevator", "stops": [1, 2]},
            },
        }
        (root / "layout.json").write_text(json.dumps(layout))
        subprocess.run([sys.executable, build, root], check=True)
        page.reload()
        assert page.input_value("#label") == "new"
        page.select_option("#start", "0,0")
        page.select_option("#end", "2,3")
        page.click("#planner .primary")
        assert "Stairs up to Middle" in page.inner_text("#steps")
        assert "Lift up to Upper" in page.inner_text("#steps")
        assert page.evaluate("new Set(hits.map(h=>h.f)).size") == 3
        assert page.input_value("#label") == ""
        page.fill("#label", "Lobby")
        page.press("#label", "Enter")
        assert "Lobby" in page.inner_text("#steps")
        page.click("#model")
        assert page.evaluate("new Set(hits.map(h=>h.f)).size") == 3
        page.click("#swap")
        assert "Lift down to Middle" in page.inner_text("#steps")
        page.select_option("#preference", "elevator")
        assert "No route" in page.inner_text("#summary")
        assert page.evaluate("path.length") == 0
        page.select_option("#end", "2,0")
        assert "new" in page.inner_text("#steps")
        assert page.evaluate("path.every(n=>n.f===2) && path.length>1")
        page.select_option("#end", "2,3")
        assert "already" in page.inner_text("#steps")
        page.click("#clear")
        assert page.is_hidden("#journey")
        browser.close()


if __name__ == "__main__":
    with TemporaryDirectory() as directory:
        _test_editor(Path(directory))
