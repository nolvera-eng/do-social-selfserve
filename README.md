# Social Templates: DigitalOcean

A self-serve tool for DigitalOcean social posts: event, model launch, partnership, product launch,
customer story and data chart designs. Pick a template and a layout, fill in the copy, add logos, photos or a screenshot, and
download it as a PNG or a looping video in one of three sizes:

- **Square**, 1080 × 1080: the social team's size for organic posts and videos.
- **Wide**, 1200 × 628 (1.91:1): LinkedIn and Meta single-image posts and ads, the same "wide" as kraken's
  static-ad skill. It's drawn at 2064 × 1080 with the Event screen compositions and saved at 1200 × 628.
- **Event screen**, 1920 × 1080: venue screens and YouTube.

Add `?format=wide` or `?format=landscape` to open in a size.

| Template     | Layouts                               |
|--------------|---------------------------------------|
| Event        | Cohosts, One speaker, Two speakers    |
| Model launch | List, Spotlight                       |
| Partnership  | Side by side, Stacked, Promo          |
| Product launch | Screenshot, Terminal                |
| Customer story | Quote, Stat                         |
| Data         | Bars                                  |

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
repo; put them in `atmosphere/` with a `manifest.json` and Mountain turns on. Animated, the mountain either
drifts (the camera slides slowly from side to side and pushes in a little) or is scanned (a band of the accent
color sweeps across its mesh). Either way it moves once per video and ends where it started, so it loops.

The teal and blue mountains and the filled terrain are bright where text sits low on the post. On those, a soft
scrim in the canvas color darkens the background just behind the text and logos, so small text keeps 4.5:1
contrast (WCAG AA); the rest of the background stays as it is. The Scan band never passes behind text. **Shade**
darkens the whole background.

**Color** (Foam, Algae, Lilac, Coral, Cerulean) tints the terrain, picks kraken's gradient and mountain family
(warm gradients with mountain-03, cool ones with the v-series), and in the kraken style sets the accent color.

**Text animation** (Fade in or Slide up) brings the logo, lines, pills and marks in one after another, and
some pieces keep building after they enter: stats count up, bars grow and terminal commands type out. With the
animated terrain the video starts with the entrance; with a still background the video is a short clip of it.
**Replay** plays it again in the preview; the PNG is always the finished post.

## Charts

**Data · Bars** is a chart post like the feed's benchmark explainers: a headline, an optional note on what's
measured, one bar per row and a source line. Type the rows in **Bars** as `Label | value`, one per line, and start
the row the post is about with `*`: its bar takes the accent color and the rest are muted. Values keep whatever
you type around the number (`92%`, `$4.41`, `1.2×`), and in videos the bars grow and the values count up.

Bars start at zero, and the longest one runs the full width. **Axis starts at** begins them somewhere else (like
`0.50` for a score where 0.50 is chance); the post then shows round-number ticks with dotted lines, and **Axis
label** says what's measured. The fit checks warn when a chart has no source, no highlighted row, values in mixed
units, a value below the axis start, an axis that doesn't start at zero without a label, or more rows than fit.
Data posts always ask for legal's sign-off before download. In **Customer story · Stat** the bars take `*` too;
without it the last row is highlighted, as before.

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
  pills run out of their box, a logo has color or is too dark to read on the post, or text has too little contrast
  against the background behind it.

The contrast check compares each text with the post drawn without its text, at five moments of the loop when the
background moves, against the brightest 5% of the pixels behind it. Text needs 4.5:1, or 3:1 if it's large. A 1080
post shows at about 390 px wide in a phone feed, so only text 67px or larger on the post (52px bold) counts as large.
Text in pills, boxes and windows sits on their own fill and isn't checked.

Boxes in Spotlight and Promo grow with their pills, up to the frame. Long speaker names shrink before they reach the next
speaker, and speaker titles wrap to two lines.

## Fixtures

`fixtures.html` shows every layout with short, typical, long and over-long copy (from `fixtures.js`) and lists the
problems each one has. Open it after changing a layout.

To show how the checks work, open `index.html?fixture=demo#event/speakers`: a two-speaker event post with one of each
kind of problem. Shorten the eyebrow and Download turns back on; shorten the venue and speaker 1's role and title and
the warnings clear. The headline counter stays red until the headline is 72 characters or fewer.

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
