# PLC video template (ISA-101 dark blue, isometric)

Reusable template for short PLC videos. Each video is one self-contained HyperFrames composition (1080x1920, GSAP timeline on `window.__timelines.main`).

## Look
- Palette: Bao's ISA-101 site palette (scada-isa101-hmi skill). Canvas #1E2A36, panels #2E3D4F, borders #4A5A6C, text #FFFFFF / #9FB0C2, accent steel blue #3F72A8 and #8FB8E8. Process objects stay gray; alarm colors (#CC3B33, #E8A33A, #F2D24B, #A98FD6) only for abnormal states.
- Isometric grid behind every scene; iso boxes, silos and racks from `theme/lib.js`.
- Code examples use Studio 5000 visuals: light ST editor with line numbers and Logix syntax colors, ladder rungs with XIC/XIO/OTE elements and instruction boxes (TON, CLR, MOVE...). Energized elements turn green as in online mode.

## Files
- `theme/theme.css`: colors, type, editor and ladder styles.
- `theme/lib.js`: `iso()`, `isoGrid()`, `isoBox()`, `isoSilo()`, `stEditor()`, `ladEl()`, `ladBox()`, `ladTag()`, `wire()`, scene and caption wiring.
- `videos/<name>/video.json`: brand line, duration, scene start/end list.
- `videos/<name>/narration.json`: `[start, end, text]` lines, used for captions and the voiceover.
- `videos/<name>/video.js`: what each scene draws and how it moves.
- `build.py`: inlines fonts, theme and scenes into one `index.html`.
- `tools/render-frames.js`: local frame capture with Playwright (fallback when HyperFrames render is not available).

## New video
1. Copy `videos/plc-basics` to `videos/<new-name>`.
2. Edit `video.json` (scenes), `narration.json` (script) and `video.js` (one block per scene).
3. `python3 build.py videos/<new-name> videos/<new-name>/index.html`
4. Render with HyperFrames (`npx hyperframes render`, 60 FPS) or with `tools/render-frames.js` + ffmpeg.
