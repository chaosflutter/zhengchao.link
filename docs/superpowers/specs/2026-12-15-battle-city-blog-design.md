# Battle City Geek Blog Redesign — Design Spec

- **Date**: 2026-12-15
- **Target Repo**: `/Users/boss/Desktop/blog` (`zhengchao.link` — Chad Cheng)
- **Reference Inspiration**: `zarazhang.com` (strict two-polarity color inversion, zero-clutter single physical metaphor focusing the navigation menu, editorial print restraint)
- **Core Theme**: Nintendo 1985 *Battle City* (坦克大战) Collector's Manual aesthetic — childhood nostalgia paired with radical content-first minimalism.

---

## 1. Design Principles

1. **Zero Decorative Noise**: No fake arcade HUD (`SCORE`, `HI-SCORE`, `STAGE 01`, `LIVES`), no stray enemies, no SaaS card grids, no distracting badges. Every pixel on the home stage either is the navigation or is the 1P tank aiming directly at the navigation.
2. **Two-State Polarity Inversion**:
   - **Home Stage (`/`)**: Full-viewport (`100dvh`) deep CRT night canvas (`#14171E`) with whisper-subtle scanlines, 1P Golden Tank (`#F2BE42`), and crisp off-white ink (`#F4F1E8`).
   - **Manual Sheet (all content routes)**: Inverted warm archival strategy-manual paper (`#F7F5EE`) with deep slate ink (`#161922`), brick red (`#C44D32`) structural markers, and CRT-dark code blocks (`#14171E`).
3. **Never Sacrifice Chinese Long-Form Readability**: Pixel typography (`Silkscreen`) is strictly reserved for display headings, navigation labels, section tags, year markers, and control chrome. All Chinese/English long-form reading uses calm editorial serif/sans-serif typography (`1.9` line-height, max measure `68ch`).
4. **Preserve Every Existing URL & Content Asset**: All 92 posts (`/post/[...slug]`), 18 topics (`/topics/[topic]`), RSS feed (`/feed.xml`), SEO tags, Giscus comments, and `gzh`/`jj`/`origin` article frontmatter links remain intact.

---

## 2. Design Tokens

### Colors
| Token | Hex | Role |
|---|---|---|
| `--bc-night` | `#14171E` | Home CRT stage canvas; code block background on content sheets |
| `--bc-paper` | `#F7F5EE` | Inverted strategy-manual reading surface |
| `--bc-ink-light` | `#F4F1E8` | Primary text & crisp strokes on night stage |
| `--bc-ink-dark` | `#161922` | Primary headings, borders & controls on manual sheet |
| `--bc-body` | `#242833` | Long-form Chinese/English body text on manual sheet |
| `--bc-muted` | `#5E6270` | Dates, reading time, subtle captions on manual sheet |
| `--bc-gold` | `#F2BE42` | 1P Tank body, active nav accent, quote rule, shot flash |
| `--bc-gold-shade` | `#B5811E` | Tank tread shadow & metallic bevel |
| `--bc-brick` | `#C44D32` | Brick motif, year markers, `h2`/`h3` section pip, code block rail |

### Typography
- **Pixel Display / Nav Accent**: `'Silkscreen', 'JetBrains Mono', monospace` (headings, top bar brand, nav labels, year badges, close button).
- **Editorial Title & Intro**: `'Newsreader', 'Noto Serif SC', Georgia, serif` (italic greeting on stage, post titles in archive list, blockquotes).
- **Chinese & English Body**: `-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', sans-serif` (body prose at `16px–17px`, line-height `1.9`).
- **Code & Technical Meta**: `'JetBrains Mono', ui-monospace, monospace` (dates, topic tags, inline code, fenced code blocks).

### Geometry & Texture
- **Pixel Chamfer**: Stepped `4px` pixel-notched corners (`clip-path: polygon(...)`) on active navigation pills and primary controls — zero blurry drop shadows.
- **CRT Scanline Texture**: Subtle `1px` line every `4px` at `2.5%` opacity on the Home Stage only.
- **Crisp Pixel SVG**: All sprites rendered via inline SVG with `shape-rendering="crispEdges"` on integer grids (`12×12` / `16×16` / `28×18`).

