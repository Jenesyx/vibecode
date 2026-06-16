# Drop your real assets here

The site renders with grayscale placeholders until you add these. Swap them in, then
update the matching paths in `lib/assets.ts` (commented instructions are in that file).

| File                     | What it is                          | Aspect / size        |
| ------------------------ | ----------------------------------- | -------------------- |
| `hero.mp4`               | The scroll-scrubbed hero video      | 16:9, 1920×1080, ~6s |
| `hero-poster.jpg`        | First frame of the hero video       | 16:9, 1920×1080      |
| `products/01.jpg`        | Nocturne 01                         | portrait 3:4, ≥1200×1600 |
| `products/02.jpg`        | Méridien GMT                        | portrait 3:4, ≥1200×1600 |
| `products/03.jpg`        | Atlas Chronograph                   | portrait 3:4, ≥1200×1600 |
| `products/04.jpg`        | Solaire Skeleton                    | portrait 3:4, ≥1200×1600 |
| `craft-macro.jpg`        | Movement / finishing macro shot     | 4:5, ≥1200×1500      |
| `case-detail.jpg`        | Case-band detail (one spec tile)    | square, ≥900×900     |

## Re-encode the hero video for smooth scrubbing (important)

Browsers only scrub `currentTime` smoothly when the video is keyframe-dense. After you
generate the 6s video, re-encode it so every frame is a keyframe:

```bash
ffmpeg -i source.mp4 -an -vf "scale=1920:-2,fps=30" \
  -c:v libx264 -g 1 -keyint_min 1 -pix_fmt yuv420p -crf 20 hero.mp4
```

Then grab the first frame as the poster:

```bash
ffmpeg -i hero.mp4 -vframes 1 hero-poster.jpg
```

Keep `hero.mp4` under ~8 MB. Once `assets.heroVideo` points to `/hero.mp4`, the hero pins
and scrubs the footage as the visitor scrolls.
