"""Build a local review page from a layout, optional point clouds and saved labels."""

import argparse
import json
from pathlib import Path


def _main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("review", type=Path, help="Directory containing layout.json and 1920/")
    parser.add_argument("--labels", type=Path, help="Optional label export for this layout")
    args = parser.parse_args()
    root = args.review
    layout = json.loads((root / "layout.json").read_text())
    if not layout.get("key") or not layout["doors"] or len(layout["hall"]) < 3:
        parser.error("Provide a unique key, at least one door and a hallway polygon")
    ids = set()
    for marker, x, y, time, note, axis in layout["doors"]:
        name = f"D{marker:02}" if isinstance(marker, int) else marker
        if name in ids or axis not in ("x", "y"):
            parser.error(f"Check marker ID and axis for {name}")
        ids.add(name)
        frame = root / "1920" / f"{time:05}.jpg"
        if not frame.is_file():
            parser.error(f"Missing frame {frame}")
    layout["labels"] = {}
    if args.labels:
        data = json.loads(args.labels.read_text())
        if data["key"] != layout["key"]:
            parser.error("Labels belong to another review")
        layout["labels"] = {**data["live"], **data["draft"]}
    clouds = root / "clouds.json"
    layout["clouds"] = json.loads(clouds.read_text()) if clouds.exists() else []
    web = Path(__file__).parent
    html = (web / "template.html").read_text()
    html = html.replace("/* STYLE */", (web / "style.css").read_text())
    html = html.replace("/* SCRIPT */", (web / "app.js").read_text())
    payload = json.dumps(layout, allow_nan=False).replace("<", r"\u003c")
    (root / "Hallway.html").write_text(html.replace("REVIEW_DATA", payload))


if __name__ == "__main__":
    _main()
