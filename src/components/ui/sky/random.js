export const rand = (min, max) => min + Math.random() * (max - min)
export const pick = (items) => items[Math.floor(Math.random() * items.length)]
export const wrap = (value, max) => ((value % max) + max) % max
