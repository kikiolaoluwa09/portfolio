# CLAUDE.md

Personal portfolio of Kikiolaoluwa Adeniran ("Kuks"): a single-page React site with sections for Hero, Services, Projects, Experience and a Snapshots gallery.

## Stack

- React 19 + Vite (`rolldown-vite`), **plain JavaScript (JSX), ES modules. Do not add TypeScript** (`.ts`/`.tsx`, `tsconfig`). Document shapes with JSDoc `@typedef` instead (see `data/projects.js`).
- Tailwind CSS v4 via `@tailwindcss/postcss`. **There is no `tailwind.config.js`**: theme tokens live in `src/index.css` (`@theme`)
- framer-motion for animation
- Icons: `lucide-react` (UI icons), `react-icons` (brand logos: `si`, `fa`, `tb`)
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
  data/                 # all page content (projects, experience, services, tech registry, gallery)
  sections/             # one component per page section (Hero, Services, Projects, Experience, Gallery)
  components/
    layout/             # Navbar, Footer
    ui/                 # reusable primitives (Button, HoverPreview, Section, Reveal, TechIcon, ShootingStars)
    services/           # service cards and theme-aware service illustrations
    gallery/            # StackedGallery feature: deck, card, preview modal, phone frame, fan geometry
    social/             # LinkedIn / X hover-preview headers and shared profile pieces
    loader/             # intro LoadingScreen: ProgressTrack, Rocket (dark), PaperPlane (light)
    glass/              # LiquidGlass: refraction map math, filter hook, browser support check
    cursor/             # CustomCursor: astronaut (dark) / paper plane (light) art + canvas trail engine
    TechStackCarousel.jsx
  hooks/                # custom hooks (useActiveSection, useAssetPreloader, useFinePointer)
  intro/                # IntroContext, IntroProvider, useIntro: "has the visitor passed the loader"
  theme/                # ThemeContext, ThemeProvider, useTheme
  lib/cn.js             # className joiner
  lib/preload.js        # byte-tracked image preloading, font/page/paint readiness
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
- Use `Button` (`components/ui/Button.jsx`) for buttons and button-styled links: `href` renders an `<a>`, `external` adds `target="_blank" rel="noopener noreferrer"`. Pick a `variant` (`surface` | `ghost` | `icon`) and `size` (`sm` | `md` | `lg` | `icon`) instead of overriding padding with `!` classes.
- Use `TechIcon` with an id from the `tech` registry for any technology logo. Add new technologies to `data/tech.js` and reference them by id.
- Build lists with semantic `<ul>/<li>`. Each page section is a `<section>`. Navigation uses real `<a href="#id">` links (smooth scroll and `scroll-mt-20` handle the offset).
- Keep components small: if a file grows past ~150 lines or mixes concerns, extract sub-components or helpers.

### Animation (framer-motion)

- **Always respect reduced motion.** Read `useReducedMotion()` and either skip the animation (`initial={false}`) or set the duration to 0. CSS animations need a `prefers-reduced-motion` override.
- For "fade up on scroll", use `<Reveal>` (`as`, `delay`, `amount`) instead of repeating `initial` / `whileInView` / `viewport` props.
- Animate only `transform` and `opacity`. Do not animate layout properties (width, height, top, left).
- Use springs for interactive motion (hover, drag, pose changes) and short eased tweens for fades. Exits should be faster than entrances.
- Gate hover-only effects to `pointerType === 'mouse'` so touch taps don't trigger a hover state followed by a click.
- Pull magic numbers (spring configs, offsets, durations) into named constants at the top of the file.

### Intro loader

Before the site is shown, a full-screen loader tracks real loading progress and then waits for the visitor to click **Continue**. It uses a rocket over the starfield in dark mode and a paper plane on a dashed line in light mode.

