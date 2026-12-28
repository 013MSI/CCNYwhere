# Build a walkthrough review

Area: `maps`

Use a phone recording to create a local 2D and 3D schematic with editable labels, frame evidence and optional sparse 3D scans.

## Before you start

- Run commands from the repository root on macOS with Swift, Python 3.13 and a browser.
- Put the recording in `videos/`. The example uses `videos/walkthrough.mp4`. Choose a fresh output directory per recording. Keep all derived data under `output/`.
- The prototype requires a human to trace the hallway and place door markers. OCR suggests text. Reconstruction provides separate points for inspection. Neither produces a verified floor plan.

## Steps

1. Prepare Python for the reconstruction tools. The editor build uses only the standard library.

   ```sh
   python3.13 -m venv .venv
   source .venv/bin/activate
   python -m pip install -r scripts/video/requirements.txt
   review=output/walkthrough
   mkdir -p "$review"
   ```

2. Extract a preview every two seconds, OCR frames every half second and detail frames every fifth of a second. The final two arguments are the interval in hundredths of a second and maximum image dimension in pixels. The filename `00200.jpg` means 2.00 seconds.

   ```sh
   swift scripts/video/frames.swift videos/walkthrough.mp4 "$review/320" 200 320
   swift scripts/video/frames.swift videos/walkthrough.mp4 "$review/1440" 50 1440
   swift scripts/video/frames.swift videos/walkthrough.mp4 "$review/1920" 20 1920
   swift scripts/video/ocr.swift "$review"/1440/*.jpg > "$review/readings.tsv"
   ```

3. Review the preview sequence for intersections, turns and repeated views. Compare OCR readings against multiple detail frames. The TSV records filename, text, confidence and normalized center coordinates from the upper left. Use a temporary numeric ID for uncertain doors. Keep a note about any possible duplicates or occluded entrances.

4. Run sparse reconstruction. The first pass matches sequential frames with a shared camera. Check registered images and camera motion before selecting sections. In the prototype, long straight stretches showed drift. A second pass used more frequent frames at lower resolution, then shorter time ranges. The example focal length was an estimate for a 540 × 960 frame. Omit it for other cameras unless you have an appropriate estimate.

   ```sh
   python scripts/video/reconstruct.py "$review/1440" "$review/sparse"
   swift scripts/video/frames.swift videos/walkthrough.mp4 "$review/960" 20 960
   python scripts/video/reconstruct.py "$review/960" "$review/dense-pass" --focal 800
   python scripts/video/reconstruct.py "$review/960" "$review/cut" --range 200 760 --focal 800
   ```

5. Export the numbered model directories you selected. Adjust the paths to match the models actually produced. Each section gets its own PLY file. The viewer normalizes each cloud independently. The scans have no common scale or alignment. Skip steps 4 and 5 for a schematic alone.

   ```sh
   python scripts/video/export.py "$review" "$review/sparse/0" "$review/cut/0"
   ```

6. Write `layout.json` inside the review directory. This synthetic example uses a clockwise outline in arbitrary units, with x increasing rightward and y downward. Each marker contains an ID or landmark name, x, y, frame time in hundredths of a second, review note and the axis along the wall. Use existing detail frames. Keep IDs stable and give each recording a unique storage key.

   ```json
   {
     "key": "ccnywhere.example.v1",
     "title": "Example hallway",
     "hall": [[0, 0], [8, 0], [8, 2], [0, 2]],
     "doors": [
       [1, 2, 0, 200, "Check the plaque", "x"],
       ["Stairs", 8, 1, 400, "Sign visible at the end", "y"]
     ]
   }
   ```

7. Build and open the local page. Keep the `1920/` directory beside it for frame links.

   ```sh
   python web/build.py "$review"
   open "$review/Hallway.html"
   ```

8. Click a marker to review the source frame. Double-click to edit. Enter or clicking away saves to both views. Escape cancels. Use **Export labels** before changing browsers or paths. Use **Import labels** to restore the file, or pass `--labels videos/review-labels.json` to the build command to seed the page. Existing browser edits take precedence over embedded labels.

## Preview routes across floors

To enable the planner, add a `routing` property to the layout from step 6 before building. This example duplicates the same hallway across three floors. The stairs serve all three.

```json
{
  "routing": {
    "floors": ["Floor 1", "Floor 2", "Floor 3"],
    "source": 2,
    "walks": [[[2, 1, "D01"], [7, 1, "Stairs"]]],
    "connectors": {
      "Stairs": {"type": "stairs", "stops": [0, 1, 2]}
    }
  }
}
```

- List floors from lowest to highest. The first index is zero. `source` identifies the floor with recorded frames. Other floors start with independent temporary labels. Keep the floor order stable once you have saved edits.
- Each walk connects consecutive coordinates in both directions. Repeat a coordinate at a junction to connect walks. Attach each marker once by adding its ID after the coordinates of its hallway approach. Use `D01` for numeric marker 1. Check that every segment, including the short approach to a door, lies inside the hall.
- Use `stairs` or `elevator` for each connector. List only actual stops. For example, an elevator with `[0, 2]` bypasses Floor 2. Add a marker and a corresponding approach for each additional connector. Rebuild after changing the layout.
- Select **Start location** and **Destination room**, or select markers and use **Start here** and **End here**. Choose a floor-change preference and press **Show route**. **Route floors** displays the 2D plans in travel order. In **3D model**, select a floor to reveal its door labels. Blue arrows show the walking direction and purple lines show floor changes.
- Routes use schematic distances and a cost of four layout units per floor. The directions assume you start facing into the hallway. These previews cannot establish travel times, accessibility or safe routes.

## Check the result

Switch between the map and model, reload and confirm that the edit persists. Check each available scan in **Scan points**. Run `git status --short` to verify that the recording, labels and generated files stay private.

To test the editor without a recording, run the synthetic smoke test. Set `CHROMIUM_PATH` to use an existing Chromium executable instead of installing one.

```sh
python -m pip install playwright
python -m playwright install chromium
python web/test_editor.py
```

## If it fails

- If extraction skips a timestamp, choose a nearby existing frame for the marker.
- If a scan fails to register, try a shorter range with overlapping views and a fresh destination. Leave uncertain sections separate.
- If the browser blocks local storage, export your edits before leaving the page.
- If the layout changes significantly, use a fresh key to avoid assigning previous labels to different doors.
