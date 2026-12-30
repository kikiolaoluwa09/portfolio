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
    pdfUrl: publicAsset('Adeniran Kikiolaoluwa Resume.pdf'),
    pdfFileName: 'Adeniran_Kikiolaoluwa_Resume.pdf',
  },
}

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
]
