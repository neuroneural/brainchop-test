# Local corrections preview

[Try MindSnap](https://neuroneural.net/brainchop-test/corrections/?model=mindsnap&backend=webgpu) or [MindMap Fast](https://neuroneural.net/brainchop-test/corrections/?model=mindmap-fast&backend=webgpu) with WebGPU in Chrome. The example T1 loads automatically. For your own scan, open it and run a parcellation model first.

Press **E** or click **Correct** to draw. Lift the pen, choose a nearby label and open **Tune**. Balanced starts selected. Select Universal to compare how the same stroke changes the segmentation across slices. The two previews show the last two methods tried. Gold marks the pen and blue shows extra changes. Press E again to navigate. Undo restores the stroke in one step. Save exports the displayed result. Rerunning the model or reloading clears edits.

**Tune → Universal → Aggressiveness** replays the last stroke. Zero changes only the pen marks. **Default 50** restores the original Universal cutoff of 0.10. Moving right lowers the cutoff to −0.80 at 100, admitting less certain voxels. The slider changes a score threshold, so its scale is nonlinear in voxel count. It leaves the 6 mm radius and protected pen marks intact. The app reuses the latest stroke's scores until you draw again, undo or replace the scan. Switching back to Universal preserves the chosen level.

Universal supports foreground labels on MindMap, MindMap Fast and MindSnap. Learned supports six MindMap Fast labels. The picker marks fallback choices as Balanced, including background. The segmenter stays fixed. Check the surrounding slices before keeping an edit. More changed voxels can include more mistakes.

## Building

Run the existing root build first. Then run `bash corrections/build.sh` with Git, Node 24 and npm. To also test a stroke in installed Chrome on a WebGPU machine, run `BROWSER_TESTS=1 bash corrections/build.sh`.

The script checks out pinned public BrainChop and core revisions in a temporary directory. Each patch updates existing files, and the corresponding app or core folder provides new files. This keeps the experiment independent of the root app and requires no npm release. The build uses the locked core package for WASM assets and rebuilds its JS entry point and worker. The preview skips service worker registration, and the root worker bypasses the preview path.

The Pages workflow publishes the existing site and `dist/corrections/` together. Only compiled client assets and the public example scan are copied to that subdirectory.
