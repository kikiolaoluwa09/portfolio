# Plan: touch interactions, draggable Snapshots, micro-interactions and light mode

Status: **implemented, not yet run or tested on a device.** See [Changes made while building](#changes-made-while-building) for where the code differs from this plan.

## Summary

| # | Requirement | Approach | Main files |
|---|---|---|---|
| 1 | Hold hero buttons on touch to see the hover cards | One shared `useLongPress` hook; cards stay on screen at every width | `HoverPreview`, `Hero`, new hook |
| 2 | Drag and drop to shuffle Snapshots | A separate drag layer around each card; neighbours part to show the slot | `gallery/*` |
| 3 | Wider fan on phones and tablets | A table of deck sizes per viewport | `gallery/fan.js` |
| 4 | 10+ micro-interactions | 14 listed, all built from animations the site already has | mostly `ui/*` |
| 5 | Better light mode colours | A palette taken from your own illustrations, as `@theme` tokens | `index.css` and the light classes |

No new dependencies, no TypeScript, and dark mode keeps its current colours.

## What I found in the code

These shape the plan:

1. **Hero cards would be cut off on phones.** Each card is 320px wide and centred on its button. On a 375px screen the Email card would run past the right edge, and the Hero's `overflow-hidden` clips it. Hold-to-preview needs a positioning fix as well as a gesture.
2. **Raising the fan's maximum angle alone does nothing on tablets.** `MAX_DECK_ROTATE` is 42°, but 15 cards × 5° per card only reaches 35°. The per-card angle has to go up too.
3. **Dragging the existing card element would fight its animation.** The fan pose already owns that element's `x`, `y` and `rotate`. Dragging needs its own layer.
4. **Many current effects never run on touch.** Tailwind v4 applies `hover:` only on devices that can hover, so icon springs, chip wobbles and the title jelly are desktop-only today.
5. **Lifting on focus would break "tap to lift, tap again to open".** A tap focuses the button before the click arrives, so the card would already count as lifted. The lifted state has to be recorded at `pointerdown`.

---

## 1. Hold hero buttons to show their cards

### Behaviour

| Input | Result |
|---|---|
| Mouse hover, keyboard focus | Unchanged |
| Quick tap | Follows the link, as now |
| Touch and hold for 180ms | Card pops out of the button, with a small vibration where supported (Android) |
| Release after a hold | Card stays open and the link does not fire. Tap the card to open the link. |
| Tap outside, hold another button, scroll more than 24px, or Esc | Card closes |
| Finger moves more than 10px before 180ms | Treated as a scroll; nothing opens |

**Why 180ms and not 0ms:** at 0ms every ordinary tap, and every scroll that starts on a button, would flash a card. The button already squashes and ripples the moment it is touched, so it still feels immediate. It also beats the phone's own long-press menu, which appears at roughly 500ms.

**Trade-off:** the browser's link menu (copy link, open in new tab) has to be suppressed on these four buttons, or it would cover the card. Footer links keep it.

### Implementation

- **New `src/hooks/useLongPress.js`**, shared with the deck (section 2).
  - Ignores `pointerType === 'mouse'`.
  - Owns the timer, the movement tolerance, and cancellation on `pointercancel` and unmount.
  - After a successful hold, swallows the next `click` (capture phase) and the touch `contextmenu`.
  - Clears the swallow flag on the next `pointerdown`, so a later tap is never lost.
- **`HoverPreview.jsx`**
  - Calls the hook and warms the card's images at touch `pointerdown`, so they have a head start.
  - While opened by touch, listens on `document` for outside presses and scroll. Listeners are removed on close.
  - Trigger wrapper gets `select-none [-webkit-touch-callout:none]`.
- **New `src/components/ui/previewPlacement.js`** (pure maths). Measured once on open:
  - Shifts the card sideways to keep a 16px gutter on both sides.
  - Moves `transformOrigin` by the same amount, so the droplet still grows out of its button.
  - Opens below the button when there is more room there (landscape phones).
- **`Hero.jsx`**: `overflow-hidden` becomes `overflow-x-clip`, so a card opening below isn't cut off.
- **Accessibility:** the card stays `aria-hidden`, and screen readers keep the existing `aria-describedby` text. Reduced motion shows and hides it with no spring.

---

## 2. Draggable Snapshots

### Behaviour

| Action | Mouse | Touch |
|---|---|---|
| Lift a card | Hover | Tap, or hold 180ms |
| Open the viewer | Click | Tap the lifted card |
| Drag | Press and move | Swipe sideways, or hold and then move in any direction |
| Scroll the page | Wheel | Swipe vertically over the deck (changed in the third round) |
| Reorder | Drop on the deck | Same |

- **While dragging:** the card straightens, grows slightly, swings with your speed, and its glare follows your finger. Neighbours part to show where it will land.
- **On drop:** it springs into the nearest slot. A cancelled gesture (incoming call, system swipe) returns it to its original slot.
- **Order** lasts until reload, like deleted photos, and the viewer's filmstrip uses the same order.

**Why two taps on touch:** on a phone only about 10px of each card shows between its neighbours, so a single tap often hits the wrong photo. Lifting first lets you see what you picked.

**Why vertical swipes still scroll:** the deck fills most of a phone's width. If it captured every touch, visitors would get stuck on it.

### Implementation

Each transform keeps one owner, as `CLAUDE.md` requires:

```
<ul> deck
  <li> DRAG layer   new: x/y from the finger, and z-index
    <button> POSE   existing: fan position
      <div> TILT    existing: 3D tilt, squash, plus new drag swing
```

The drag layer sits outside the rotated pose, so the card follows the finger exactly instead of drifting at an angle.

- **`StackedGallery.jsx`**
  - One `deck` state array replaces `removedSources`, because order and deletion are the same list.
  - New state: `drag: { index, dropIndex } | null`. `dropIndex` updates only when the slot changes, not on every move.
  - The deck's `onPointerLeave` reset becomes mouse-only. On touch it fires on every release and would drop the card immediately.
  - A press outside the deck drops the lifted card.
- **`DeckCard.jsx`** (149 lines today, so it must be split)
  - New `DeckCardFace.jsx`: photo, lens, glare and ripples.
  - New `useDeckDrag.js`: framer-motion `useDragControls` with `dragListener={false}`, started by mouse press, sideways swipe or hold.
  - Cards use `touch-pan-y`. Once a hold succeeds, a non-passive `touchmove` listener blocks scrolling for that gesture only.
  - `dragSnapToOrigin` and `dragMomentum={false}`; `dragConstraints` is the deck with light elasticity, so a card can't be lost off screen.
  - A drag suppresses the click that follows it, so dropping never opens the viewer.
  - Cursor bounds get cached per hover. The card currently measures itself on every move, which `CLAUDE.md` forbids.
- **`fan.js`** (pure): `slotCenters(count, tier)`, `nearestSlot(x, centers)`, `moveItem(list, from, to)` and a `heldPose`.
- **Performance:** the glass lens is off while a card is being dragged, so no refraction filter reruns per frame.

### Keyboard and non-drag alternative

Dragging can't be the only way to reorder (WCAG 2.5.7):

- **Alt + ←/→** moves the focused card. Focus stays on it, and a `role="status"` line announces "Moved to position 3 of 15".
- A small **Shuffle** button under the deck randomises the order with a riffle (micro-interaction 13). **Decision 6.**

Reduced motion: dragging still works because it is direct control, but swing, tilt and springs are off and cards snap into place.

---

## 3. Fan angle per device

`DECK_TIERS` in `fan.js` replaces the compact on/off flag. A small `useDeckTier.js` hook picks the row with `matchMedia`.

| Viewport | Typical device | Card | Max angle now → new | Spread now → new | Neighbour push |
|---|---|---|---|---|---|
| < 360 | iPhone SE 1st gen, folded Galaxy Fold | 120×176 | 18° → **22°** | 28 → 20 | 8 |
| 360–479 | Most phones | 120×176 | 18° → **28°** | 28 | 10 |
| 480–639 | Large phones, small landscape | 120×176 | 35° → **40°** | 64 | 12 |
| 640–767 | Small tablets, landscape phones | 176×256 | 35° → **38°** | 64 | 16 |
| 768–1023 | iPad Mini, Air, Pro 11 portrait | 192×288 | 35° → **46°** | 64 | 16 |
| ≥ 1024, touch | iPad landscape, Pro 13 | 192×288 | 35° → **46°** | 64 | 16 |
| ≥ 1024, mouse | Laptop, desktop | 192×288 | 35° (unchanged) | 64 | 16 |

- I calculated the fan's width at each range's narrowest screen. The resting fan fits the content area, and the fan with a lifted card fits the screen. 28° is about the limit at 360px.
- Per-card angle goes to 7° for the 40–46° rows so the new maximum is actually reached (finding 2).
- The steeper tablet fan hangs lower, so the deck grows to `md:h-96`, with `lg:h-88` kept for mouse desktops.

### Other responsive work

- On touch screens (`pointer-coarse:`), navbar links, small buttons and the copy button get at least a 44px touch area. Desktop sizes don't change.
- Check the navbar still fits at 320px after that change.

---

## 4. Micro-interactions

All 14 reuse existing motion (`popVariants`, `animate-jelly`, `water-ring`, `heartbeat`, `ease-jelly`, `Ripples`, `Liquid`). The last column shows how each runs without a mouse. All are off under reduced motion.

| # | Where | What happens | Reuses | On touch |
|---|---|---|---|---|
| 1 | Section titles, footer brand | Wobble when pressed as well as hovered | `animate-jelly` | Tap |
| 2 | Tech chips in cards | Pop in one after another when the card arrives | `popVariants` | Scroll |
| 3 | Tech chips in cards | Icon springs when pressed | `ease-jelly` | Tap |
| 4 | Carousel chips | Water ripple on press | `Liquid ripple` | Tap |
| 5 | Service badge and bullets | Bubble in as the card lands | `popVariants` | Scroll |
| 6 | Services banner image | Gel landing, ripple on press | `Reveal`, `Liquid` | Scroll, tap |
| 7 | Experience timeline | Bar fills as you scroll past it | `ScrollProgress` spring | Scroll |
| 8 | Timeline dots | Pop in as each role arrives | `popVariants` | Scroll |
| 9 | Live Demo icons | Arrow nudges up and out | `ease-jelly` | Press |
| 10 | Download PDF | Arrow dips, like dropping into a tray | `ease-jelly` | Press |
| 11 | Theme toggle | One water ring spreads on switch | `water-ring` | Tap |
| 12 | Copy button | One water ring on success | `water-ring` | Tap |
| 13 | Shuffle button | Icon spins and the deck riffles into its new order | Pose spring, intro stagger | Tap |
| 14 | Footer heart | Beats when tapped | `heartbeat` | Tap |

Implementation notes:

- One new primitive, `components/ui/JellyTap.jsx`, covers 1 and 14: it plays a CSS animation once per press and clears it on `animationend`.
- 11 and 12 share a one-shot `--animate-water-ring-once` token; the existing one loops forever.
- 2 and 5 use one viewport observer per card with staggered children, not one per chip.
- 7 scales a line with `scaleY`, so nothing is laid out again while scrolling.

---

## 5. Light mode colours

Today light mode is white with mid-grey buttons, chips and text, so it looks unfinished beside dark mode. Your service illustrations already use a strong palette: blue `#0A66C2`, coral `#EA4335` and ink `#111827`. I suggest building on it.

### Chosen palette: "Paper & sky"

| Token | Value | Used for | Contrast |
|---|---|---|---|
| `paper` | `#F5F9FE` | Page background | – |
| `ink` | `#111827` | Headings, main text | 16.8:1 on paper |
| `ink-muted` | `#475569` | Secondary text | 7.2:1 on paper, 6.4:1 on chips |
| `mist` | `#E3EDF9` | Buttons, chips, badges | Ink text passes easily |
| `mist-strong` | `#D0E1F5` | Their hover state | 13.3:1 with ink |
| `line` | `#C9D8EA` | Borders, dots, timeline | Decorative |
| `accent` | `#0A66C2` | Title wave, title gradient, current role, focus rings | 5.4:1 on paper |
| `coral` | `#C5301F` | Very sparing highlights | 5.2:1 on paper |

It suits the paper plane theme too. The alternatives were warm cream with amber, or a cleaner neutral grey. You chose Paper & sky.

### Implementation

- Tokens go in `@theme`, and light utilities switch to them. `dark:` classes don't change.
- `mist` is close to `paper` in brightness, so buttons and chips also get a `line` border.
- Section cards stay fully clear, per `CLAUDE.md`. Their black shadow becomes a softer blue-grey one in light mode.
- The navbar's active bubble stays neutral, per `CLAUDE.md`.
- The JavaScript yellow (1.1:1) and React cyan (1.3:1) icons nearly vanish on light chips. They get deeper light-mode shades in `data/tech.js` and keep brand colours in dark.
- **Places that must change together, or the old white will show:**
  - `body` in `index.css`
  - `#boot-loader` in `index.html`, including its dots
  - Carousel edge fades
  - Timeline dot rings
  - Deck card focus-ring offset
  - Footer background
- The photo viewer and the LinkedIn / X replicas keep their own colours, because they imitate real products.

---

## Changes made while building

| Plan | Built | Why |
|---|---|---|
| Hold for 180ms | **250ms** | Slow but ordinary taps last about 200ms and would have opened the card instead of the link |
| Alt + ←/→ to reorder | **Shift + ←/→** | Alt + ← is the browser's Back shortcut |
| framer-motion `useDragControls` | Own `useDeckDrag` hook, still using framer's springs | framer measures layout for all 15 cards, and treats a touch cancelled by the browser as a drop |
| `DeckCard` holds the deck logic | `SnapshotDeck`, `DeckCardFace`, `useCardTilt`, `useDeckShuffle` split out | Keeps files near the 150-line guideline |
| Dragged card straightens in place | It is also shifted to stay under the finger | Cards pivot at the bottom, so an outer card would have jumped up to about 80px away |

### Second round

| Request | Built |
|---|---|
| Casino shuffle, backs showing | 13 beats, about 6 seconds: turn over, square, split, riffle, bridge, cascade, hand-to-hand spring, second riffle, deal face up. Press Shuffle again to skip to the deal |
| Magnetic snap | Cards near the deck are pulled to a slot and lean to its angle; drops snap flush instead of staying lifted |
| Loading screen | Old rocket, plane and track removed; new typographic screen after the two loading references |
| Astronaut cursor | Redrawn after the two astronaut references, with idle, hover and press behaviour |

Extra checks:

- [ ] Shuffle on a phone and a desktop: backs show, nothing is cut off, every photo is face up at the end.
- [ ] Press Shuffle during a shuffle, and right after a drag.
- [ ] Drag a card slowly away from the deck and back; it should let go, then catch.
- [ ] First visit in a new tab, in both themes: no jump between the boot words and the React ones.
- [ ] Loading screen at 320px wide and on a landscape phone.
- [ ] Astronaut: the fingertip is exactly where clicks land.

### Third round: Snapshots

| Request | Built |
|---|---|
| Five more casino shuffles, picked at random | Six in total, 4.6 to 6.4 seconds each: riffle and bridge, overhand, wash, circle fan, four-packet cut, waterfall and ribbon. All six play before any repeats. The riffle no longer runs twice within its own sequence |
| Some cards missing after a shuffle | The photo is now always painted and the card back only covers it. Before, the browser hid each side in 3D, the likely cause. Not reproduced, so it needs checking |
| Drag on touch as on desktop | A card follows the finger in any direction straight away. Trade-off: the page scrolls from around the cards, not from on them |

- [ ] Press Shuffle at least seven times on a phone and a desktop: six different routines, and all 15 photos visible after each.
- [ ] Press Shuffle again mid-way in each routine; it skips to the deal.
- [ ] On a phone, pull a card straight up, straight down and sideways. The page stays still and the card snaps home.
- [ ] Tap still lifts, a second tap opens, and the page scrolls from beside and below the cards.

### Fourth round: launch, 3D astronaut, daytime sky, twelve shuffles

| Request | Built |
|---|---|
| Six more, more complicated shuffles | Twelve routines. New: zipper fan (faro, giant fan, cascade), Hindu bridge (Hindu, riffle, false cut), pile wash (piles, wash), dealer's routine (riffle, Hindu, spring, false cut), faro piles (sideways faro, piles, cascade), joker's wild (spring, giant fan, false cut). The first six each gained another technique |
| Better drag and drop | Sticky slots, a glowing landing outline, cards that can be thrown, a light vibration per slot (Android), and a drop that keeps the card's own speed |
| 3D astronaut | Three.js model built in code, loaded after the page; the drawn one is the fallback |
| Astronaut on phones and tablets | Bottom-right companion: nine tricks, reaches for passing icons and makes them pop, reacts to taps and scrolling |
| Light mode | "Daytime sky": `sky-day` `#BFE0FA` fading to `paper` `#FFFAF2`, with a sun and drifting clouds. Replaces the page colour in section 5 |
| Space-themed loading screen | Same words, percentage, arrow and Continue, over a shuttle launch that follows real progress |
| Organised images | References in `design/references`, camera originals in `design/originals`, only used images in `src/assets` |

- [ ] Press Shuffle thirteen times: twelve different routines, all photos visible after each, nothing off screen at 320px.
- [ ] Throw a card sideways; drop one on the border between two slots.
- [ ] Loading screen in both themes at 320px, on a landscape phone and on a desktop; Continue launches the shuttle before the curtain lifts.
- [ ] Astronaut cursor: clicks land on the fingertip. Companion: never blocks a tap, stays off "Back to top".
- [ ] Reduced motion: still astronaut, no launch, no clouds moving.

### Fifth round: paper & pencil, shuffle rules

Replaces the light mode and shuffle rows of the fourth round.

- **Light mode:** sky, sun and clouds removed and the page colour is `#F5F9FE` again. Pencil sketches in the margins, two slow paper planes with dashed trails, and a thin pencil outline on cards.
- **Shuffles:** the fixed routines are gone. Each press composes one from thirteen techniques under the rules in `shuffles/rules.js`.

- [ ] Press Shuffle ten times: each differs in techniques, and in how many, from the one before; all photos visible after each.
- [ ] Light mode at 320px, tablet and desktop: sketches stay faint behind text, in the page and on the loading screen.

### Sixth round: touch drag, quieter sky, runway, micro-interactions

- **Touch drag:** the card cancelled its own drag when it took the touch over from the photo inside it. Fixed, and the browser's long-press menu is blocked on cards and Hero buttons.
- **Dark sky:** uneven star mix, one shooting star at a time, faint constellations (rocket, paper plane, `</>`, playing card, K).
- **Light loading screen:** a pencil-drawn plane taxis in with progress and takes off on Continue. Dark keeps the shuttle.
- **Micro-interactions:** circular theme reveal, pencil underlines, rising words, dealt-in cards, popping Hero buttons, scroll cue, bubbling achievements, one-time card nudge on touch.

- [ ] Phone and tablet: drag a card in every direction, throw one, hold one for two seconds. No browser menu, and the page doesn't scroll.
- [ ] Switch theme twice quickly; the final theme is right and nothing stays frozen.
- [ ] Light loading screen at 320px, landscape phone, tablet and desktop: runway clear of the words, plane leaves before the curtain.
- [ ] Dark sky for a minute: constellations readable but never distracting.

### Seventh round: real iPhone viewer, cursor colours, glass Continue

- **Viewer:** rebuilt in `gallery/viewer/` with real iPhone proportions, working menus, a details sheet, a proper delete prompt, tap to hide the controls and a slideshow.
- **Cursor:** astronaut recoloured to white, ice blue and near-black; the paper plane to ink, white and blue.
- **Loader:** Continue is a liquid glass lens over an orange disc.

- [ ] Viewer in both themes at 320px, landscape phone, tablet and desktop: nothing clipped, text readable.
- [ ] Every menu opens beside its button, closes on an outside press and Escape, and works with Tab and the arrows.
- [ ] Swipe, tap, double-tap and pull a sheet down on a real phone.
- [ ] Continue: hover, touch and keyboard, in Chrome and Safari.

### Eighth round: pilot, phone glass

- **Pilot:** light mode's companion on touch devices. Shares the astronaut's joints, so every trick works; only the outfit differs.
- **Phone:** hover-card glass on buttons and menus, iOS-style icons, and a Dynamic Island with a light edge that opens out for messages.

- [ ] Phone in light mode: pilot arrives, beats its wings, does tricks, greets icons. Switch theme: the astronaut flies in instead.
- [ ] Viewer: menus readable over bright and dark photos; "Link copied" opens from the island; play mark during a slideshow.

## Order of work

Each step works on its own and can be reviewed or committed separately.

1. **Light mode tokens.** First, so later steps use the final colours.
2. **Hold to preview:** `useLongPress`, placement, Hero.
3. **Fan tiers.**
4. **Draggable deck.** Largest and riskiest; depends on 2 and 3.
5. **Micro-interactions and touch targets.**
6. **`CLAUDE.md` update:** tap behaviour, deck tiers, long press, new tokens, hooks and files.

## Checks

`CLAUDE.md` stops me running lint, build or the dev server unless you ask, and there is no test suite. After each step you would run `npm run lint`, `npm run build`, and `npm run dev -- --host` to open it on a real phone. Long press and drag-versus-scroll can't be trusted in desktop device emulation.

- [ ] iPhone Safari and Android Chrome: hold each hero button. Card is fully visible, no system menu, link doesn't fire on release.
- [ ] Quick tap on each hero button still follows the link.
- [ ] Vertical swipe starting on a hero button scrolls the page.
- [ ] Drag a card to the first, middle and last slot. The viewer doesn't open on drop and its filmstrip matches.
- [ ] Delete a photo in the viewer after reordering; the right one goes.
- [ ] No sideways scroll or clipped fan at 320, 360, 390, 430, 480, 640, 768, 820, 1024 and 1180px, plus a landscape phone.
- [ ] Rotate the device with a card lifted and with a preview open.
- [ ] Keyboard: reorder with Shift + arrows, focus kept, move announced.
- [ ] Reduced motion: everything still works with no springs.
- [ ] Light mode: no white flash from boot loader to intro to site. Dark mode looks the same as before.

## Decisions

| # | Question | Recommendation | Trade-off | Status |
|---|---|---|---|---|
| 1 | Light mode palette | Paper & sky | Cooler feel, but matches your illustrations | **Confirmed** |
| 2 | After releasing a held hero button | Card stays open | Needs a tap outside to close, but the card can be tapped | **Confirmed** |
| 3 | Tapping a deck card on touch | First tap lifts, second opens | One extra tap, but far fewer wrong photos | **Confirmed** |
| 4 | Where a dropped card goes | Nearest slot in the fan | Less free than leaving it where dropped, but the deck stays tidy | **Confirmed** |
| 5 | Snapshots subtitle (your copy, currently "Hover to fan the deck, tap a card to open it") | "Lift a card, drag it around, tap to open it" | Current text mentions hover, which phones don't have | Using recommendation unless you object |
| 6 | Shuffle button under the deck | Add it | One more control, but gives a no-drag way to shuffle | Using recommendation unless you object |
| 7 | Remember the card order after reload | No | Saving adds storage code for little benefit | Using recommendation unless you object |
