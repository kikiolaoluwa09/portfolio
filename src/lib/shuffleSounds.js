// What each card shuffle sounds like, one recipe per technique in gallery/shuffles/moves. A recipe
// gets Ruido's layer makers and how long the technique runs, so the sound ends with the cards.

const mix = (from, to, t) => from + (to - from) * t

/** `count` sounds over `seconds`. `make` gets how far along each is (0 to 1), and its start time. */
function train(count, seconds, make, timing = (t) => t) {
  return Array.from({ length: count }, (_, index) => {
    const t = count > 1 ? index / (count - 1) : 0
    return make(t, timing(t) * seconds, index)
  })
}

const speedUp = (t) => Math.sqrt(t)
const slowDown = (t) => t * t

/** @type {Record<string, (kit: object, seconds: number) => object[]>} */
export const shuffleSounds = {
  // Two corners purring together, then the arch falling in a flutter.
  riffleBridge: ({ tick, air }, s) => [
    ...train(16, s * 0.42, (t, at) => tick(mix(1700, 3100, t), { offset: s * 0.16 + at, peak: mix(0.16, 0.34, t), pan: Math.sin(t * 40) * 0.4 }), speedUp),
    air(900, 3200, { offset: s * 0.58, attack: 0.05, decay: 0.2, peak: 0.16 }),
    ...train(12, s * 0.2, (t, at) => tick(mix(2900, 1500, t), { offset: s * 0.78 + at, peak: mix(0.3, 0.12, t) })),
  ],
  // Packets chopped down one after another, then a tap on the table.
  overhand: ({ knock, tick, thud }, s) => [
    ...train(5, s * 0.5, (t, at, i) => [
      knock(i % 2 ? 210 : 175, { offset: s * 0.24 + at, peak: 0.3, pan: -0.3 }),
      tick(1500, { offset: s * 0.24 + at, peak: 0.16, pan: -0.3 }),
    ]),
    thud(120, { offset: s * 0.93, peak: 0.45 }),
  ],
  // Long slides, each lower than the last.
  hinduStrip: ({ air, tick }, s) =>
    train(5, s * 0.75, (t, at) => [
      air(mix(3000, 1900, t), mix(1100, 600, t), { offset: at, attack: 0.03, decay: 0.16, peak: 0.26 }),
      tick(1300, { offset: at + 0.14, peak: 0.2 }),
    ]),
  // A zip: perfectly even teeth, climbing.
  faroWeave: ({ tick }, s) =>
    train(26, s * 0.75, (t, at, i) => tick(mix(1500, 4200, t), { offset: s * 0.18 + at, peak: 0.2, pan: i % 2 ? 0.5 : -0.5 })),
  // Palms stirring cards round a felt table.
  washTable: ({ air, tick }, s) => [
    ...train(4, s * 0.78, (t, at, i) =>
      air(i % 2 ? 1500 : 500, i % 2 ? 500 : 1500, { offset: at, attack: s * 0.09, decay: s * 0.14, peak: 0.24, pan: i % 2 ? 0.5 : -0.5 }),
    ),
    ...train(9, s * 0.8, (t, at, i) => tick(1100 + ((i * 7) % 5) * 260, { offset: at + (i % 3) * 0.03, peak: 0.08 })),
  ],
  // Cards snapped round a ring of piles, then thrown together.
  pileDeal: ({ tick, knock }, s) => [
    ...train(10, s * 0.6, (t, at, i) => tick(i % 2 ? 2300 : 1900, { offset: at, peak: 0.3, pan: Math.cos(t * Math.PI * 4) * 0.7 })),
    ...train(4, s * 0.2, (t, at) => knock(mix(170, 230, t), { offset: s * 0.74 + at, peak: 0.28 })),
  ],
  // Four piles set down on wood, slid past each other, stacked.
  packetCut: ({ knock, air, thud }, s) => [
    ...train(4, s * 0.2, (t, at) => knock(mix(260, 180, t), { offset: at, peak: 0.34, pan: mix(-0.7, 0.7, t) })),
    air(700, 1800, { offset: s * 0.34, attack: 0.08, decay: 0.2, peak: 0.2, pan: -0.4 }),
    air(1800, 700, { offset: s * 0.54, attack: 0.08, decay: 0.2, peak: 0.2, pan: 0.4 }),
    ...train(3, s * 0.18, (t, at) => thud(mix(110, 150, t), { offset: s * 0.78 + at, peak: 0.36 })),
  ],
  // Three packets circling past the ears.
  orbitCut: ({ air, knock }, s) => [
    ...train(3, s * 0.6, (t, at, i) =>
      air(mix(500, 900, t), mix(1900, 2700, t), { offset: at, attack: s * 0.1, decay: s * 0.14, peak: 0.22, pan: [-0.8, 0.8, 0][i] }),
    ),
    knock(200, { offset: s * 0.9, peak: 0.36 }),
  ],
  // A wheel blooming open like a music box, then folding shut.
  circleFan: ({ tone, tick, air }, s) => [
    ...train(8, s * 0.42, (t, at, i) => tone({ frequency: 523 * 2 ** ([0, 2, 4, 7, 9, 12, 14, 16][i] / 12), offset: at, decay: 0.16, peak: 0.07 }), slowDown),
    ...train(12, s * 0.42, (t, at) => tick(mix(1600, 2800, t), { offset: at, peak: 0.14, pan: mix(-0.6, 0.6, t) }), slowDown),
    air(2600, 700, { offset: s * 0.8, attack: 0.03, decay: 0.18, peak: 0.24 }),
  ],
  // One big sheet of paper sweeping open.
  giantFan: ({ air, tick, thud }, s) => [
    air(400, 3400, { offset: s * 0.08, attack: s * 0.2, decay: s * 0.16, peak: 0.34 }),
    ...train(7, s * 0.24, (t, at) => tick(mix(2200, 1500, t), { offset: s * 0.5 + at, peak: 0.16, pan: mix(-0.6, 0.6, t) })),
    thud(95, { offset: s * 0.9, peak: 0.42 }),
  ],
  // Cards pouring down, then a ribbon wave running along the table.
  waterfall: ({ tick, air }, s) => [
    ...train(18, s * 0.36, (t, at) => tick(mix(3400, 1200, t), { offset: at, peak: mix(0.12, 0.26, t) }), speedUp),
    air(800, 2200, { offset: s * 0.5, attack: s * 0.08, decay: s * 0.1, peak: 0.2, pan: -0.6 }),
    air(2200, 800, { offset: s * 0.68, attack: s * 0.08, decay: s * 0.1, peak: 0.2, pan: 0.6 }),
  ],
  // A tall column let go: drops falling into a pool, each deeper.
  cascade: ({ tone, tick }, s) =>
    train(9, s * 0.6, (t, at) => [
      tone({ frequency: mix(980, 330, t), glideTo: mix(1250, 420, t), glideTime: 0.07, offset: s * 0.3 + at, decay: 0.1, peak: 0.1 }),
      tick(mix(2600, 1300, t), { offset: s * 0.3 + at, peak: 0.12 }),
    ]),
  // Cards springing from the left hand to the right.
  springArc: ({ tick, tone }, s) => [
    ...train(20, s * 0.72, (t, at) => tick(1500 + Math.sin(t * Math.PI) * 2200, { offset: at, peak: 0.2, pan: mix(-0.9, 0.9, t) })),
    tone({ frequency: 240, glideTo: 520, glideTime: 0.12, offset: s * 0.86, decay: 0.14, peak: 0.12 }),
  ],

  // The parts every shuffle shares.
  turnOver: ({ tick, air }, s) => [
    air(700, 2400, { attack: 0.03, decay: 0.16, peak: 0.16 }),
    ...train(6, s * 0.5, (t, at) => tick(mix(1700, 2300, t), { offset: at, peak: 0.16 })),
  ],
  square: ({ knock, tick }) => [knock(230, { peak: 0.3 }), tick(1700, { offset: 0.03, peak: 0.16 })],
  deal: ({ tick }, s) =>
    train(9, s * 0.7, (t, at) => tick(mix(1800, 2700, t), { offset: at, peak: 0.26, pan: mix(-0.7, 0.7, t) })),
}
