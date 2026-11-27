# KASPI СТЕКЛО — website

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lucide · Zustand

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
```

## Brand

Styled after the company's Instagram (@kaspi_steklo, @kaspi_steklo_ast), checked 2026-11-20:

- Colours: navy `--color-navy` #1C2270 + yellow `--color-sun` #F3D35A (approximated from the logo avatar —
  replace in `app/globals.css` with official values). Yellow is for fills only, never text on white.
- `components/ui/Plate.tsx` — the yellow label plate from their logo / highlight covers.
- `components/layout/Logo.tsx` — recreated "KASPI + STEKLO bar" wordmark; swap for the official vector file.
- Facts used (from the profile bios): trade & manufacturing company, since 2019, own production, Aktau + Astana,
  tempered glass 8–10 mm, triplex, stained/storefront glazing, measurement & installation (free in Astana),
  WhatsApp numbers per city. They live in `config/site.ts` (`company`, `branches`).

## Signature interactions

- **Reeded glass** (`components/ui/ReededGlass.tsx`, styles `.reeded*` in `globals.css`): photos that scroll
  into view start behind fluted glass that slides away; on desktop a fluted strip follows the mouse over
  any photo. Built into `Media` (`reeded={false}` to opt out). Reduced motion: no reveal.
- **Configurator** (`components/configurator/`, `lib/configurator.ts`, `hooks/useConfigurator.ts`):
  product, size, glass type, thickness 8/10 mm, city → live to-scale drawing with dimensions and area.
  «Отправить в WhatsApp» opens the chosen city's chat with the spec; «Оставить заявку» pre-fills the form.
  No prices are shown until the company provides a price list.
- **Marquee** (`components/sections/Marquee.tsx`): navy band of yellow plates under the hero.
- **Finding the calculator**: highlighted «Калькулятор» menu item, floating «Рассчитать» button
  (`components/layout/FloatingCalcButton.tsx`, hidden over the calculator, form, 3D stage and footer),
  and «Рассчитать» on every product card / dialog, which opens the calculator with that product selected
  (shared state in `store/configuratorStore.ts`).

## Before launch — content to supply

Unconfirmed contact data is a visible, dashed "уточняется" placeholder. Nothing is invented.

## Photography (temporary stock)

All 20 photos are free stock images (Unsplash License / Pexels License — commercial use
allowed, no attribution required), downloaded to `public/images/{products,about,manufacturing,projects}`
as WebP. `config/media.ts` is the media manifest: every entry records the photographer,
source page and license. The project gallery and manufacturing photos are labelled on the
site as demonstration/illustrative content.

| What | Where |
|---|---|
| Addresses per city, email | `config/site.ts` → `branches[].address`, `contacts` |
| **Almaty** (added at client's request): phone, WhatsApp, Instagram, address | `config/site.ts` → `branches` (id `almaty`) — until set, the site shows «уточняется» and hides Almaty's WhatsApp buttons |
| Production domain | `config/site.ts` → `url` |
| Any photo (products, about, manufacturing, gallery) | `config/media.ts` → `images` |
| Product copy | `data/products.ts` |
| Real projects (from Instagram) | add photo to `config/media.ts`, then `data/projects.ts` → `isDemo: false` |
| Equipment list | `components/sections/Manufacturing.tsx` → `capabilities` |
| Form backend | `.env.local` → `NEXT_PUBLIC_LEAD_ENDPOINT` (see `lib/leads.ts`) |

Until the form endpoint is set, submitting the form tells the visitor plainly that online
submission is not connected yet and points them to Instagram/WhatsApp. No fake success.

## Hero video

- File: `public/videos/shower-assembly.mp4` (current: Google Flow, H.264 1280×720, 10 s, 2.7 MB)
- `public/images/shower-poster.webp` — first frame (shown before playback, so the start is seamless)
- `public/images/shower-still.webp` — assembled frame (reduced motion / load failure)
- Config (sources, aspect ratio, optional mobile encode): `config/media.ts`
- Component: `components/HeroVideo.tsx`
- **Match the background:** take the clip's background colour (first frame) and set
  `--hero-video-bg` in `app/globals.css`. The video edges are feathered with a CSS mask so
  small differences disappear; the glass in the middle is untouched.
- Fallbacks: reduced motion → poster; missing/broken video → poster → vector placeholder.
- To swap in an edited seamless loop, replace the file (and `aspectRatio` if the frame changed)
  and set `loopFade: 0` in `config/media.ts`.

Notes on the current clip:
- It starts on an empty tray and ends fully assembled, so a hard loop would snap. A 0.7 s
  opacity dip on the same `<video>` element (`loopFade`) hides the cut.
- From ~4 s the camera pushes in and the cabin's top and bottom leave the frame — that crop is
  in the source, CSS can't restore it. The edge feather softens it. A re-render with a wider
  framing would fix it properly.
- It contains an (unused) audio track; stripping it with `-an` below saves bandwidth.

Recommended encode (H.264, no audio, web-optimised):

```bash
ffmpeg -i input.mp4 -an -c:v libx264 -crf 24 -preset slow -pix_fmt yuv420p -movflags +faststart public/videos/shower-assembly.mp4
ffmpeg -i input.mp4 -frames:v 1 -c:v libwebp -quality 85 public/images/shower-poster.webp
```

## Scroll-driven 3D glass presentation

`components/GlassTechnologySection.tsx` (pinned fullscreen white stage, GSAP ScrollTrigger, headline,
callouts, thickness selector) and `components/Glass3D.tsx` (WebGL scene, `next/dynamic` with `ssr: false`).

- Pins for 400vh and scrubs one progress value (0…1). Scroll is the only driver; scrolling up reverses it.
  - 0 → 75 % of the scroll: the sheet tilts backward from upright to flat (`rotation.x` 0 → −π/2 on a
    centred pivot, constant 12.6° yaw to show the side edge). Within the rotation: starts at 20 %,
    ≈45° at 50 %, nearly flat by 75 %, flat at 100 %. Headline visible while upright.
  - 75 → 100 %: horizontal product detail; three callouts fade in one by one.
- The camera distance is solved every frame from the sheet's projected corners, so the glass keeps a
  large share of the viewport (≈60–80 % wide, ≈80 % high on desktop) at every angle and aspect.
  `FRAMING` / `VIEW` in `Glass3D.tsx` tune fill, on-screen offset and camera angle.
- Callout anchors are points on the sheet projected to screen every frame (`ANCHORS`); thin #AD906C
  leader lines draw in from them. On phones: numbered dots + a compact list.
- Glass: bevelled `ExtrudeGeometry`, `MeshPhysicalMaterial` (transmission 1, IOR 1.52, roughness 0.01,
  light clear coat), cyan-green edges/bevels (DoubleSide, so far edges show through the faces).
  Pure white stage (#FFFFFF), no floor or grid; tone mapping is off so white seen through the glass
  stays exactly white. Studio = Drei `Lightformer`s with black flags for defining reflections.
- prefers-reduced-motion: no pin; the horizontal product detail with callouts is shown statically.
- Performance: chunk loads ~600 px early, render loop stops off-screen, DPR ≤ 1.75, nothing downloaded.
- 6 / 8 / 10 мм are demonstration values (thickness is exaggerated on screen), labelled as such.
- The BlenderKit asset "Glass wall panel interior" was evaluated and not used: its GLB has the glass
  baked to opaque black textures (Cycles-only material), so it cannot render as transparent glass.

## Structure

```
app/                 layout, page, global tokens (globals.css)
components/HeroVideo.tsx
components/Glass3D.tsx, GlassTechnologySection.tsx   interactive 3D glass panel
components/layout/   Header, MobileMenu, Footer, Logo
components/sections/ Hero, Products, About, Services, Manufacturing, Projects, Contact
components/products/ ProductCard, ProductDialog
components/contact/  ContactForm, FormField
components/ui/       Button, Media, Reveal, SectionHeading, …
config/              site config + media manifest (photos, credits, hero video)
data/                products, services, projects (sample)
hooks/               useLeadForm, useRequestQuote, useActiveSection, useScrolled
lib/                 leads (validation + submission), cn
store/               Zustand: preselected product, gallery filter
```
