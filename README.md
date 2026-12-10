# Social Templates: DigitalOcean

A self-serve tool for DigitalOcean social posts: event, model launch, partnership, product launch and
customer story designs. Pick a template and a layout, fill in the copy, add logos, photos or a screenshot, and
download a 1080 × 1080 social post, or a 1920 × 1080 version for event screens, as a PNG or a looping video.

| Template     | Layouts                               |
|--------------|---------------------------------------|
| Event        | Cohosts, One speaker, Two speakers    |
| Model launch | List, Spotlight                       |
| Partnership  | Side by side, Stacked, Promo          |
| Product launch | Screenshot, Terminal                |
| Customer story | Quote, Stat                         |

Partner, customer and cohost marks are always logos (library logos as placeholders), each with a **Logo size**
slider (50–150%). For either, **Choose logo** picks one of the
white logos in `logos/` (exported from the shared Logos library in Figma, listed in `logos.js`; the 11 that carry
color stay out of the picker until white versions exist, see `NEEDS_WHITE` in `app.js`), or
**Upload logo** takes your own SVG or PNG.

**Background** is **Terrain**, **Glow** or **Mountain**. Terrain is drawn in code (Static); Animated flies
slowly over it or turns it on a turntable (`terrain-gl.js`, WebGL). Speed sets how fast it moves; over the
last seconds of the clip it crossfades into the frames just before the start, so the video loops seamlessly.
Glow and Mountain follow kraken's layer stack: the page gradient, the radial glow and the 70px dot grid, drawn in
code from kraken's values, plus (Mountain) a mountain from the kraken library. The mountain images aren't in this
repo; put them in `atmosphere/` with a `manifest.json` and Mountain turns on.

**Color** (Foam, Algae, Lilac, Coral, Cerulean) tints the terrain, picks kraken's gradient and mountain family
(warm gradients with mountain-03, cool ones with the v-series), and in the kraken style sets the accent color.

**Text animation** (Fade in or Slide up) brings the logo, lines, pills and marks in one after another, and
some pieces keep building after they enter: stats count up, bars grow and terminal commands type out. With the
animated terrain the video starts with the entrance; with a still background the video is a short clip of it.
**Replay** plays it again in the preview; the PNG is always the finished post.

## Video

**Download MP4** renders every frame in turn at 30fps and writes an H.264 MP4 with a stereo AAC audio track, the
social team's delivery spec. It uses the browser's own encoders (WebCodecs, in Chrome and Edge) and
[mp4-muxer](https://github.com/Vanilagy/mp4-muxer), loaded from jsDelivr the first time. **Sound** adds a music
track, looped to the video's length with a fade-out; without one the video gets a silent stereo track. Browsers
without WebCodecs record the preview in real time instead (MP4 or WebM, no audio).

## Before you download

Posts with partner, customer or cohost logos ask you to confirm the logo use was approved. Customer stories, and
posts with percentages, multipliers, prices or "free", ask you to confirm legal cleared them. Downloads stay off
until you tick them.

## Style

**Style** switches between **Kraken**, the default, and **Original**, this tool's first design, so the two can be
compared. Kraken uses Special Gothic and Geist Mono, kraken color tokens, the canonical DigitalOcean logo at kraken's
144–240px header width, and raises small text toward kraken's 1080 × 1080 storyboard sizes. Add `?look=original` to
open in the original style.

## Fit checks

After every change the post is laid out once more off screen and every piece is measured. Nothing is cut to make it
fit: text that doesn't fit at its smallest size is drawn in full and flagged with roughly how much to shorten. The list
under the preview says what's wrong, flagged fields are outlined in the form, and **Show problems** outlines them on the
preview (never in a download).

- Red: text runs off the edge of the post. Downloads stay off until it's fixed.
- Amber: text needs more lines than the layout holds, something comes within 30px of the edge, two pieces overlap,
  pills run out of their box, or a logo has color or is too dark to read on the post.

Boxes in Spotlight and Promo grow with their pills, up to the frame. Long speaker names shrink before they reach the next
speaker, and speaker titles wrap to two lines.

## Fixtures

`fixtures.html` shows every layout with short, typical, long and over-long copy (from `fixtures.js`) and lists the
problems each one has. Open it after changing a layout.

## Run

    python3 -m http.server 8020

Then open http://localhost:8020. Link to a layout directly with `#template/layout`,
like `#event/speakers`. Add `?solo` to see just the post at full size, and `?atmo=glow`, `?theme=coral` or
`?look=original` to start with a background, color or style.

## Change the design

Everything lives at the top of `app.js`: colors in `PALETTES`, fonts in `FONTS`,
templates and the fields each layout uses in `TEMPLATES`, default copy in `DEFAULT_COPY`,
terrain shape in `TERRAIN`. Each layout is one function in `LAYOUTS`, with positions in pixels
on the 1080 × 1080 post.
