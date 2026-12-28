"""Reconstruct independent sparse sections from timestamped walkthrough frames."""

import argparse
from pathlib import Path

import pycolmap as colmap


def _main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("frames", type=Path)
    parser.add_argument("destination", type=Path)
    parser.add_argument("--range", nargs=2, type=int, metavar=("START_CS", "END_CS"))
    parser.add_argument("--focal", type=float, help="Fix focal length in frame pixels")
    args = parser.parse_args()
    images = sorted(f.name for f in args.frames.glob("*.jpg") if f.stem.isdigit())
    if args.range:
        start, end = args.range
        images = [name for name in images if start <= int(Path(name).stem) <= end]
    if len(images) < 2:
        parser.error("Select at least two timestamped JPEGs")
    args.destination.mkdir(parents=True, exist_ok=False)
    database = args.destination / "scan.db"
    options = colmap.IncrementalPipelineOptions()
    reader = colmap.ImageReaderOptions()
    if args.focal is not None:
        if args.focal <= 0:
            parser.error("Focal length must be positive")
        reader.camera_model = "SIMPLE_PINHOLE"
        # Read the encoded frame dimensions before fixing the principal point.
        from PIL import Image
        with Image.open(args.frames / images[0]) as frame:
            reader.camera_params = f"{args.focal},{frame.width/2},{frame.height/2}"
        options.ba_refine_focal_length = False
        options.min_model_size = 5
        options.mapper.init_min_num_inliers = 45
        options.mapper.init_min_tri_angle = 6
        options.mapper.abs_pose_min_num_inliers = 18
        options.mapper.abs_pose_min_inlier_ratio = 0.14
    colmap.extract_features(
        database, args.frames, image_names=images, camera_mode=colmap.CameraMode.SINGLE,
        reader_options=reader, device=colmap.Device.cpu,
    )
    pairs = colmap.SequentialPairingOptions(
        overlap=7 if args.focal else 5, quadratic_overlap=False
    )
    colmap.match_sequential(database, pairing_options=pairs, device=colmap.Device.cpu)
    models = colmap.incremental_mapping(database, args.frames, args.destination, options=options)
    if not models:
        raise SystemExit("No section registered. Try closer frame spacing or a shorter range.")
    for index, model in models.items():
        print(index, model.summary())


if __name__ == "__main__":
    _main()