---

## 3. Information Architecture & Routes

### Primary 4-Channel Navigation (Stage & Sheet Header)
| Channel | Route | Battle City Emblem | Content |
|---|---|---|---|
| `writings` | `/posts` | Brick Wall (`#C44D32`) | All 92 published posts grouped by year (descending), with minimal inline search filter |
| `topics` | `/topics` | 4-Tile Terrain Map | All 18 topics sorted by post count in a clean indexed grid, linking to `/topics/[topic]` |
| `kits` | `/kits` | Steel Helmet | Dedicated static page aggregating published posts in `kits` and `vim` topics (Mac setup, iTerm2, Vim workflow) |
| `about` | `/about` | Base Eagle (`#F2BE42`) | Unified personal intro (migrating the full programmer story from `TypedBios.tsx` + `data/authors/default.mdx`) and clean social links (GitHub, X/Twitter, Medium, Email) |

### Preserved Secondary Routes
- `/post/[...slug]`: Article reading page inside `ManualSheetLayout` (`← writings` back link, metadata, `gzh` 公众号 / `jj` 掘金 / `origin` translation links, styled prose & CRT-dark Prism code blocks, topic links, previous/next post navigation, Giscus light-theme comments).
- `/topics/[topic]`: Filtered post list in `ManualSheetLayout` with `← topics` return link and topic header.
- `/projects` and `/snippets`: Retained as valid routes wrapped in `ManualSheetLayout` (not featured in the 4-item primary nav until Chad adds personal projects).
- `/404`: Styled inside `ManualSheetLayout` with a minimal broken-brick pixel motif and return button to `/`.

---

## 4. Home Stage Interaction (`BattleCityStage`)

- **Desktop Layout (`>= 768px`)**:
  - Single non-scrolling `100dvh` viewport (`#14171E`).
  - Left column: quiet italic `hello, i'm`, pixel display `Chad Cheng`, and 4 vertical channel links (`writings`, `topics`, `kits`, `about`).
  - Right lane: 1P Golden Pixel Tank (`72×72` crisp SVG facing left) aligned horizontally with the active channel, with whisper-faint vertical track guide and minimal brick texture accents.
  - **Focusing Beam**: A crisp golden dotted pixel sightline connects the tank barrel directly to the active menu item's right edge, dynamically computed from actual DOM item centers (`getBoundingClientRect` + `ResizeObserver`) so alignment stays exact across all viewport heights and font sizes.
  - **Movement**: Hovering any item, scrolling the mouse wheel (throttled), or pressing `↑`/`↓`, `W`/`S`, or Vim `j`/`k` glides the tank smoothly to that row while alternating its 2-frame pixel treads.
  - **Fire to Enter**: Clicking an item or pressing `Enter` / `Space` prefetches the target route (`router.prefetch`), plays a crisp `~260ms` cannon recoil + traveling pixel shell + 4-pixel impact burst, and pushes the route via `router.push`.
- **Mobile Layout (`< 768px`)**:
  - Compact single-viewport layout with `Chad Cheng` and the 4 full-width tap-friendly channels, paired with a compact 1P tank indicator positioned cleanly beside/below the active channel without blocking text or causing horizontal overflow.
- **Optional 8-bit Sound (`useRetroSfx`)**:
  - Pure Web Audio API square/triangle tones (no audio files).
  - **Default OFF**; discrete `SFX: OFF / ON` toggle in bottom-right corner persisted in `localStorage`.
- **Accessibility & Reduced Motion**:
  - Full semantic `<nav>` and `<a href="...">` links for crawlability, middle-click, and screen readers.
  - Visible focus ring (`#F2BE42`) for keyboard users.
  - When `prefers-reduced-motion: reduce` is active, tank snaps cleanly without continuous animation and clicking navigates immediately without waiting for the shot animation.
- **Return to Stage (`ManualSheetLayout`)**:
  - Top-right square pixel-bordered `×` link returns to `/`.
  - Pressing `Esc` on any content page returns to `/` (ignored when focus is inside `<input>`, `<textarea>`, or `[contenteditable]`, or when an image lightbox is open).

