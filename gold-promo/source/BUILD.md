# Build steps (ffmpeg + Playwright)
Segments (crop status/nav bars, speed): B=VID_..._319, A=VID_..._073
- s1 B 0-3s x1 | s2 B 10-22s x2 | s3 A 2-18s x2 | s4 A 20-40s x4 | s5 A 51-56s x1.25 | s6 B 26-36s x2
  `ffmpeg -ss START -t DUR -i IN -an -vf "crop=576:1160:0:55,setpts=PTS/SPEED,fps=30,scale=1080:-2" sN.mp4`
- concat -> montage.mp4; base.mp4 = blurred bg + montage scaled 746x1500 at (167,200), padded 3.5s before / 6s after
- `node render.js <dir-with-index.html> full` -> transparent PNG overlay frames; overlay on base.mp4 + music
