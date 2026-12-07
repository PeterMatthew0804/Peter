"""Build one self-contained HyperFrames composition from theme/ + videos/<name>/.
usage: python3 build.py videos/<name> out.html
video dir: video.json {brand, duration, width, height, scenes:[[start,end],...]}, narration.json [[start,end,text],...], video.js (scene animations)."""
import base64, json, sys, os
root = os.path.dirname(os.path.abspath(__file__)); vd = sys.argv[1]
cfg = json.load(open(os.path.join(vd, 'video.json'))); nar = json.load(open(os.path.join(vd, 'narration.json')))
FONT = '/usr/share/fonts/truetype/dejavu/'
def ff(fam, w, f): return '@font-face{font-family:"%s";font-weight:%d;font-style:normal;font-display:block;src:url(data:font/ttf;base64,%s) format("truetype")}' % (fam, w, base64.b64encode(open(FONT + f, 'rb').read()).decode())
fonts = ff('PLC Sans', 800, 'DejaVuSans-Bold.ttf') + ff('PLC Sans', 400, 'DejaVuSans.ttf') + ff('PLC Mono', 400, 'DejaVuSansMono.ttf')
css = open(os.path.join(root, 'theme/theme.css')).read(); lib = open(os.path.join(root, 'theme/lib.js')).read(); vjs = open(os.path.join(vd, 'video.js')).read()
D = cfg['duration']; W, H = cfg.get('width', 1080), cfg.get('height', 1920)
scenes = ''.join('<div class="scene clip" id="s%d" data-start="%s" data-duration="%s" data-track-index="0"%s><div class="scene-content"></div></div>\n' % (i + 1, a, round(b - a, 3), '' if i == 0 else ' style="visibility:hidden;"') for i, (a, b) in enumerate(cfg['scenes']))
html = f'''<!doctype html>
<html lang="en" style="overflow:hidden;margin:0">
<head><meta charset="UTF-8" /><meta name="viewport" content="width={W}, height={H}" />
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@hyperframes/core/dist/hyperframe.runtime.iife.js"></script>
<style>{fonts}
{css}</style></head>
<body>
<div id="main" data-composition-id="main" data-width="{W}" data-height="{H}" data-start="0" data-duration="{D}">
<svg id="isogrid" width="{W}" height="{H}"></svg>
<div class="brand">{cfg['brand']}</div><div class="pbar" id="pbar"></div>
{scenes}<div class="cap" id="cap"></div>
</div>
<script>
{lib}
window.__timelines = window.__timelines || {{}};
var tl = gsap.timeline({{ paused: true }});
var TOTAL = {D}, SCENES = {json.dumps(cfg['scenes'])}, CAPS = {json.dumps(nar)};
gradients($("isogrid")); isoGrid($("isogrid"), 14, {{ ox: 540, oy: 960, s: 70 }});
wireScenes(tl, SCENES, TOTAL); wireCaptions(tl, CAPS, TOTAL);
tl.fromTo("#pbar", {{ scaleX: 0 }}, {{ scaleX: 1, duration: TOTAL, ease: "none" }}, 0);
{vjs}
window.__timelines["main"] = tl;
</script>
</body></html>'''
open(sys.argv[2], 'w').write(html); print('built', sys.argv[2], len(html))