---

## 5. Component Architecture & File Plan

### New Files
- `data/battleCityNav.ts` — Single source of truth for the 4 primary channels (`id`, `label`, `href`, `description`, `sprite`).
- `components/battle-city/PixelSprites.tsx` — Pure crisp-edge SVG components: `TankSprite` (with `treadFrame: 0 | 1` and `size`), `BrickSprite`, `TerrainSprite`, `StarSprite`, `HelmetSprite`, `EagleSprite`, `SectionEmblem` (larger crisp section header sprites).
- `components/battle-city/useRetroSfx.ts` — Lightweight Web Audio API hook (`enabled`, `toggle`, `playMove`, `playFire`, `playHit`) with safe SSR & `localStorage` persistence.
- `components/battle-city/BattleCityStage.tsx` — Full-viewport interactive home stage with DOM-measured tank alignment, keyboard (`j`/`k`/`w`/`s`/`ArrowUp`/`ArrowDown`/`Enter`/`Space`) + wheel + pointer controls, shot-to-navigate transition, and reduced-motion bypass.
- `components/battle-city/ManualSheetLayout.tsx` — Inverted archival paper shell (`#F7F5EE`), sticky crisp top bar (mini tank brand, 4 channel links with active state, `×` return button), responsive mobile nav bar, `Esc` shortcut handler, and restrained footer.
- `pages/kits.tsx` — Static page gathering `kits` and `vim` posts via `getAllFilesFrontMatter('posts')` rendered with `ListLayout`.

### Modified Files
- `pages/_document.tsx` — Load `Silkscreen`, `Newsreader`, and `JetBrains Mono` fonts; set clean base body styling and `<Html lang="zh-CN">`.
- `pages/_app.tsx` — Force light theme on `ThemeProvider` (`forcedTheme="light"`) so Giscus and utilities stay consistent with the two-polarity design; conditionally render `BattleCityStage` full-bleed on `/` and wrap all other routes in `ManualSheetLayout`.
- `pages/index.tsx` — Render `PageSeo` + `BattleCityStage` (prefetches primary routes).
- `pages/posts.tsx` & `layouts/ListLayout.tsx` — Redesign into year-grouped Strategy Manual archive with minimal inline search, clean date/title/topic rows, and `BrickSprite` / section header emblem.
- `pages/topics.tsx` & `pages/topics/[topic].tsx` — Redesign into crisp indexed topic directory with post counts and terrain emblem.
- `layouts/PostSimple.tsx`, `components/post/BlogMeta.tsx`, `components/post/BlogTopics.tsx`, `components/SocialButtons.tsx` — Redesign article reading view on `#F7F5EE` paper with `Noto Serif SC`/`PingFang SC` body typography, brick `h2`/`h3` accents, gold blockquote rail, CRT-dark Prism code blocks, prev/next links, and preserved `gzh`/`jj`/`origin`/Giscus features.
- `pages/about.tsx` & `layouts/AuthorLayout.tsx` — Present unified bio (Chad's full background from `TypedBios.tsx` + MDX author content) and clean direct social links with Eagle emblem.
- `pages/404.tsx` — Align with Battle City Manual Sheet style.
- `tailwind.config.js` & `css/tailwind.css` — Add Battle City color/font utilities, pixel-chamfer helper class, CRT scanline helper, and refined typography/Prism code block styles.

---

## 6. Verification Plan

1. **Static & Type Checks**: Run `npm run typecheck` and `npm run build` (which also builds all 92 static post routes and runs `generate-sitemap`).
2. **Real Browser Verification (`agent-browser`)**:
   - Inspect desktop (`1440×900`) and mobile (`390×844`) views across `/`, `/posts`, `/post/personal-development/podcast-aftertaste`, `/topics`, `/kits`, and `/about`.
   - Verify tank alignment with all 4 menu items, keyboard (`j`/`k`/`Enter`) firing transition, `Esc` return from content pages, search filtering on `/posts`, code block rendering on a technical post (e.g. TypeScript/Vim), and zero console errors or horizontal overflow.
