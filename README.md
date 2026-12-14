# Social Templates: DigitalOcean

A self-serve tool for DigitalOcean social posts: event, model launch and partnership designs.
Pick a template and a layout, fill in the copy, add partner logos or speaker photos, and
download a 1080 × 1080 social post, or a 1920 × 1080 version for event screens, as a PNG or a looping video.

| Template     | Layouts                               |
|--------------|---------------------------------------|
| Event        | Cohosts, One speaker, Two speakers    |
| Model launch | List, Spotlight                       |
| Partnership  | Side by side, Stacked, Promo          |

Partner and cohost marks are always logos (library logos as placeholders), each with a **Logo size**
slider (50–150%). For either, **Choose logo** picks one of the
white logos in `logos/` (exported from the shared Logos library in Figma, listed in `logos.js`; the 11 that carry
color stay out of the picker until white versions exist, see `NEEDS_WHITE` in `app.js`), or
**Upload logo** takes your own SVG or PNG.

The background is a terrain drawn in code (Static); Animated flies slowly over it or turns it on a turntable
(`terrain-gl.js`, WebGL), and **Download MP4** records one clip (5–25 seconds) in real time (WebM in
browsers that can't record MP4). Speed sets how fast the terrain moves; over the last seconds of the
clip it crossfades into the frames just before the start, so the video loops
seamlessly.

**Text animation** (Fade in or Slide up) brings the logo, lines, pills and marks in one after another. With
the animated terrain the video starts with the entrance; with a still background the video is a short
clip of it. **Replay** plays it again in the preview; the PNG is always the finished post.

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
- Amber: text needs more lines than the layout holds, something crosses the frame line, two pieces overlap, pills run
  out of their box, or a logo has color or is too dark to read on the post.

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
like `#event/speakers`. Add `?solo` to see just the post at full size.

## Change the design

Everything lives at the top of `app.js`: colors in `PALETTES`, fonts in `FONTS`,
templates and the fields each layout uses in `TEMPLATES`, default copy in `DEFAULT_COPY`,
terrain shape in `TERRAIN`. Each layout is one function in `LAYOUTS`, with positions in pixels
on the 1080 × 1080 post.
