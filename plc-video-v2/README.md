# PLC short video v2 (60 s, 1080x1920, 60 FPS)

HyperFrames composition (`index.html`, root `data-composition-id="main"`, 60 s, GSAP timeline on `window.__timelines.main`).
`narration.json` holds the voiceover lines as `[start_s, end_s, text]`; on-screen captions use the same timing.

Render plan:
1. Generate a deep male English voiceover for each line with HyperFrames TTS.
2. Add each clip as an `<audio>` element at its start time, plus a quiet music bed.
3. Render at 1080x1920, 60 FPS, MP4.
