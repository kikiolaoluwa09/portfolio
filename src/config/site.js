// Single source of truth for identity, contact details and external links.

// Files in /public are served under Vite's `base` (e.g. /portfolio/), so they
// must be resolved against BASE_URL rather than referenced from the root.
const publicAsset = (path) => `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}${path}`

export const site = {
  name: 'Kikiolaoluwa Adeniran',
  brand: 'Kuks',

  email: 'adeniran.kikiolaoluwa0409@gmail.com',

  social: {
    github: 'https://github.com/kikiolaoluwa09',
    linkedin: 'https://www.linkedin.com/in/kikiolaoluwa-adeniran-bb1b91336/',
    x: 'https://x.com/pontiacMadeKuks',
  },

  resume: {
    liveUrl:
      'https://docs.google.com/document/d/1lhrN4YcKN9zhI0IGsIJ_JiCU-7XTnemP/preview',
    pdfUrl: publicAsset('Kikiolaoluwa-Adeniran-CV.pdf'),
    pdfFileName: 'Kikiolaoluwa-Adeniran-CV.pdf',
  },
}

// Lines for the footer's "Currently" pill; one is picked at random on each visit.
export const currently = [
  { emoji: '📚', text: 'learning Express and Prisma, one route at a time' },
  { emoji: '☕', text: 'on my second cup of coffee' },
  { emoji: '🎧', text: 'listening to Afrobeats while shipping' },
  { emoji: '🧪', text: 'testing Postman collections until they pass' },
  { emoji: '🚀', text: 'building a backend to go with the mobile apps' },
  { emoji: '⚽', text: 'watching Ronaldo highlights for the fifth time this week' },
  { emoji: '🐐', text: 'arguing in the group chat that Ronaldo is still the GOAT' },
  { emoji: '🎯', text: 'rewatching Ronaldo’s free kicks for inspiration' },
  { emoji: '🤸', text: 'doing the Siuuu after every bug I fix, like it is 2013 at the ICC' },
  { emoji: '📺', text: 'refreshing the scores to see if Ronaldo scored' },
  { emoji: '👕', text: 'planning my next jersey, obviously a number 7' },
  { emoji: '🏟️', text: 'treating my Sunday five-a-side like a Champions League final' },
  { emoji: '🎮', text: 'playing eFootball and blaming the lag' },
  { emoji: '🪙', text: 'wondering if the Portugal Big Time pack is worth the coins' },
  { emoji: '🧑‍🤝‍🧑', text: 'building a dream team in eFootball, Ronaldo in the starting eleven' },
  { emoji: '😤', text: 'losing a penalty shootout in eFootball and blaming the controller' },
  { emoji: '🕹️', text: 'pausing eFootball to push one more commit' },
  { emoji: '🏆', text: 'convincing myself the next eFootball tournament is mine' },
  { emoji: '🛡️', text: 'defending the 94-rated 2002 Ronaldo from FIFA 18 as a legend' },
  { emoji: '🍿', text: 'picking a movie, then scrolling for an hour to find it' },
  { emoji: '🎬', text: 'rewatching a movie I already know the ending to' },
  { emoji: '🎞️', text: 'ranking my favourite movies again, and again' },
  { emoji: '🎥', text: 'waiting for the next big Nollywood release' },
  { emoji: '🦖', text: 'spotting the Pizza Planet truck in every Pixar film' },
  { emoji: '👽', text: 'spotting the Xenomorph skull in the Predator’s trophy room' },
  { emoji: '📡', text: 'flipping channels like Bruce Banner past The Courtship of Eddie’s Father' },
  { emoji: '📺', text: 'one more episode, I promise, and then it is 3am' },
  { emoji: '🛋️', text: 'binge-watching a series on a weeknight I should have slept' },
  { emoji: '🙈', text: 'trying not to spoil the ending for myself' },
  { emoji: '🤔', text: 'wondering why the last season always drops late' },
  { emoji: '🦇', text: 'defending DC in every group chat, and I don’t apologise' },
  { emoji: '🦸', text: 'explaining that Superman and Supergirl are cousins, not siblings' },
  { emoji: '🏔️', text: 'wondering why the Fortress of Solitude has a wildlife zoo' },
  { emoji: '🪶', text: 'correcting people that Hawkman comes from Thanagar' },
  { emoji: '🍪', text: 'sharing Martian Manhunter’s Chocos habit with anyone who listens' },
  { emoji: '🌃', text: 'watching Batman for the hundredth time on a rainy night' },
  { emoji: '💥', text: 'quoting DC lines at the worst possible moments' },
  { emoji: '🔦', text: 'waiting for the next DC release like a kid before Christmas' },
  { emoji: '🦇', text: 'Team Batman, and proud of it' },
  { emoji: '🌙', text: 'fixing bugs at 2am with a playlist on' },
  { emoji: '🎨', text: 'collecting cool logos, one tile at a time' },
  { emoji: '🔍', text: 'hunting for a bug that turns out to be a missing comma' },
  { emoji: '😴', text: 'telling myself I will sleep early tonight' },
  { emoji: '🎲', text: 'turning every side project into a small game' },
  { emoji: '🛠️', text: 'building things I would want to use myself' },
]

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
]
