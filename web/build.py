"""Build a local review page from a layout, optional point clouds and saved labels."""

import argparse
import json
from pathlib import Path


def _validate_routing(config: dict, ids: set[str]) -> None:
    """Reject unknown markers, duplicate stops and invalid floor indices."""
    floors = config["floors"]
    valid = set(range(len(floors)))
    if not floors or len(set(floors)) != len(floors) or config["source"] not in valid:
        raise ValueError("Use distinct floor names and a valid source index")
    attached = set()
    for walk in config["walks"]:
        for x, y, *markers in walk:
            if not all(isinstance(n, (int, float)) for n in (x, y)):
                raise ValueError("Use numeric waypoint coordinates")
            for marker in markers:
                if marker not in ids or marker in attached:
                    raise ValueError(f"Unknown or repeated waypoint marker {marker}")
                attached.add(marker)
    if attached != ids:
        raise ValueError(f"Attach every marker to a walk, missing {ids - attached}")
    available = [set(ids) for _ in floors]
    for marker, link in config["connectors"].items():
        stops = link["stops"]
        if marker not in ids or link["type"] not in ("stairs", "elevator"):
            raise ValueError(f"Check connector name and type for {marker}")
        if not set(stops) <= valid or len(stops) != len(set(stops)):
            raise ValueError(f"Check floor stops for {marker}")
        for floor in valid - set(stops):
            available[floor].remove(marker)
    if not all(available):
        raise ValueError("Each floor needs at least one available location")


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
    if "routing" in layout:
        try:
            _validate_routing(layout["routing"], ids)
        except (KeyError, TypeError, ValueError) as error:
            parser.error(f"Invalid routing configuration: {error}")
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
    html = html.replace("/* SCRIPT */", "\n".join((web / name).read_text() for name in ("routing.js", "app.js")))
    payload = json.dumps(layout, allow_nan=False).replace("<", r"\u003c")
    (root / "Hallway.html").write_text(html.replace("REVIEW_DATA", payload))


if __name__ == "__main__":
    _main()