- **Two stages.** `#boot-loader` in `index.html` (plain HTML/CSS) shows while the JS bundle downloads. `IntroProvider` removes it once React's `LoadingScreen` takes over. Both keep the track at the exact viewport centre, `w-[min(28rem,80vw)]`; change them together.
- **Once per tab session.** Continue sets `sessionStorage.introSeen = '1'`. The inline script in `index.html` then adds `intro-seen` to `<html>` before paint, which hides the boot loader and makes `IntroProvider` start with `hasEntered = true`.
- **The site renders behind the loader**, invisible and `inert`, so its images and fonts load and paint. Don't conditionally mount the site on `hasEntered`.
- **What progress means** (`useAssetPreloader`): every `<img>` inside `#root` is downloaded with byte-level progress, then decoded. Fonts, the window `load` event and a final paint come after that. Progress never decreases and holds at 99% until everything has settled. A failed resource counts as settled.
- **New images are tracked automatically** as long as they render as an `<img>` inside `#root` on first render. Images added later (on click, from CSS backgrounds or external URLs) are not tracked. If one must be waited on, render it in the initial tree.
- **Fonts:** if you add or rename a web font, update `FONT_FACES` in `lib/preload.js`.
- **Timing:** the loader shows for at least 1.2 s, so cached visits don't just flash past. Continue appears only after tracked resources, fonts, page load and paint have settled; a failed resource counts as settled.
- **Entrance animations that play on mount** (like Hero's) must wait for `hasEntered` from `useIntro()`, or they play unseen behind the loader.
- **Flight:** `useFlightPath` runs an initial cruise, one gentle glide selected from `flightPaths.js`, then settles and stops scheduling frames. Available paths are `lift`, `breeze`, and `settle`; each begins and ends at `(0, 0)` with `z = 1`, within the space reserved above (`mb-24`) and below (`mt-14`) the bar. Selection rotates across page loads when storage is available and falls back to a random path otherwise. Light mode clouds drift aside as the plane passes them. Reduced motion disables vehicle flight.
- **Exit choreography:** `LoadingScreen` exits with the `exit` variant label, which propagates to the vehicle (rocket turns nose-up and launches, plane swoops away). Then the screen fades and the site fades in.

### Glass

- Use `LiquidGlass` (`components/glass/LiquidGlass.jsx`) for standalone glass surfaces, not buttons or tech-stack chips. `Button` variants (`surface`, `ghost`, `icon`) stay flat; do not wrap them in LiquidGlass or add a glass variant. Tech-stack chips stay flat and static.
- Reserve glass for standalone chrome where it improves hierarchy. Keep buttons readable and visually distinct, and keep photo-first gallery cards photographic rather than adding glass overlays that obscure images or multiply refraction work.
- **Strength presets:** `strength="strong"` (default) has a circular-cap bezel, lens magnification and a visible rainbow fringe. `strength="subtle"` is a thin rim bend only. Explicit `bezel`, `thickness`, `ior`, `magnify` and `profile` props override the preset. Bezel and thickness are automatically capped by the element's size.
- **Performance:** use `aberration={false}` (one filter pass instead of three) when there are many glass elements or they move.
- **Clear, not frosted:** refraction comes from an SVG displacement map (`refraction.js`). Gloss and reflections come from the `.liquid-glass*` CSS layers in `index.css`. Keep blur at 2px or less, including in the fallback.
- **Refraction needs detail behind it.** Over a flat colour (such as a dark card's opaque surface) the glass bends nothing visible and shows only its gloss. Debug with the `data-glass="refract" | "fallback"` attribute in DevTools.
- **Chromium only for refraction, by design.** Safari and Firefox get the `.liquid-glass-fallback` look (same rim, sheen and shadow, with no bending). Don't try to force refraction there.
- **One map per element size.** It regenerates on resize through ResizeObserver. Don't put glass on elements whose size animates every frame; animate `transform` instead.
- **Don't break the backdrop:** ancestors of a glass element must not have `backdrop-blur`/`backdrop-filter`, `filter`, `mask` or `opacity < 1` in their resting state. Each of those cuts off what the glass can see and refract.
- Text on glass sets its own colour (e.g. `text-gray-900 dark:text-white`). Over photos, add a light tint such as `bg-black/20` for legibility.
- The rim light follows the mouse through the `--glass-light` CSS variable. It stays fixed for touch and reduced motion. `interactive={false}` disables both pointer tracking and hover/focus rim emphasis.

### Custom cursor

- On mouse/trackpad devices (`useFinePointer`), `CustomCursor` replaces the system cursor. Dark mode shows a mini astronaut whose jetpack puffs air wisps; light mode shows a paper plane trailing a fading dashed pencil line. Touch devices get nothing extra.
- The system cursor is hidden through `html.custom-cursor * { cursor: none !important }`. `cursor-pointer` classes stay in the code anyway, since they're the fallback whenever the custom cursor isn't active.
- **Click precision comes first:** the art's `hotspot` (in `CursorArt.jsx`) sits exactly on the pointer with no lag. Only tilt, scale, idle bob and the trail add motion. If you redraw the art, update its `hotspot` and `emitter` coordinates.
- **The trail is a plain-JS canvas engine** (`cursor/trail.js`) that runs only while there's something to draw. Don't move it into React state.
- Hovering anything matching `INTERACTIVE` (links, enabled buttons, `[role="button"]` and so on) grows the cursor and shows a glow; pressing squishes it.
- Reduced motion keeps the custom art but drops the trail, tilt and bob.
- It's rendered last in `App.jsx` at `z-999` (trail) and `z-1000` (cursor), so it sits above the loader (`z-150`) and the gallery preview (`z-100`). Keep new overlays below `z-999`.

### Accessibility

- Decorative icons and SVGs: `aria-hidden="true"`. Icon-only buttons need an `aria-label`.
- Modals and overlays: `role="dialog"`, `aria-modal`, close on Esc and backdrop click, keep focus trapped inside, restore focus to the opener when closed, lock page scroll, and render through a portal to `document.body` (see `components/gallery/GalleryPreview.jsx`).
- Every meaningful image needs a descriptive `alt`. Duplicated or decorative images get `alt=""`.
- Never remove focus outlines without a `focus-visible:` replacement.

### Assets

- New images added to `src/assets` should be optimised: resized to roughly 2x the displayed size and compressed, preferably `.webp`/`.avif`, never multi-MB camera originals. Don't convert, resize or replace existing images unless asked.
- Use `loading="lazy"` and `decoding="async"` on below-the-fold images.

### Code style

- No semicolons, single quotes, 2-space indent, trailing commas in multi-line literals.
- Import order: third-party packages, then local modules (assets, components, config/data, lib, theme).
- Comments explain **why**, not what. Use JSDoc on exported components and helpers whose purpose isn't obvious.
- No dead code: delete unused components, files and CSS rather than commenting them out. Git keeps the history.
- Code must pass `npm run lint` with no errors. Write it to the ESLint config (`eslint.config.js`), but don't run lint yourself (see Commands).

### Content & copy

- Personal details (name, emails, links, resume URLs) live only in `config/site.js`. Never hard-code them elsewhere.
- The LinkedIn / X hover previews are replicas, not live embeds (both platforms block that). Their content lives in `data/social.js`. LinkedIn images are local (`assets/social/linkedin-banner.jpg`, `assets/social/linkedin-avatar.jpg`). The X avatar comes from `unavatar.io` by handle. The X banner is the local `assets/social/x-banner.jpg`; replace it when the profile header changes. A missing or broken image falls back to a gradient.
- Don't rewrite the owner's copy (bios, job descriptions, taglines) unless asked.

## Git

- Work on `main` unless told otherwise. Commit only when asked.
- Write descriptive commit messages (e.g. `feat(gallery): add keyboard navigation to preview`), not `features` or `fixed`.
