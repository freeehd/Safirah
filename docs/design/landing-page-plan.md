# Landing page — plan (Hirah Safi / Safirah)

Status: **plan, not built.** Audited 15 Dec 2026 against the running dev server, the shipped
component tree, the unshipped taste-kit draft and the client's image archive.

---

## 1. What is actually there right now

Two homepages exist in the repo. They are not the same page.

| | Live route (`/` on localhost:3000) | Draft (`components/landing/LandingPage.tsx`) |
|---|---|---|
| Source | `app/page.tsx` → `HomePageClient.tsx` | not imported anywhere (`grep` finds 0 importers) |
| Height at 1440 | 6,410px ≈ **7.1 screens** | 9,000px = **10 screens** (measured, `shots/tiles/sections.json`) |
| Sections | hero, stats strip, featured events, 3 tier cards, quiz band, 3 value cards, testimonial carousel, 8-row checklist, footer | hero, offers, how (2-screen pinned), why statement, who you work with, workshops, faq, book, footer |
| First impression | Kit email **modal over the hero**, no visible close, "Built with Kit" badge | hero photograph with a **solid cream card** carrying all the copy |

The draft is the better page and it is not what visitors see. Wiring it up is step 1 of the work,
not a redesign of the redesign.

## 2. Why it reads "cluttered and bulky" — with evidence

1. **A modal eats the first screen.** The Kit popup (`HomePageClient.tsx`, `kit-popup-beed771b1c`)
   covers the hero on load and dims the page. A premium coach site earns the email later; this one
   spends its first impression on a form.
2. **Card soup.** Live page: 3 photo/icon card grids (events, tiers, values) + an 8-row bordered
   checklist inside one giant white panel. Five modules, one shape, all on pastel grounds with the
   same 24px radius.
3. **The draft has the same disease, quieter.** Below the hero, 5 of 7 sections are the same
   two-column block (text left, picture/list/form right): offers, how, hirah, faq, book.
4. **The hero card covers the photograph.** Measured on `shots/layout/first-1440.png`: the copy sits
   in an opaque `--p-bg` panel (`layout.css` `.hero--photo:not([data-box="none"]) .hero__text`,
   padding `--s-7`), which hides the subject's torso and wastes the image's real negative space. It
   reads as a UI card on a photo, not an editorial cover.
5. **The best proof on the site is invisible.** `data/testimonials.json` holds three named, long,
   specific client quotes. The live carousel renders them as **screenshots with black redaction
   bars and emoji stickers**, cropped at both edges. The strongest copy the business owns is the
   least designed element on the page.
6. **The photography is mostly staged or synthetic.** See §5. Several "event" frames read as
   AI-generated on inspection (fused fingers on hands holding cups, inconsistent cup handles, one
   repeated smile). On a lifestyle-coach site authenticity *is* the product; one AI café photo at
   1440 costs more trust than a plain typographic section earns.
7. **Repeated copy and unverifiable numbers.** "Create a Business and Life You Genuinely Love"
   appears in the modal and again as a section headline. The 8-row checklist repeats what the quiz
   band already says. "98% success rate" appears in 5 components with no source; "500+ / 10 years"
   is at least stated consistently. One fact, one place, one wording.

**Judgement:** the problem is not the number of sections, it is that no two sections are allowed to
look different, and the real material (Hirah, the room, the quotes, the sessions) is either hidden
behind a card or missing.

---

## 3. The section plan

Ten sections, one screen each, no two sharing a composition. Nine is the floor: if the quiz band
folds into the offers list as a link, the page is 9 screens.

