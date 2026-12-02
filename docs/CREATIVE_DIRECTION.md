# ARDEM — Creative Direction

**Where Elegance Becomes Eternal.**

## 1. The idea in one line

**Light is the protagonist.** Every piece on the site is *found* by light: a spotlight opening in darkness, a jeweller's loupe travelling over a stone, a narrow beam falling on velvet. The page behaves like a darkened private salon, and scrolling is the act of bringing the lamp closer.

That single idea gives the site its signature moments (spotlight → loupe → beam) and also tells every other element to stay quiet. The interface stays plain so the light carries the drama.

---

## 2. The photography

The site uses ARDEM's own product photography: one styled photograph per model, 21 models, from the product Drive (one folder per model, named with its model code). Every photograph shares one house style: white or pink-veined marble, soft peach and pink roses behind, a high-key daylight look, mostly 3:4 portrait. One photograph is a 3:2 landscape (the V Stern ring, with **ARDEM engraved inside the band**), and one is on a plain white background (the Almond-Claw Solitaire).

The photographs are bright; the site is a dark salon. That contrast is the point: each photograph is hung and lit like a picture in a darkened room. The spotlight, loupe and beam are the moments when the light reaches the photograph.

| Collection | Pieces (model codes) |
|---|---|
| Bridal | ES004005, ES004003, AR002401, ES004001, ES004016, ES004004, ES004002, ES004009, ES004010, ES004012 |
| Coloured Stones | ES004006 (emerald), ES004014 (ruby), GR003003 (blue topaz), GR003002 (V Stern) |
| Statement Pieces | GR003001, ES004011, ES004015, ES004008, ES004007, AR002402, GR003002 |
| Bands & Bracelets | ES004013 (Su Yolu bracelet), ES004012, AR002402 |

The four collections replace the brief's "Rings / Necklaces / Statement / Bridal": the catalogue has no necklaces yet, so an empty Necklaces collection would have been a broken promise. English piece names are translations of the Turkish model names, which each piece page also shows. Descriptions state only what is visible in the photograph or written in the model name; no metal purities, carat weights, prices or stock appear (the 585 hallmark is mentioned only where it is visible in the photograph).

---

## 3. Narrative — six chapters, one evening

| Time | Brief's emotion | Chapter | Piece | What happens |
|---|---|---|---|---|
| 0–3 s | Intrigue | **I · The Arrival** | V Stern Ring (GR003002) | Total black. A warm spotlight opens on the white stone at the point of the V. On wide screens the photograph is lit on the right and the name stands in the dark on the left; on phones the photograph fills the top two thirds and the name sits beneath it. |
| 3–15 s | Desire | **I → II** | Crossover Halo Solitaire (ES004005) | Scrolling pulls the camera back until the whole ring and the ARDEM engraving stand in the light. In **The Art of Brilliance** a jeweller's loupe tours the next ring in near darkness: the centre stone, the halo, the crossing bands. |
| 15–40 s | Discovery | **III · The Emerald Experience** | Oval Emerald Ring (ES004006) | The black warms into emerald under drifting champagne light. The ring opens out of the dark, the camera eases toward the stone, and two close-ups follow. |
| 40–70 s | Emotional connection | **IV · The Poetry of Gold** | Star Ring (GR003001) | Light rises into an ivory room. The yellow-gold star ring floats and the camera pushes in on the stone-set star at its front. |
| 70 s + | Climax | **V · The Eternal Promise** | Classic Solitaire (ES004003) | Darkness. A narrow beam finds the stone, the camera dollies in, and the light widens until the photograph hangs as a tall lit panel: "Some Moments Are Forever." |
| | Conversion | **VI · The ARDEM World** | Four collection covers | The collections hang like a small exhibition, then the name gathers itself: **ARDEM — Elegance Is Eternal.** |

---

## 4. Design system

### Colour

| Token | Hex | Role |
|---|---|---|
| Obsidian Black | `#0B0B0D` | Default salon; Chapters I, II, V |
| Warm Ivory | `#F7F3EB` | The ivory room (IV), appointment page, yellow- and rose-gold piece pages |
| Champagne Gold | `#C6A46B` | **Light only**: hairlines, chapter numerals, the loupe rim, button fill on hover, particles |
| Gold, deep | `#85693A` | Gold for text on ivory (4.6:1 contrast; brand gold on ivory is too faint to read) |
| Emerald Green | `#0D5946` / night `#062820` | Chapter III and the emerald piece page only |
| Soft Platinum | `#D8D8D6` | Secondary text on dark, at 74% and 42% |
| Champagne atmosphere | `#17130D` | Black warmed by gold light, for the finale and appointment bands |

Rules: gold never fills large areas. Emerald appears only where the emerald is. Light rooms paint their own background with gradient edges (light rising from above, dimming below), so the page never washes through grey between ivory and black.

### Type

