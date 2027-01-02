# CLAUDE.md

Personal portfolio of Kikiolaoluwa Adeniran ("Kuks"): a single-page React site with sections for Hero, About, Projects, Experience and a Snapshots gallery.

## Stack

- React 19 + Vite (`rolldown-vite`), **plain JavaScript (JSX), ES modules. Do not add TypeScript** (`.ts`/`.tsx`, `tsconfig`). Document shapes with JSDoc `@typedef` instead (see `data/projects.js`).
- Tailwind CSS v4 via `@tailwindcss/postcss`. **There is no `tailwind.config.js`**: theme tokens live in `src/index.css` (`@theme`)
- framer-motion for animation
- Icons: `lucide-react` (UI icons), `react-icons` (brand logos: `si`, `fa`, `tb`; iOS-style `io5` icons inside the Snapshots phone only, since Apple's own SF Symbols may not be used on websites)
- `three` draws the 3D astronaut and pilot (`src/components/astronaut/`) and the light cursor's paper plane (`cursor/planeStage.js`). It is imported on demand by `useAstronautStage`; never import it, or `stage.js` / `model.js` / `parts.js` / the outfits, from code that loads with the page.
- `@anaarsonist/ruido` makes the sounds. Only `lib/sound.js` may import it, on demand, on the visitor's first press.
- Glass effects use our own `LiquidGlass` (`src/components/glass/`). `@onlymoein/liquidglass` is still installed but unused; don't import it.

## Commands

```bash
npm run dev       # dev server
npm run build     # production build -> dist/
npm run lint      # ESLint (flat config, eslint.config.js)
npm run preview   # serve dist/
```

There is no test suite.

**Claude must not run any of these commands** (no lint, build, dev or preview servers, and no tests) unless the user explicitly asks in that conversation. Make the edits and say what the user should run to verify them.

## Deployment / base path

The site is deployed on Vercel/Netlify, served from the domain root. `vite.config.js` sets `base` to `process.env.VITE_BASE_PATH || "/portfolio"`, so the hosting environment must set `VITE_BASE_PATH=/`. Write code that works under any base path:

- Never reference `/public` files with a root-absolute path (`/file.pdf`). Resolve them against `import.meta.env.BASE_URL` (see `publicAsset()` in `src/config/site.js`).
- Assets under `src/assets` are imported (`import img from '../assets/x.jpg'`), which handles the base path automatically.

## Project structure

```
src/
  main.jsx              # entry: StrictMode + ThemeProvider
  App.jsx               # page composition (section order lives here)
  index.css             # Tailwind import, @theme tokens, base styles, .card classes, marquee keyframes
  config/site.js        # identity, emails, social links, resume URLs, navItems
  data/                 # all page content (about, projects, experience, tech registry, logos, gallery, social, install)
  sections/             # one component per page section (Hero, About, Projects, Experience, Gallery)
  components/
    layout/             # Navbar, NavLink, ThemeToggle, ScrollProgress, Footer, BrandWatermark, MadeWith, PaperDesk (light mode's pencil sketches and paper planes)
    astronaut/          # the 3D characters: model (shared joints, from `parts.js`), astronautOutfit (dark) and pilotOutfit (light), poses and tricks (data), stage (three.js renderer), PilotArt (drawn fallback), AstronautCompanion (touch devices) and its behaviour
    ui/                 # reusable primitives (`sky/` holds what ShootingStars draws). Buttons: Button, HeroActions, DivingArrow, CopyButton, SoundToggle. Logos: LogoTile, LogoWord, LogoText, TechIcon, TechChips, TechStackCarousel, AppStoreIcon, PlayStoreIcon, GoogleDocsIcon, RequestlyIcon. Cards: GlassCard, ProjectCover, HoverPreview, DeviceFrame. Motion: Liquid, LiquidLetters, JellyTap, Reveal, Ripples, RisingWords, TitleWave, SketchUnderline, ScrollCue, WaterRing, Traveller, ShootingStars, PaperPlane. Also Section, BulletList, ThemedIllustration
    preview/            # project previews: `useDetailPreview`, DetailPreview / DetailDialog (glass pane that grows out of a card), ScreenCarousel (a moving pile of phones) and `useCarousel`, card buttons
    gallery/            # StackedGallery feature: SnapshotDeck, DeckCard / DeckCardFace, lift lens, fan geometry (`fan.js`), casino shuffles (`shuffles/`: `rules.js` composes them from the techniques in `moves/`), DeckCardBack, DropSlot, drag / tilt / shuffle / tier hooks, and `viewer/`: an iPhone (PhoneFrame, StatusBar) running a Photos-style screen (nav bar, stage, filmstrip, toolbar, menus, sheets)
    social/             # LinkedIn / X hover-preview headers and shared profile pieces
    experience/         # CompanyLabel, TimelineBar (fills with scroll, led by a Traveller) and TimelineDot
    loader/             # intro "Installing Kuks": LoadingScreen, InstallCopy (words, percent, steps), PhoneRig (exploded phone) and IconRing, moved by `phoneMotion.js`; `starName.js` (canvas particles writing "Kuks"); `useInstallShow` (the one animation loop) and `timeline.js` (timing)
    glass/              # LiquidGlass, shared card glass recipe (cardGlass.js), refraction map math, filter hook, browser support check
    cursor/             # CustomCursor: CursorAstronaut (dark, 3D) / CursorPlane (light, 3D, `planeStage.js`), drawn fallbacks (AstronautArt, PaperPlaneArt), CursorLabel, `useCursorTracking`, cursorSpecs (hotspots) + canvas trail engine
  hooks/                # custom hooks (useActiveSection, useAssetPreloader, useFinePointer, useHasScrolled, useIsLite, useLiquidHover, useLongPress, useModalDialog, useOpenAtSection, usePlayOnce, usePopReveal, useRipple)
  intro/                # IntroContext, IntroProvider, useIntro: "has the visitor passed the loader"
  theme/                # ThemeContext, ThemeProvider, useTheme
  lib/cn.js             # className joiner
  lib/interactive.js    # selector for "something clickable"
  lib/jelly.js          # shared gel-like entrance (Reveal, Hero)
  lib/preload.js        # byte-tracked image preloading, font/page/paint readiness
  lib/quality.js        # "lite" mode for slow devices
  lib/sound.js, lib/shuffleSounds.js  # every sound cue, and one recipe per shuffle technique
  lib/textParts.js      # splits a sentence into words and logo tiles
```

### Where things go

- **Content changes** (new project, job, tech, link, photo) go in `src/data/*` or `src/config/site.js`. They never go in components. Components render data; they do not own it.
- **A new page section** goes in `src/sections/`, wrapped in `<Section id title subtitle>`, and is added to `App.jsx`. If it should appear in the navbar, add it to `navItems` in `config/site.js`.
- **A reusable primitive** used by 2+ places goes in `components/ui/`.
- **A self-contained feature with several parts** gets its own folder under `components/` (like `components/gallery/`).
- **Pure logic or math** (no JSX) goes in a plain `.js` file next to the feature (e.g. `gallery/fan.js`) or in `lib/`.

## Rules

### Engineering principles

- Make small, cohesive changes that address a concrete requirement. Preserve existing behavior and avoid speculative rewrites or unrelated cleanup.
- Trace shared components and their call sites before changing behavior. Keep content, rendering, and pure logic in their established layers; extract shared code only when it removes real duplication.
- Keep components focused and data contracts explicit. Prefer composition and clear names over clever indirection, oversized components, or unnecessary abstractions.
- Validate inputs at system boundaries and surface failures through established UI or logging patterns. Avoid silent catches, success-shaped fallbacks, and hidden invalid states.
- Treat accessibility, keyboard interaction, responsive layouts, reduced motion, and secure defaults as core correctness requirements.
- Be mindful of performance and resource lifecycles: avoid unnecessary render-time work, clean up effects and listeners, and optimize large assets.
- Prefer existing dependencies and project conventions. Add a dependency or change an architecture only when the requirement justifies the cost.
- Run the narrowest relevant verification when permitted; report exactly what was and was not checked.

### Theming (dark / light)

- The theme is class-based: `.dark` on `<html>`, wired through `@custom-variant dark` in `index.css`.
- **Style both themes with Tailwind `dark:` variants.** Do not pass `darkMode`/`isDark` props to components for styling, and do not write `isDark ? 'a' : 'b'` class ternaries.
- Use `useTheme()` only when JS genuinely needs the value (e.g. the Glass `data-theme` attribute, or the `ShootingStars` canvas).
- The pre-paint script in `index.html` and `ThemeProvider` share the localStorage key `darkMode`. Keep them in sync. Default theme is dark.
- Use the theme tokens instead of raw hex: `bg-canvas` (#111113), `bg-surface` (#18181b), `bg-surface-hover` (#232327), and fonts `font-sans` (Commissioner), `font-heading` (DynaPuff), `font-hand` (Gochi Hand). Add new tokens to `@theme` rather than repeating arbitrary values.
- **Dark mode's background is flat `canvas` (#111113)** with white and faintly warm or cool stars (`ShootingStars`). The owner rejected purple, nebula glows, background gradients and orange accents in the sky: don't add them. Stars are an uneven mix (mostly faint dust, a few bright), shooting stars come one at a time, seconds apart, and constellations (`ui/sky/constellations.js`) are faint, rare and kept to the margins.
- **Light mode is "paper & pencil"**: dotted paper with faint `graphite` sketches in the margins and two paper planes trailing dashed pencil lines (`PaperDesk`), the daytime match for `ShootingStars`. No sky, sun or clouds. Content cards get a thin `graphite` outline. Because sketches and stars sit behind the page, fade edges with a mask (`mask-x-from-*`), never with a page-coloured overlay. Other colours come from the About illustration. Use its tokens, not `gray-*`: `paper` (page), `ink` / `ink-muted` (text), `mist` / `mist-strong` (button and chip fills, hover), `line` (borders), `accent` (blue: title gradient and wave, focus rings, timeline) and `coral` (very sparing, the footer heart). `mist` is close to `paper`, so filled controls also get a `line` border (`dark:border-transparent`). Dark mode keeps its own `dark:` utilities. The photo viewer and the LinkedIn / X replicas keep their real-product colours.
- `paper`, `ink`, `line` and `canvas` are repeated as hex in the boot loader in `index.html`; change them together. Focus rings are `ring-accent dark:ring-sky-400/80`.

### Styling

- Tailwind utility classes only. Add CSS to `index.css` only for things utilities can't express (keyframes, `@utility`, shared component classes like `.card` / `.card-interactive`).
- Compose conditional classes with `cn()` from `lib/cn.js`, not template-string ternaries. `cn()` only joins classes; avoid conflicting utilities between a component variant and caller-provided classes.
- Class strings must be **literal** so Tailwind can detect them (e.g. brand colors in `data/tech.js` are full class names like `'text-[#3178C6]'`, never built dynamically).
- Use Tailwind v4 syntax: `bg-linear-to-r` (not `bg-gradient-to-r`), `shrink-0`, the `aspect-9/16` style, and so on.
- Mobile first: base classes target small screens, and `sm:` / `md:` / `lg:` layer on top.
- Interactive elements (cards, buttons, links) get `cursor-pointer` and visible hover, press and `focus-visible` states.

### Components

- Function components declared as `export default function Name()`. Data, hooks and utilities use named exports.
- React 19: pass `ref` as a normal prop (no `forwardRef`), render context as `<Context value>`, and read it with `use(Context)`.
- Use `Button` (`components/ui/Button.jsx`) for buttons and button-styled links: `href` renders an `<a>`, `external` adds `target="_blank" rel="noopener noreferrer"`. Pick a `variant` (`primary` | `surface` | `ghost` | `icon`) and `size` (`sm` | `md` | `lg` | `xl` | `icon`) instead of overriding padding with `!` classes. Button is `relative` (it anchors its press ripple), so to position one `absolute`, wrap it in a positioned element.
- Use `TechIcon` with an id from the `tech` registry for any technology logo. Add new technologies to `data/tech.js` and reference them by id.
- **Logos** sit on borderless, slightly tilted tiles (`LogoTile`), never in outlined boxes. In copy, write text as an array of strings and logo parts (`TextPart` in `data/logos.js`) and render it with `LogoText` or `RisingWords`, so a tile and its word never split across lines. Use the App Store logo for iOS. Project cards show logos only (`TechChips isLogoOnly`); names appear on hover or press, to screen readers and in the preview.
- **Project cards** are tall and narrow, three across on desktop, all the same size: `ProjectCover` on top (two phones, or a pile of logo tiles when there are no screens), then text and links. Shared work carries a "Contributed" badge (`isContributed`).
- **Experience has no cards and no previews**: company on the left, role on the right, the timeline between them.
- Build lists with semantic `<ul>/<li>`. Each page section is a `<section>`. Navigation uses real `<a href="#id">` links (smooth scroll and `scroll-mt-20` handle the offset).
- Keep components small: if a file grows past ~150 lines or mixes concerns, extract sub-components or helpers.

### Animation (framer-motion)

- **Always respect reduced motion.** Read `useReducedMotion()` and either skip the animation (`initial={false}`) or set the duration to 0. CSS animations need a `prefers-reduced-motion` override.
- For entrance on scroll, use `<Reveal>` (`as`, `delay`, `amount`) instead of repeating `initial` / `whileInView` / `viewport` props. It lands content like gel (`lib/jelly.js`): a spring rise plus out-of-phase scaleX/scaleY wobble pivoting on the bottom edge. Elements that repeatedly enter and leave a scrolling container use `popVariants` (bubble pop in, faster shrink out). Mount-time entrances (Hero) reuse the same `JELLY_HIDDEN` / `JELLY_SHOWN` / `jellyTransition(delay)`. Opacity always ends at 1 so glass inside keeps its backdrop.
- Animate only `transform` and `opacity`. Do not animate layout properties (width, height, top, left).
- Use springs for interactive motion (hover, drag, pose changes) and short eased tweens for fades. Exits should be faster than entrances.
- **Liquid motion is the site's hover/press language** (`hooks/useLiquidHover.js`): elements lean toward the cursor, swell on hover and flatten with a wobble on press. `Button` has it built in, so every button gets it; don't add CSS `scale`/`translate` utilities to a Button, because framer-motion owns its transform. Plain links use `<Liquid>`. Cards use `<Liquid as="article" preset="card">` (or `GlassCard`, which wraps it) *inside* their `<Reveal>`, so the reveal and the liquid transforms live on different elements. New interactive elements should follow the same pattern.
- **Touch has no hover.** Tailwind's `hover:` never runs there, so pair decorative hover effects with `active:` / `group-active:`, a press (`JellyTap`, ripples) or a scroll reveal. Controls get a 44px touch area with `pointer-coarse:min-h-11` (or `size-11`).
- **Press and hold** uses `useLongPress` (250 ms: longer than a slow tap, shorter than the phone's own link menu). It ignores the mouse, cancels on movement, swallows the click that follows, and blocks the browser's own menu and link drag for every touch on the element. The Hero previews (`HoverPreview`) open this way on touch and stay open until an outside press, scroll, resize or Escape; `previewPlacement.js` keeps the card on screen. Spread the handlers on the trigger only, not around the card.
- **Micro-interactions** follow the same water/jelly language, stay small, and are off under reduced motion:
  - Pressing a `Button` (or `<Liquid ripple>`) sends a water ripple from the press point (`useRipple` + `Ripples`, coloured by `currentColor`, clipped to the element's radius).
  - Small CSS springs use the `ease-jelly` token (`--ease-jelly` in `@theme`, an overshooting cubic-bezier), always with `motion-reduce:transition-none motion-reduce:transform-none`. Button icons, footer link icons, card tech-chip icons (`TechChips`), carousel chip icons and the preview controls spring on hover (the X turns, chevrons nudge). Those transforms are on the icon, never the Button itself.
  - Each Experience timeline dot swells while its role is hovered.
  - Headings (Section titles, footer brand) rubber-band once on hover or press through `<JellyTap>`.
  - Tech chips bubble in with `usePopReveal` (one observer per list, staggered `popVariants` children). The Experience `TimelineBar` fills with scroll and each `TimelineDot` pops in.
  - Switching theme opens the new one as a circle from the button (`theme/revealTheme.js`, View Transitions). `toggleTheme` takes the pressed element, and the `.dark` class must change synchronously inside it.
  - `SketchUnderline` draws under Project and role titles (hover, or once on view for touch); `RisingWords` lifts in the tagline and section subtitles word by word; `BulletList` bubbles in lists; `<Reveal tilt>` lands cards as if dealt; Hero buttons pop in one by one ("View my work" is the only `primary` button: its arrow dives through on hover and a glint crosses it), then `ScrollCue` nods. On touch the deck's middle card lifts once by itself (`useDeckNudge`).
  - `<WaterRing key>` marks a one-off event with a single ring: theme switched, email copied.
  - Snapshots deck: cards ripple on press and zoom the photo slightly inside the frame when lifted. Mouse: hover lifts, click opens, press and move drags. Touch: a first tap or a hold lifts and a second tap opens; moving in any direction drags, exactly as with a mouse. So cards use `touch-pinch-zoom` without `touch-pan-y`, and the page scrolls from around the cards, not from on them. Keyboard: Shift + left/right moves the focused card. The deck is magnetic (`magnet` in `fan.js`): near it a card is drawn to the nearest slot, leans to that slot's angle and the neighbours part; pulled clear it stands upright and the gap closes. Slots are sticky, so a card on the border between two doesn't flicker, and `DropSlot` outlines where it would land. Drops snap flush into that slot, or further along if the card was thrown (`landingSlot`), and the Shuffle button is the no-drag alternative. Order lasts until reload and is shared with the viewer.
  - Touch capture: a finger is captured by the innermost element first, so `setPointerCapture` on the card fires a bubbling `lostpointercapture` from inside it. `useDeckDrag` must ignore those, or every touch drag is cancelled. Photos in cards are `pointer-events-none` so a long press can't open the phone's image menu.
  - Each deck transform has its own layer: `<li>` = drag offset and swing (`useDeckDrag`), `<button>` = fan or shuffle pose, flip layer = turning over, face = tilt and wobble. The photo is always painted and the card back is only laid over it past 90°; don't hide either side with `backface-hidden`, which can leave cards blank after a shuffle. Don't merge them, and don't use framer-motion's `drag` here (it measures layout for every card and treats a cancelled touch as a drop). Fan shape per screen lives in `DECK_TIERS` (`fan.js`): angles are near the most that fits each range's narrowest width, and `rotatePerCard` must rise with `maxRotate`.
  - Shuffle composes a new casino routine on every press (`gallery/shuffles/rules.js`) from thirteen techniques in `shuffles/moves/`. The rules: two to five techniques, never as many as the last shuffle; no technique twice in one shuffle; a different opener from the last one's first and final technique; no set of techniques repeated in a visit; under a time limit. Only one shuffle runs at a time: pressing Shuffle mid-way skips to the deal. Techniques are pure data (beats of card poses) built on `createTable` in `table.js`; each must look right starting from wherever another left the cards, and keep card centres within about half a card height of the middle so nothing leaves a phone's screen. To add one, write a file and list it in `TECHNIQUES`. `index.js` adds turning face down, squaring up and dealing back face up. The real order changes only on the last beat, while every card is face down; the deck is `inert` meanwhile. Card backs are mounted only while shuffling. Reduced motion just swaps the order.
  - Snapshots viewer (`gallery/viewer/`): a physical iPhone (`PhoneFrame`) over the dimmed page, running a Photos-style screen. Its proportions are the real ones (402 x 874pt screen). `.phone-device` in `index.css` redefines `--spacing` and the text sizes from the phone's width, so inside it one spacing step is 4pt and everything scales with the phone: size things there with spacing utilities, never `rem`, `px` or viewport breakpoints. The status bar centres the time and icons beside the Dynamic Island. The photo fills the screen behind the controls, uncropped, on white (light) or black (dark); no gradients over it. `GlassControls` / `ControlButton` make the back, album pill, more, Share, Like / Info / Filters and Delete controls. The `DynamicIsland` has a light edge so it shows on black, opens out for short messages (never a separate toast) and shows a play mark during a slideshow. One `panel` is open at a time: `PopoverMenu` grows from the button that opened it, `BottomSheet` (glass, the full width of the phone's screen; the controls fade out under it) rises for Info and for confirming Delete (never `window.confirm`, and no note about photos returning on reload). Every panel closes on an outside press or Escape and hands focus back. Tapping the photo hides the controls, double-tapping likes it, and Slideshow plays with the controls hidden. There is no download or save action. Deleting only hides a photo until reload; likes and filters last while the viewer is open.
  - The Hero name and the footer watermark share `LiquidLetters`: letters rise in like water, bob on a CSS swell and bulge near the cursor. The Hero version waits for `hasEntered`. It's aria-hidden, so the heading carries an `aria-label`; it's solid colour because a clipped gradient can't span independently moving letters.
  - Navbar `ScrollProgress` hairline (scaleX on a spring), led by a tiny paper plane (light) or star (dark) (`Traveller`, shared with the Experience timeline); footer email `CopyButton` (icon morphs to a check or cross, announced via `role="status"`); footer "Back to top" with a rising arrow; `TitleWave` draws a small wave under each section title on first view.
  - The navbar's active section is one neutral bubble (`layoutId`, no accent colour) that springs between links, its label wobbling as it arrives; a fainter bubble follows the mouse (`NavLink`). The bar is clear at the top of the page and fades in a layer of page colour once content is under it, so links stay readable: keep that layer. It drops in after the loader; the theme icon spins and pops between sun and moon (`ThemeToggle`).
  - Ambient loops (`animate-water-ring` on the current Experience dot, `animate-heartbeat` on the footer heart while hovered, twice on tap) are `@theme` keyframes used with `motion-safe:`.
- **Performance rules** (the site animates a lot, so keep each frame cheap):
  - Endless loops go in CSS keyframes (`@theme` `--animate-*`), not framer-motion `repeat: Infinity`, so they run on the compositor. Pause them offscreen (`[animation-play-state:paused]` from `useInView`).
  - Don't call `getBoundingClientRect` on every pointermove: cache it per hover (`useLiquidHover`) or per visit (`BrandWatermark`).
  - Follow the cursor by moving a pre-drawn layer with `x`/`y` (the deck glare), not by rebuilding a `background-image` each frame, and avoid `mix-blend-mode` on moving layers.
  - No `filter` (including `drop-shadow-*`) or animated `box-shadow` on anything that moves or redraws: use a painted gradient, or fade a ready-made shadow with `opacity`.
  - Heavy start-up work waits for the loader and Hero entrance to finish (`START_DELAY_MS` in `useAstronautStage`), and page backdrops don't run behind the loading screen.
  - Full-screen canvases must ignore height-only resizes: a phone's address bar causes one on every scroll.
  - Animate between values in the same unit (`'0vh'` to `'-130vh'`), or framer-motion measures layout first.
  - Keep springs soft: a damping ratio of about 0.65 or higher. Lower ones wobble for over a second and keep many elements animating.
  - **Lite mode** (`lib/quality.js`, `.lite` on `<html>`, `useIsLite`): weak hardware, or scrolling that measures slow twice, turns off refraction, halves the stars and drops the 3D characters to 30 fps at pixel ratio 1. New costly effects should respect it. Don't raise `LOW_CORES`: ordinary four-core laptops must keep the full effects.
  - The sky draws at 30 fps, at full rate only while a meteor flies, and page backdrops stop while a dialog is open (`data-modal` on `<html>`, set by `useModalDialog`).
- Gate hover-only effects to `pointerType === 'mouse'` so touch taps don't trigger a hover state followed by a click.
- Pull magic numbers (spring configs, offsets, durations) into named constants at the top of the file.

### Intro loader

"Installing Kuks on your local machine": an exploded phone is built layer by layer (fonts, photos, stack, work, glass) as the site really loads, with stack and company icons circling it and flying in. At 100% its screen lights, it turns to face the visitor and breaks into particles that write "Kuks", and the camera flies through the name into the site. It opens by itself; there is no Continue button. The layers, icons and step text are data in `data/install.js`.

- **Two stages.** `#boot-loader` in `index.html` (plain HTML/CSS) shows while the JS bundle downloads. `IntroProvider` removes it once React's `LoadingScreen` takes over. Both draw the title and percentage at the same size and place (`InstallCopy`); change them together.
- **Every fresh tab, and after 30 minutes away** (the owner's choice), but not on a quick refresh. `IntroProvider` keeps the time the tab was last in use in `sessionStorage.introSeenAt`, and the inline script in `index.html` adds `intro-seen` to `<html>` before paint if that is recent. Returning to an open tab hidden for that long reloads it. `?intro` in the address always plays it again.
- **The site renders behind the loader**, invisible and `inert`, so its images and fonts load and paint. Don't conditionally mount the site on `hasEntered`.
- **What progress means** (`useAssetPreloader`): every `<img>` inside `#root` is downloaded with byte-level progress, then decoded. Fonts, the window `load` event and a final paint come after that. Progress never decreases and holds at 99% until everything has settled. A failed resource counts as settled. Images added later (on click, CSS backgrounds, external URLs) are not tracked.
- **Fonts:** if you add or rename a web font, update `FONT_FACES` in `lib/preload.js`.
- **One loop, no React per frame.** `useInstallShow` runs the only `requestAnimationFrame` and writes transforms and opacity straight to the elements. React re-renders once per whole percent, so `PhoneRig` and `IconRing` are memoised: keep them free of changing props. Long frames are clamped, so a busy moment slows the show instead of making it jump.
- **Canvas cost is in painting, not JavaScript:** draw specks and streaks as `fillRect`, never thousands of strokes, and paint soft glows once.
- **Waking the site** (`enter()`) happens while the finished name holds still behind an opaque backdrop, because the site's first paint takes several frames. Only the loader's backdrop fades; don't fade the page wrapper. The loader is removed afterwards through `onDone`.
- **Entrance animations that play on mount** must wait for `hasEntered` from `useIntro()`. `HERO_DELAY` (`Hero.jsx`) and `ARRIVAL_DELAY_S` (`Navbar.jsx`) count from the waking and are timed to the flight in `timeline.js`.
- **Skip** fades straight to the site. **Reduced motion** shows only the text and progress, then opens at once.

### Sound

- `lib/sound.js` owns every cue; components call `playCue(name, { isDark })`. Glass sounds in dark mode, wooden ones in light mode. Keep them quiet and short. Presses are caught once for the whole page (`startPressSounds`): set `data-cue` on an element to change or silence its cue. `playShuffle` plays the recipe in `shuffleSounds.js` for the technique on screen; add one with every new technique.
- Browsers allow no sound before the first press, so nothing may depend on being heard. `SoundToggle` switches it, and the choice is remembered (`localStorage.soundOn`).

### Glass

- **Glass is clear and refracted, never blurred or frosted** (the owner's rule). Keep text on it readable by quietening what is behind instead: `DetailDialog` lays a page-coloured veil over the page, and the hero's text and buttons fade while one of their previews is open (`data-preview-open`).
- **Glass is never darkened, except the navbar** (the owner's rule; the navbar needs it so links stay readable). No dark tint, black scrim or heavy black shadow on glass, in either theme. The Photos viewer's glass is pale with dark text in both themes.
- **Detail previews** (`components/preview/`): pressing a card opens a glass dialog out of it. Its content is data (`points`, `screens` in `data/projects.js`). The card is only a shortcut: `DetailsButton` is the real control. Render `DetailPreview` beside the card, not inside it.
- **App screenshots** are always shown whole in `DeviceFrame`, an iPhone that takes the picture’s own shape: crop each image to exactly one full phone screen, with clear space at the top centre for the Dynamic Island. Private details must be painted over in the image file itself before it enters the repo, never hidden with CSS.
- Use `LiquidGlass` (`components/glass/LiquidGlass.jsx`) for glass surfaces, not buttons or tech-stack chips. `Button` variants (`surface`, `ghost`, `icon`) stay flat; do not wrap them in LiquidGlass or add a glass variant. Tech-stack chips stay flat (no glass): they only get liquid motion, popping in and out of the strip with `popVariants` from `lib/jelly.js` and wobbling on hover via `<Liquid>`. Previews (the Hero hover cards and the project preview) share `PREVIEW_GLASS` / `PREVIEW_GLASS_CLASS` in `components/glass/cardGlass.js`: strong edge bending and a bright double rim (`.liquid-glass-vivid`) round a fully clear middle. Project cards (`GlassCard`) use the quieter `CARD_GLASS` / `CARD_GLASS_CLASS`. Tune the glass there, not per card. Section cards are fully clear: no background colour (`bg-transparent`), no white ring (`rim={false}`), no white wash (`sheen={false}`), no gradient overlays, and `interactive={false}`. They read as panes through stronger squircle optics (`PANE_OPTICS` in `GlassCard.jsx`) a hairline outline and a soft shadow, and their content is fully opaque (solid chip and badge fills, gray-800 / gray-100 text) instead of relying on a card fill.
- The Photos viewer is an exception: its buttons, menus and sheets use the hover cards' glass (`CARD_GLASS`), with a pale tint over it so dark icons and text read over any photo (`viewerStyles.js`). Do not offer saving or downloading gallery images.
- Keep every `Button` flat.
- Reserve glass for standalone chrome where it improves hierarchy. Keep buttons readable and visually distinct. Snapshot deck cards get a subtle glass lens (`strength="subtle"`, `aberration={false}`), but only on the lifted card and not while it is dragged, so just one refraction filter runs while the deck fans out. Don't put glass on every card at once.
- **Strength presets:** `strength="strong"` (default) has a circular-cap bezel, lens magnification and a visible rainbow fringe. `strength="subtle"` is a thin rim bend only. Explicit `bezel`, `thickness`, `ior`, `magnify` and `profile` props override the preset. Bezel and thickness are automatically capped by the element's size.
- **Performance:** a backdrop filter re-renders whenever anything behind it moves (the starfield canvas, paper planes, scrolling). Use `aberration={false}` (one filter pass instead of three) when there are many glass elements, when they move, or when content scrolls under them (the fixed navbar). Grids of glass cards refract only while hovered: `GlassCard` passes `refract={isHovered}`, which pauses the filter and fallback blur but keeps the map ready.
- **Optics limits:** a `circle` profile with a very high `ior` and a thick lens tears at the corners, so prefer `profile="squircle"` for strong refraction.
- **Clear, not frosted:** refraction comes from an SVG displacement map (`refraction.js`). Gloss and reflections come from the `.liquid-glass*` CSS layers in `index.css`. Keep blur at 2px or less, including in the fallback.
- **Refraction needs detail behind it.** Over a flat colour (such as a dark card's opaque surface) the glass bends nothing visible and shows only its gloss. Debug with the `data-glass="refract" | "fallback"` attribute in DevTools.
- **Chromium only for refraction, by design.** Safari and Firefox get the `.liquid-glass-fallback` look (same rim, sheen and shadow, with no bending). Don't try to force refraction there.
- **One map per element size.** It regenerates on resize through ResizeObserver. Don't put glass on elements whose size animates every frame; animate `transform` instead.
- **Don't break the backdrop:** ancestors of a glass element must not have `backdrop-blur`/`backdrop-filter`, `filter`, `mask` or `opacity < 1` in their resting state. Each of those cuts off what the glass can see and refract.
- Text on glass sets its own colour (e.g. `text-gray-900 dark:text-white`). Over photos, add a light tint such as `bg-black/20` for legibility.
- The rim light follows the mouse through the `--glass-light` CSS variable. It stays fixed for touch and reduced motion. `interactive={false}` disables both pointer tracking and hover/focus rim emphasis.

### Custom cursor

- On mouse/trackpad devices (`useFinePointer`), `CustomCursor` replaces the system cursor. Dark mode shows the 3D astronaut whose thruster puffs air wisps: its legs paddle and its visor star twinkles, it turns the way it flies, smiles and waves over clickable things, and gives a thumbs-up on press. The drawn `AstronautArt` stands in until three.js has loaded and wherever WebGL is missing; light mode shows a 3D paper plane trailing a fading dashed pencil line. Touch devices get `AstronautCompanion` instead: the same astronaut in dark mode, and in light mode a paper-plane pilot (leather cap, goggles, blue scarf, folded-paper wings) with the same joints, poses and tricks, in the bottom-right corner (`z-40`, `pointer-events-none`, so it never blocks a tap). It does random tricks, looks at taps, is rocked by scrolling, and reaches for icons that come near, which pop when it greets them (`useCompanionLife`). It rises above the footer's last row and pauses under dialogs. Add tricks as data in `astronaut/poses.js`.
- **Cursor colours:** the astronaut (3D and drawn) is white, ice blue and near-black only, after `design/references/astronaut/thumbs-up.jpg`; no red or grey. The light paper plane uses `ink`, white, `mist-strong` and `accent`.
- The system cursor is hidden through `html.custom-cursor * { cursor: none !important }`. `cursor-pointer` classes stay in the code anyway, since they're the fallback whenever the custom cursor isn't active.
- **Click precision comes first:** the art's `hotspot` (in `cursorSpecs.js`; the astronaut's pointing fingertip; in 3D, `stage.js` moves the whole figure each frame so the fingertip stays on its `pin`) sits exactly on the pointer with no lag. Only tilt, scale and cursor-local details (idle bob, trail and feedback pulses) add motion. If you redraw the art, update its `hotspot` and `emitter` coordinates.
- **The trail is a plain-JS canvas engine** (`cursor/trail.js`) that runs only while there's something to draw. Don't move it into React state.
- Hovering anything matching `INTERACTIVE` (links, enabled buttons, `[role="button"]` and so on) grows the cursor and shows a glow; pressing squishes it. `data-cursor="Open"` on an element adds a short label beside it.
- Interactive hover adds a single ring pulse and theme-specific art response; a primary click ripples from the hotspot and bursts the astronaut's exhaust. These effects don't move the hotspot and are disabled for reduced motion.
- Reduced motion keeps the custom art but drops the trail, tilt, bob and decorative pulses.
- It's rendered last in `App.jsx` at `z-999` (trail) and `z-1000` (cursor), so it sits above the loader (`z-150`) and the gallery preview (`z-100`). Keep new overlays below `z-999`.

### Accessibility

- Decorative icons and SVGs: `aria-hidden="true"`. Icon-only buttons need an `aria-label`.
- Modals and overlays: `role="dialog"`, `aria-modal`, close on Esc and backdrop (or empty canvas) click, keep focus trapped inside, restore focus to the opener when closed, lock page scroll, and render through a portal to `document.body` (see `components/gallery/viewer/GalleryPreview.jsx`).
- Every meaningful image needs a descriptive `alt`. Duplicated or decorative images get `alt=""`.
- Never remove focus outlines without a `focus-visible:` replacement.

### Assets

- `src/assets` holds only images the site uses, in a folder per feature. Design references live in `design/references/<topic>` and full-size camera originals in `design/originals`; never import from `design/`. The references are other people's work: draw from them, don't ship them.
- New images added to `src/assets` should be optimised: resized to roughly 2x the displayed size and compressed, preferably `.webp`/`.avif`, never multi-MB camera originals. Don't convert, resize or replace existing images unless asked.
- Use `loading="lazy"` and `decoding="async"` on below-the-fold images.

### Code style

- No semicolons, single quotes, 2-space indent, trailing commas in multi-line literals.
- Import order: third-party packages, then local modules (assets, components, config/data, lib, theme).
- Comments explain **why**, not what. Use JSDoc on exported components and helpers whose purpose isn't obvious.
- No dead code: delete unused components, files and CSS rather than commenting them out. Git keeps the history.
- Code must pass `npm run lint` with no errors. Write it to the ESLint config (`eslint.config.js`), but don't run lint yourself (see Commands).

### Content & copy

- Personal details (name, emails, links, resume URLs) live only in `config/site.js`. Never hard-code them elsewhere. The footer's "Currently" lines live there too (`currently`).
- The LinkedIn / X hover previews are replicas, not live embeds (both platforms block that). Their content lives in `data/social.js`. LinkedIn images are local (`assets/social/linkedin-banner.jpg`, `assets/social/linkedin-avatar.jpg`). The X avatar comes from `unavatar.io` by handle. The X banner is the local `assets/social/x-banner.jpg`; replace it when the profile header changes. A missing or broken image falls back to a gradient.
- The CV PDF in `public/` is printed from `design/cv/cv.html` (Chrome, A4, no margins or headers). Keep it to one page and in step with `src/data`, and never put a home address on it.
- Don't rewrite the owner's copy (bios, job descriptions, taglines) unless asked.

## Git

- Work on `main` unless told otherwise. Commit only when asked.
- Write descriptive commit messages (e.g. `feat(gallery): add keyboard navigation to preview`), not `features` or `fixed`.
