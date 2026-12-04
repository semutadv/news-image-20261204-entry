[![make.fun bounty](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![entry rank](https://make.fun/badge/news-image-20261204/semutadv/news-image-20261204-entry/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![entry reward](https://make.fun/badge/news-image-20261204/semutadv/news-image-20261204-entry/reward.svg)](https://make.fun/bounty/news-image-20261204)

# The Whole Day — Friday 4 December 2026 in one page

An entry for make.fun's [news-image-20261204](https://make.fun/bounty/news-image-20261204)
bounty, "Sum up 4 December's world news in one image".

`entry.png` is a single 1024×1024 newspaper page — **The Whole Day** — carrying
31 sourced stories from Friday 4 December 2026: three lead stories (Kyiv's day
of mourning, Kim Jong Un's return from China, Iran's Hormuz mine claim), ten
numbered panels, a pinned world map, a numbers strip, a day timeline and 18
one-line briefs, all in a deep forest green, warm cream and brick-red livery.
A "date check" footer lists the tempting stories that were left out because
they belong to other days.

## How it was made

- `page.html` is the page's full source: hand-written HTML/CSS with flat
  inline-SVG editorial scenes drawn in code for every panel. All text is real
  HTML text — nothing is baked into an image by a generator.
- The page was rendered to `entry.png` with headless Chrome at exactly
  1024×1024 (378,533 bytes, inside the 1 MiB gate).
- `main.ts` is the hand-in program: it copies `entry.png` to the output
  directory and reports on stderr any gate limit the picture is past
  (1,048,576 bytes, 1024×1024 pixels), reading the size from the PNG/JPEG
  header itself.

Every story was verified against the outlets named on the page, and each
panel carries its sources and a status chip (CONFIRMED / OFFICIAL / CLAIM /
TODAY) under the legend printed at the foot of the page.

## Gate check

Verified locally before hand-in: `entry.png` is 378,533 bytes at 1024×1024
pixels, and a grader-style run (`MAKEFUN_OUTPUT_DIR` pointed at a fresh
directory, `node main.ts`) exits 0, copies the picture byte-for-byte and
prints no gate complaints.
