# AVIORA — Design System

AVIORA (游友汇) plans high-end, tailor-made journeys through China for international travellers. The system is built for that promise: calm, generous pages that feel considered rather than sold, an inquiry-first path instead of a checkout, and the same quality in English, Chinese and Arabic.

The brand is **quiet luxury, editorial, China-specific**: warm paper and deep navy, gold used as a mark rather than a fill, one cinnabar (朱砂) signal borrowed from the seal, a contemporary serif for headlines and a clean sans for reading. There is **no logo yet**: set the name in type (the SiteHeader wordmark). Do not draw a logo or a seal mark.

## Using this system
- Load `tokens.css`, then `components/bundle.css`, React 18 and `components/bundle.js`; mount components from `window.Ds_9df278`. Read `components/<Name>/README.md` before using a component.
- Set `data-theme="light"` (Paper) or `data-theme="dark"` (Night) on `<html>`. Every colour token switches; components need no changes.
- Set `lang` on the page or section (`en`, `zh-Hans`, `ar`) and add `dir="rtl"` for Arabic. The stylesheet swaps families, drops tracking and uppercase, and mirrors arrows, chevrons and timelines.
- Take every colour, spacing step, radius, shadow and size from `tokens.json` by name: `text-body` on `surface-page`, `action-primary` for Start planning, `section-y` between sections, `radius-none` on cards, `target-min` for anything clickable. Never paste hex values.
- `components/bundle.css` holds only what tokens cannot: photo overlays (`--overlay-hero`, `--overlay-caption`, `--overlay-navy`), motion (`--ease-*`, `--dur-*`), small-screen type steps, language rules and the `av-*` component classes.

## Content fundamentals
- **Voice:** calm, expert, warm. We speak as "we" to "you", and we sound like a friend who lives there: "We'll meet you at the pier", "Your guide grew up in Yangshuo". Specific beats superlative; never "unforgettable", "breathtaking", "once in a lifetime".
- **Promise, then proof:** a claim sits next to its evidence (a guest quote, a number, a named guide). Use TrustBar and StatBand only with real, sourced items.
- **Inquiry first:** primary actions are "Start planning", "Enquire", "Speak to a specialist". Never "Book now" for tailor-made trips. Always show a human route: phone or WhatsApp, and a reply time ("within one working day").
- **Headings:** short, Title Case in English, often a place or a promise: "The Yangtze, Slowly", "Journeys We Love". One italic accent word is allowed in English. Write headings that still make sense quoted on their own (they are what search and AI answers lift).
- **Prices:** always a guide: "From $5,400 per person". Amounts in the serif, never bold; units muted.
- **Itinerary copy:** labelled meta ("Overnight:", "Transport:"), en-dash routes ("Hotel – Wu Gorge – hotel"), dates as "22 Dec 2026", ranges as "15 to 19 December 2026".
- **Chinese (中文):** written for the reader, not translated word for word. Full-width punctuation (，。「」), no italics, no letter-spacing, no uppercase. Dates as 2026年12月22日.
- **Arabic (العربية):** right to left, formal Modern Standard Arabic, Western digits for prices and dates are acceptable for this audience. No tracking, no italics, no uppercase.
- **No emoji.** Unicode only for → in links and ★ in ratings.