| # | id | One idea | Recipe (`sections-library.md`) | Picture | Screens |
|---|---|---|---|---|---|
| 1 | `hero` | who it is for, where, what it costs | `hero--photo`, `data-box="none" data-tone="dark"` | `hirah-smile-shrug.jpeg` | 1 |
| 2 | `proof` | a client says what changed | `quote-stat` | none (type only) | 1 |
| 3 | `offers` | three ways in, with prices | `services-list` (`ul.rows`) | `offer-portrait.webp` | 1 |
| 4 | `session` | what an hour in the room looks like | `photo-band` (full bleed) | `9.webp` — **unused today** | 1 |
| 5 | `how` | the three movements of an hour | `steps` (3 cards) | `step-notes`, `step-reading`, `step-plan` | 1 |
| 6 | `community` | the Toronto room, the next evening | `photo-pair` + a date line | `room-food.webp` + real event frame | 1 |
| 7 | `hirah` | who you are actually working with | `split` (letter + portrait) | `hero-library.webp` (today's hero, demoted) | 1 |
| 8 | `quiz` | free way to start if booking is too much | quiet band, one button | none | 1 |
| 9 | `faq` | the five objections | `faq` (rows, all open) | none | 1 |
| 10 | `book` | the transaction | `booking-form` + address | none | 1 |
| — | `footer` | close | `close-type` + `footer-columns` | — | 1 |

### What changes, against the draft

- **Hero:** keep the photograph, remove the cream box (§4). New image.
- **Why / statement band (`#why`):** **cut.** A full taupe panel for one sentence is the single
  emptiest screen on the page. Its line — "Faith, one honest hour and a written page" — becomes the
  lead's spine or the kicker above the quote in `#proof`.
- **How:** keep the three steps, drop `pinned-chapters`. A 2-screen pinned scroll on a coaching page
  is theatre; it also produced the duplicate "How a session runs" heading in every full-page capture.
- **Book:** drop the photo under the form (it is the AI café frame) and add the one line that removes
  friction: what happens after the form is sent.
- **Workshops → `community`:** promote Bloom & Belong from a thumbnail strip to a named section with
  the date, the price ($25) and one action. This is the only place the site shows a room full of
  women, which is what a lifestyle coach actually sells.

### What is cut from the live page

popup modal · stats strip · three tier cards · three value cards + tag pills · the 8-row "Shift to
Success" checklist panel · the testimonial carousel and its screenshot cards. The Kit form returns
as a single inline line in the footer ("One letter a month, no course pitch") — never a modal.

### Copy rules for the build

- h1 stays `Coaching for Muslim women` (32 characters — at the `photo` hero's limit).
- One hard fact above the fold: `$160 CAD`, in Toronto or on video.
- `500+ women, ten years` appears once, in `#hirah`. **"98% success rate" is dropped** unless the
  client can source it; unsourced percentages on a page selling trust are a liability.
- Prices, names and offers come only from the repo: $160 / $475 / $25, Rehab Marzouk Mahmoud,
  Miss Ali, Bloom & Belong, Golden Pearl Success Formula, Clarity & Strategy Session.

---

## 4. The hero: which photograph (tested, not guessed)

Built `shots/hero-casting.html` — five real hero compositions at 1440×900 with the actual h1, lead
and buttons — and shot it (`shots/cast/1440.png`). Ranked on legibility, subject separation and
whether it reads editorial or template:

| | Image | Dims | Result |
|---|---|---|---|
| **B** | `hirah-smile-shrug.jpeg` | 2048×1366 | **Winner.** Landscape frame, subject right of centre, hard dark glass grid behind the left half, warm subject against cool ground. White 80px h1 reads cleanly without a scrim. Most distinctive frame in the archive. |
| E | same file, `split` | — | Safe fallback. Text on flat ground, photograph in a tall frame right. Loses the cover feel, gains guaranteed contrast. |
| C | `hirah-city-profile.jpeg` | 1360×2048 | Strong place image, weak hero: subject small in the lower right, lead copy fights the window mullions. **Reassign to `#community`.** |
| A | `hero-library.webp` (current) | 1920×3122 | Beautiful, too calm: white type on a near-white room fails, and the subject sits behind the copy. **Demote to `#hirah`.** |
| D | `9.webp` | 6166×4111 | Best documentary frame in the archive, worst hero: type lands on faces. **Use as the full-bleed `photo-band`.** |

**Recommendation — B**, with the kit's own lever:

```
<section class="hero hero--photo" data-enter data-calm="left" data-box="none" data-tone="dark">
  --ly-pos: 52% 32%          /* desktop: her face right of centre, calm glass left */
  --ly-pos-phone: 58% 26%    /* phone: the photo is a 42svh band, words below it */
```

`data-box="none"` removes the solid panel (`layout.css` line 144) and switches the type to white on
the dark side (line 142). No scrim, no gradient — the layout forbids both, and the dense glass gives
the contrast honestly. Verify at 1024–1279 that her raised hand does not touch the h1's last line;
if it does, fall back to E (`split`) rather than nudging the copy into the picture.

**Phone behaviour** (unchanged by this plan, by the kit's design): photograph as a band under the
header, h1 and buttons beneath on the paper ground, hero ending on the button, never on a cropped
face.

---

## 5. Image archive — what is usable where

Measured from the files. "Used today" counts component imports.

| File | Dims | Reads as | Verdict / assignment |
|---|---|---|---|
| `hirah-smile-shrug.jpeg` | 2048×1366 | open-palmed, dark glass, confident | **hero** |
| `9.webp` | 6166×4111 | two women, notebook, flowers, pink sofa (real session) | **`#session` photo-band** — 0 uses today |
| `hirah-city-profile.jpeg` | 1360×2048 | standing, CN Tower, Toronto | **`#community`** (the one local-places frame) |
| `hero-library.webp` | 1920×3122 | white library room, seated, looking off | **`#hirah`** |
| `offer-portrait.webp` | 1200×1812 | cream blazer, pale hijab, portrait | **`#offers`** (keep) |
| `step-notes / step-reading / step-plan` | 1400×934 / 2070 / 934 | notebook, reading, page in hand | **`#how`** (keep, 3 cards) |
| `room-food.webp` | 1000×666 | table, flowers, treats | **`#community`** left frame |
| `room-table.webp` / `bloom-event-7.jpeg` | 1000×1336 / 1228×1641 | five women, café table, phone video call | **hold** — reads AI (fused fingers, merged cup handles). Do not run at 1440 until reshot. |
| `hirah-laptop.jpeg` | 1440×2048 | laptop + mic, working | online-session detail if `#book` needs one |
| `hirah-comfort-zone.jpeg` | 2048×1366 | hands, book, "Comfort Zone" title | skip — the printed book title competes with headlines |
| `main-1.png` / `main-2.png` | 1080×1080 | cut-outs, crossed arms, floral hijab | **not usable as-is**: hard elliptical bottom crop and a white fringe — they read as a sticker on cream. Would need a straight re-cut before an editorial hero. |
| `1.webp` | 3583×5344 | desk, mic, terracotta hijab (live hero today) | keep for `/about` |
| `8.webp` | 6720×4480 | café flat-lay, notebook + latte | detail only; not a hero |
| `bloom-event-2/3/5.jpeg` | ~850×1280 | solo styled portraits with books | not event evidence — do not label them as community |
| `flower1/2.webp`, `bouqutes.webp` | 1402×1122 | florals | available as ground accents only |
| `refreshments-1…7.jpeg` | 853×1280 | catering, drinks | detail frames for an event page, not the homepage |

**Shot list to commission** (the page is honest without them, but weaker):
1. Bloom & Belong, three wide frames of the table with the group mid-conversation (replaces the AI frame).
2. One 16:9 of Hirah at a table with a client, unposed, natural light.
3. The Toronto in-person corner/room, landscape.
4. Release forms for the two named client quotes.

---

## 6. Build order

1. Wire the draft: `app/page.tsx` renders `components/landing/LandingPage.tsx`. The 8 components
   `HomePageClient` imports are imported by nothing else (verified), so the old homepage can leave
   the route without touching `/about`, `/services`, `/events`.
2. Hero: new image, `data-box="none" data-tone="dark"`, crop positions per §4.
3. Cut `#why`, retitle `#workshops` → `#community`, drop `pinned-chapters` for `steps`.
4. Add `#proof` (`quote-stat`) using the Rehab quote trimmed to ~28 words, name and city.
5. Add `#session` (`photo-band`) on `9.webp`; keep `#offers` and `#how` as they are.
6. Inline the Kit list in the footer, delete the popup script.
7. Update `app/page.tsx` metadata only where it repeats or contradicts the new page (§3 copy rules).

## 7. Verification (the skill's own checks, on the built page)

```
copy-lint · consistency --widths 1440,1024,820,768,390 · check.mjs --sizes 1440x900,1024x768,820x1180,768x1024,390x844
shoot 1440/1024/820/768/390 · perf · gate
```

Pass conditions I will hold myself to: hero fills the first screen alone at all five widths with its
button inside it; no section neighbour's heading peeking; every visual renders at 390; no caption
under a picture; one button pair; the quote section is type-only and never a card; `GATE: PASS`.
Reported honestly, including anything I could not verify on a real device.

## 8. Decisions I need from you

1. **Hero:** B (full-bleed dark glass, white type) or E (split, photo in a frame)? I recommend B.
2. **Kit popup:** remove entirely, or keep it but only after a first scroll? I recommend inline-only.
3. **Quiz band:** keep as its own screen, or fold into `#offers` as one link and ship 9 screens?
4. **"98% success rate":** drop, or does it have a source I can cite?
5. **Bloom & Belong:** may I use the café group frame knowing it reads AI at large size, or do we run
   the section type-only until the client sends real photographs?
