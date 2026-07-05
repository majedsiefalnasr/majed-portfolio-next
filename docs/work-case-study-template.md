# Work case study — lean template

Copy this to `content/work/<slug>.mdx` and fill it in. The filename is the URL
(`/work/<slug>`). Structure is deliberately **lean**: hero → metadata → one
visual → Challenge → Approach → Result → next project. A reader should get the
whole story in one scroll, ~60–90 seconds.

Keep prose tight. Cut anything that isn't the challenge, what you did, or what
changed. Depth lives in the metrics and the visuals, not in word count.

---

## 1. Frontmatter (the contract)

Every field maps to `WorkFrontmatter` in [types/work.ts](../types/work.ts).
Required: `title`, `description`, `tags`, `metrics`. Everything else is optional
but the lean header reads best with `client`, `role`, `locationYear`, `scope`.

```yaml
---
title: Project Name
description: One sentence — what it was and the single biggest outcome.
# Listing + hero visuals (drop images in public/work/<slug>/)
cover: /work/<slug>/cover.png
deviceType: desktop          # desktop | tablet | mobile — picks the frame
covers:
  desktop: /work/<slug>/screenshot.png
  # left / right: optional flanking shots for the multi-device hero
accent: "#cfe0ff"            # brand tint for the showcase wash/glow
banner: "#2f6bff"            # full-bleed fill on the /work listing row
# Header metadata strip (Client · Role · Year · Scope · Tools)
client: "Client / Company"
role: "Lead Product Designer"
locationYear: "Remote, 2025"
scope: "UX Research, UI Design"
tools:
  - Figma
  - React
# Taxonomy + listing
tags:
  - UX/UI
  - B2B SaaS
order: 1                     # priority — lower sorts earlier everywhere (/work + home stack)
featured: true               # true = include in the home "amazing?" project stack + "skilled enough?" showcase; false = /work listing only
# metrics: the headline stats — shown via <MetricBlock /> in the Result section
metrics:
  - value: "-88%"
    label: Quote time
  - value: "+18%"
    label: Win rate
# demo: true                 # only for placeholder/sample cases — renders a "Demo" tag
---
```

---

## 2. Body (the lean spine)

Four blocks. No more. Each `##` becomes an in-page heading. Lead with one
plain-language sentence of context, then the three named beats.

```mdx
A one-line setup: what this product is and who it's for. No preamble.

## The challenge

Two to four sentences, or up to three bullets. State the real problem and the
constraint that made it hard. End on the goal you were hired to move.

## The approach

What you actually did and the key decision behind it. Two to four sentences or
a few bullets. Drop in one visual that proves the work:

<DeviceMockup url="app.example.com">
  <img src="/work/<slug>/screenshot.png" alt="Describe the screen and what it shows" className="absolute inset-0 h-auto w-full object-top" />
</DeviceMockup>

<!-- or a flat image / side-by-side: -->
<!-- ![Alt text](/work/<slug>/wireframe.png) -->
<!-- <ImageGallery columns={2} images={[{ src, alt }, { src, alt }]} /> -->

## The result

One sentence on what changed, then the numbers:

<MetricBlock
  metrics={[
    { value: "22 min", label: "Median quote time (was 3.1 h)" },
    { value: "+18%", label: "Quote win rate" },
    { value: "92%", label: "Task success (was 58%)" },
    { value: "81", label: "SUS score (was 54)" },
  ]}
/>
```

---

## 3. Available MDX blocks

Registered in [components/mdx/mdx-components.tsx](../components/mdx/mdx-components.tsx):

| Block | Use for |
|-------|---------|
| `<MetricBlock metrics={[…]} />` | Row of headline stats. Best in **Result**. |
| `<DeviceMockup url="…">…</DeviceMockup>` | Framed screenshot of a live screen. |
| `<ImageGallery columns={2|3} images={[…]} />` | Side-by-side wireframes / boards. |
| `![alt](path)` | Single full-width image (zoomable). |
| `> quote` | Pull-quote for the problem statement or a testimonial. |

---

## 4. Rules of thumb

- **One scroll, one story.** If a section needs a wizard of sub-headings, it's
  too deep for the lean template — cut it.
- **Every image earns its place.** Show the artifact that proves the claim, not
  decoration.
- **Numbers beat adjectives.** "Cut quote time 88%" not "dramatically faster".
- **Always pair before/after** in metric labels where you have it (`was 3.1 h`).
- The deeper, full-process format still lives in
  [content/work/atlas-freight.mdx](../content/work/atlas-freight.mdx) if a
  flagship case ever warrants it.