- **Cormorant Garamond** (300/400/500, italic 300/400): everything *spoken*: the name, chapter lines, piece names, the roman chapter numerals.
- **Inter** (variable): everything *functional*: body, captions, form fields, buttons.
- Scale: display `clamp(2.6rem, 5.4vw, 5.6rem)` / title `clamp(2.2rem, 3.6vw, 3.6rem)` / italic subline `clamp(1.25rem, 1.7vw, 1.6rem)` / body 16px at 1.7 line height, 34em measure / small 13px.
- The **wordmark** is Cormorant 300 with 0.2em tracking, optically recentred. In the finale it animates from 0.55em tracking to 0.2em: the name "gathering itself".
- **Navigation** is the only all-caps, tracked text (0.28em), as the brief asks. Everything else is sentence or title case. There are no tracked eyebrow labels above headings.
- Fonts are self-hosted (latin + latin-ext, so Turkish and European names render correctly) and preloaded.

### Layout

- **Museum hang**: large photographs, generous margins, wall-label captions (a hairline, then name and collection). Asymmetric pairs instead of card grids.
- Chapters alternate their spreads (text left / image right in III; image left / text right in IV), and the gallery staggers four frames of different proportions across a 12-column grid.
- Max content width 1320–1440px; full-bleed for cinematic scenes.

### Components

- **Primary button**: 1px gold rule; on hover a gold fill rises from the bottom and the text turns obsidian.
- **Secondary link**: a short gold hairline that extends to full width on hover.
- **Chapter mark**: italic roman numeral in gold, a hairline, then the chapter name. Used because the home page genuinely is a sequence.
- **Chapter index** (≥1440px): fixed roman numerals at the right edge; shows the current chapter and jumps to any chapter.

---

## 5. Motion language

One principle: **motion is camera and light, never decoration.** There are no generic fade-up-on-every-block entrances. Each chapter has one orchestrated move.

| Chapter | Technique | Detail |
|---|---|---|
| I | Pinned (140% desktop / 100% mobile), scrubbed | Radial mask centred on the stone (computed from the cover-fit maths so it tracks on every screen); intro opens it over 2.8s with a defocus rack and one glint; scroll adds radius, pulls the camera from 1.55× to 1× (0.9× on portrait), fades the copy, then dims |
| II | Pinned (280% / 220%), scrubbed | A real magnifier: a circular window showing the same photo at 2.3× (2.6× on mobile), tweened between named focal points; the shade over the base image lifts per stop; headline words rise from masks (GSAP SplitText) |
| III | Scrubbed reveal + parallax | `clip-path` inset opens, inner image settles from 1.28× then eases toward the stone; silk backdrop drifts at a different rate; close-ups wipe in |
| IV | Scrubbed push-in + ambient float | A 3–4s sine float; parallax drift; a slow push-in (to 1.8×) toward the stone-set star |
| V | Pinned (220% / 170%), scrubbed | Beam (soft-edged clipped shaft, blurred outside the clip), dolly to 1.18×, mask from 6vmin to full; particles confined to the beam |
| VI | Triggered reveals | Frames wipe up once; wall labels follow; the wordmark's tracking is scrubbed |

**Scroll** uses Lenis, driven by GSAP's ticker and updating ScrollTrigger every frame, on the native scroll position (no transformed wrapper), so the scrollbar, keyboard, anchor links and find-in-page all keep working. Touch devices keep native scrolling. If a visitor scrolls during the opening, the intro speeds up 3× rather than fighting the scroll.

**Reduced motion**: no smoothing, no pins, no particles, no grain animation; every chapter renders in its final, fully lit composition. **No JavaScript**: the same fully lit static page. A boot script reveals intro content after four seconds if the motion system never starts.

---

## 6. The six effects

| Effect | Implementation | Restraint |
|---|---|---|
| Film grain | 256px transparent noise tile, translated in 5 steps at 0.9s | Only in dark scenes (I, II, III, V); static on low-power devices |
| Light particles | One canvas per scene, pre-rendered sprite, ≤1.5× pixel density | About 30 motes on desktop, 15 on phones, half on low-power; confined to the beam in V; paused off-screen and in background tabs |
| Vignette | Radial + bottom gradient overlay | Hero compositions only (I, V) |
| Editorial glass | Smoked surface + 18px blur + one gold hairline, no radius | Navigation only; tone switches to ivory glass over light rooms |
| Colour atmospheres | One fixed colour field scrubbed between dark atmospheres; light rooms carry their own gradient edges | Never lags behind content; never washes grey |
| Scroll pacing | ScrollTrigger + Lenis; three pins only | No scroll-jacking elsewhere; navigation hides on the way down and returns on the way up |

---

## 7. Copy

Headlines and sublines are the brief's own words. Everything else is written to be plain and functional: captions say what you are looking at ("Four claws: the stone sits high, open to light from every side"), and buttons say what happens ("Book a Private Appointment", "Quick view", "Examine with the loupe"). The appointment form never claims to have sent anything it didn't send.

## 8. Deliberately not done

- No invented prices, certifications, gem specifications, stock levels, founding dates or heritage claims.
- No sparkle overlays, lens flares, gradient text or glassmorphism cards.
- No redesigned jewellery: every frame on the site is one of ARDEM's own product photographs or a crop of one.
