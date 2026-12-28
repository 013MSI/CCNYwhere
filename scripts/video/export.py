"""Export selected COLMAP sections as independent PLY files and viewer points."""

import argparse
import json
from pathlib import Path

import numpy as np
import pycolmap as colmap


def _section(path: Path, destination: Path) -> list:
    model = colmap.Reconstruction(path)
    cameras = sorted(model.images.values(), key=lambda image: image.name)
    points = list(model.points3D.values())
    if not points or not cameras:
        raise ValueError(f"No reconstruction in {path}")
    xyz = np.array([point.xyz for point in points])
    rgb = np.array([point.color for point in points])
    rotation = cameras[len(cameras) // 2].cam_from_world().rotation.matrix()
    local = (xyz - np.median(xyz, axis=0)) @ rotation.T
    scale = np.percentile(np.linalg.norm(local, axis=1), 95)
    if not scale > 0:
        raise ValueError(f"Degenerate reconstruction in {path}")
    viewer = local[:, [0, 2, 1]] * [1, -1, -1] / scale
    model.export_PLY(str(destination))
    times = [int(Path(image.name).stem) / 100 for image in cameras]
    return [min(times), max(times), np.column_stack([viewer.round(4), rgb]).tolist()]


def _main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path)
    parser.add_argument("sections", type=Path, nargs="+")
    args = parser.parse_args()
    args.destination.mkdir(parents=True, exist_ok=True)
    clouds = [
        _section(path, args.destination / f"section-{i:02}.ply")
        for i, path in enumerate(args.sections, 1)
    ]
    (args.destination / "clouds.json").write_text(json.dumps(clouds, allow_nan=False))


if __name__ == "__main__":
    _main()