## Visual foundations
- **Colour:** two themes. **Paper** is the default: `paper-100` ground, `paper-50` raised cards, `paper-200` tinted sections, `navy-900` ink for headings and the primary button, `stone-800` body text. **Night** inverts to a `navy-950` ground with `paper-100` headings and gold (`gold-400`) as the primary action. Gold is a mark: rules, numerals, the current stop, eyebrows (`text-accent`). Cinnabar (`signal`) appears once or twice a page at most: the marker bar, a scarcity badge, cruise routes. Navy panels (`surface-brand`) carry the booking bar, feature splits, the counter band and the enquiry panel; inside them use `text-on-brand`, `accent-on-brand` and `signal-on-brand`.
- **Contrast:** every text pair named in a token note is 4.5:1 or better in both themes (most are 7:1 and up); borders and marks that carry meaning are 3:1 or better.
- **Type:** Newsreader (variable, 200–800) for every heading, price and numeral, at 400–500, tightly tracked at display sizes. Instrument Sans (400–700) for body at 17/1.7, labels and buttons; buttons and eyebrows are uppercase with 0.06–0.16em tracking in English only. Chinese uses Noto Serif SC for titles and Noto Sans SC for text, self-hosted and subset to the 7,579 characters of GB2312 plus punctuation (rarer characters fall back to PingFang SC or Microsoft YaHei). Arabic uses Noto Naskh Arabic for titles and IBM Plex Sans Arabic for text. Reading text stays within `container-text` (680px).
- **Layout:** 1200px container, 32px gutter, `section-y` (120px) between sections on desktop and `space-9` (96px) on small screens. Space is part of the brand: when in doubt, add air, not elements. Centred `rule` headings for browsing; start-aligned `marker` headings for editorial and itineraries. Bento grids for destinations; full-bleed bands for the feature split, counter band and planning band.
- **Corners:** square. `radius-sm` (2px) on buttons, inputs and badges; `radius-pill` on tags and the language switch; `radius-round` on discs, avatars and route stops.
- **Cards:** raised paper, a 1px `border-default` edge, no shadow at rest. On hover the card lifts 4px with `shadow-card` and the photo zooms to `photo-zoom` over 700ms.
- **Shadows:** low and diffuse. The strong ones are `shadow-panel` (the booking bar floating over a hero) and `shadow-float` (dialogs, toasts).
- **Imagery:** real places in natural, slightly warm light: karst rivers at dawn, gorges, old towns, tea terraces, quiet interiors. People in context, never posed stock. Full-bleed or edge to edge with 12px gaps. White type on a photo always sits on an `--overlay-*` gradient.
- **Glass:** only `glass-navy` (headers over a hero) and `glass-paper` (chips and badges on photos), with `blur-glass`.
- **Motion:** ease-out; 150ms for colour, 300ms for lifts, 700ms for photo zoom and the rise-in reveal. No bounce, no parallax. `prefers-reduced-motion` turns it all off.
- **States:** hover darkens fills and turns links gold; focus is the `focus-ring` (a page-coloured gap and a solid ink ring, visible on every surface); disabled is 45% opacity; selected tags and checks add a mark, not only a colour.
- **Hit areas:** every control is at least `target-min` (44px); inputs and medium buttons are `control-height` (52px).

## Iconography
- Seven service pictograms were cropped from the original template screenshots into `assets/icons/*.png` (front desk, restaurant, transfer, spa, hotel, pool, resort). They are raster with their inks baked in: gold on a cream disc, or bare coral. Use them at 64–112px.
- UI glyphs (arrow, chevron, close, check, play) are Unicode or CSS shapes inside components; the arrow and chevron mirror in right-to-left.
- For anything more, **substitute [Lucide](https://lucide.dev) at 1.5px stroke**, pinned to an exact version. This is a substitution, not an AVIORA set.
- No emoji.

## Sources and history
- Version 1 merged two Colorlib hotel templates, **Deluxe** and **Major** (CC BY 3.0), sampled from 8 screenshots (`uploads/屏幕截图 2026-10-11 *.png`, copies in `_src/`). Version 2 (this one) keeps their navy, gold and square geometry, and replaces the hotel look with an AVIORA brand: warm paper ground, Night theme, Newsreader and Instrument Sans, cinnabar signal, Chinese and Arabic type, an inquiry-first conversion set (EnquiryForm, PlanningBand, ProcessSteps, TrustBar, BentoGrid), and accessibility fixed at the token level.
- Direction was informed by current luxury-travel practice (quiet luxury, inquiry-led flows, proof beside claims) and by Aman, Remote Lands and WildChina.
- `assets/photos/` comes from the sample itinerary `uploads/China_Winter_Itinerary_English.pdf` (Wikimedia Commons; credits in the itinerary).
- All fonts are self-hosted under the SIL Open Font License; the licences are in `assets/licenses/`.

## Index
- `tokens.json` — colours (Paper and Night), type styles and font files, spacing, radii, shadows, glass blur and sizes; `tokens.css` is generated from it.
- `components/<Name>/` — each component's guidelines (`README.md`), live preview and types; `components/bundle.js` (`window.Ds_9df278`), `components/bundle.css`, `components/index.d.ts`.
- `components/<group>/*.jsx` — the component sources the bundle is built from (`conversion/` holds the new set).
- `components/Languages/`, `components/Icons/` — showcases.
- `fonts/` — Newsreader, Instrument Sans, Noto Serif SC, Noto Sans SC, Noto Naskh Arabic, IBM Plex Sans Arabic (woff2). Everything is self-hosted: the system needs no internet connection.
- `assets/img/`, `assets/photos/`, `assets/icons/` — template photography, China photography, service pictograms.
- `itinerary/` — the China Winter Itinerary documents (v1, v2). They still load the version-1 stylesheets (`styles.css`, `tokens/*.css`) and so keep the old look until they are pointed at `tokens.css` and `components/bundle.css`.
- `guidelines/` — remaining version-1 foundation cards (motion, imagery, motifs, type pairing, overlays), kept for reference.

## Caveats
- Template photos are screenshot crops of about 420–1800px: fine for cards, soft at full-bleed hero size. Replace them with AVIORA's own photography as it arrives.
- The Chinese fonts are subset to GB2312 (7,579 characters). A rare character outside it (some names and place names) renders in the system font; re-run the subset with that character added if it matters.
- TrustBar and Testimonial previews use placeholder entries. Replace them with real, verifiable press, awards and guest words.
