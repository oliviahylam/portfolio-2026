// ─────────────────────────────────────────────────────────────
//  Everything you'll want to edit about the site lives here.
//  Text in [brackets] is a placeholder — replace it with yours.
//  Headlines accept a little HTML:
//    <span class="dim">grey words</span>   <em>italic serif words</em>
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Olivia Lam',
  role: 'Product designer · AI · Creative technology',
  description: 'Portfolio of Olivia Lam — AI-driven product design, creative technology, identity and editorial work.',
  email: 'oliviahylam@gmail.com', // ← your public contact email
  resume: '/resume.pdf', // ← put your resume at public/resume.pdf
  location: 'New York City',
  status: 'Available for 2026 roles',
  // Shown in the strip under the landing hero (both lenses)
  currently: 'Silverside AI',
  previously: 'Animoca Brands',
  version: 'v1.0 · last designed + vibe-coded by Olivia Lam · 11.2026',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
  ],

  // The 3D workspace scene on the landing page (one per lens).
  // Drop files in public/hero/ and set the paths, e.g. '/hero/workspace-day.webp'
  // or a looping video '/hero/workspace-day.mp4'. Leave null to show a placeholder.
  hero: {
    product: null as string | null,
    brand: null as string | null,
  },
  // Optional logos for tools shown on cards/case studies. Drop SVG/PNG files in
  // public/tools/ and map the tool name to the file, e.g. Figma: '/tools/figma.svg'.
  // Tools without a logo show as a text chip.
  toolIcons: {
    // Logos shown on project cards (from the open-source SVG Logos and Lobe Icons sets, in public/tools/)
    Figma: '/tools/figma.svg',
    'Adobe Illustrator': '/tools/adobe-illustrator.svg',
    'Adobe Photoshop': '/tools/adobe-photoshop.svg',
    'Adobe InDesign': '/tools/adobe-indesign.svg',
    'After Effects': '/tools/adobe-after-effects.svg',
    'Adobe After Effects': '/tools/adobe-after-effects.svg',
    'Premiere Pro': '/tools/adobe-premiere.svg',
    'Adobe Premiere Pro': '/tools/adobe-premiere.svg',
    ChatGPT: '/tools/openai.svg',
    OpenAI: '/tools/openai.svg',
    Claude: '/tools/claude.svg',
    Midjourney: '/tools/midjourney.svg',
    Cursor: '/tools/cursor.svg',
    'Kling AI': '/tools/kling.svg',
    Kling: '/tools/kling.svg',
    Suno: '/tools/suno.svg',
    'Nano Banana': '/tools/nano-banana.svg',
    Zoom: '/tools/zoom.svg',
    Seedance: '/tools/seedance.svg', // ByteDance logo (Seedance is ByteDance's video model)
    ElevenLabs: '/tools/elevenlabs.svg',
    'Meshy AI': '/tools/meshy.svg',
    Meshy: '/tools/meshy.svg',
    'VS Code': '/tools/vscode.svg',
    HTML: '/tools/html.svg',
    CSS: '/tools/css.svg',
    JavaScript: '/tools/javascript.svg',
  } as Record<string, string>,

  // The interactive desk on the landing page.
  // "Step into my desk" (or clicking the scene) plays the intro forward and stops on the
  // over-the-shoulder view; "Step back" plays the same move in reverse.
  // On the final view the monitor → Brand & Editorial, the laptop → Product & AI.
  // Screen hotspots are % of the square final frame. Nudge them if the screens move.
  desk: {
    intro: '/hero/intro.mp4' as string | null, // forward camera move (square)
    introReverse: '/hero/intro-reverse.mp4' as string | null, // same clip reversed, for "Step back"
    start: '/hero/intro-start.webp', // first frame (isometric desk)
    end: '/hero/intro-end.webp', // last frame (both screens)
    screens: {
      brand: { left: 19.5, top: 12.3, width: 61, height: 35, label: 'Brand & Editorial' }, // monitor
      product: { left: 32.7, top: 49.6, width: 34.8, height: 21.8, label: 'Product & AI' }, // laptop
    },
  },

  // Small round avatar for the AI chat (e.g. '/hero/avatar.webp').
  avatar: null as string | null,

  lenses: {
    product: {
      label: 'Product & AI',
      eyebrow: '/* product designer · ai · creative technology */',
      headline: 'Designer who loves pretty things, <span class="dim">but loves experimenting with what\'s possible even more.</span>',
      intro: 'Product designer who uses AI and technology to move fast, without ever compromising on visual craft.',
      bio: [] as string[], // optional sentences above the skills
      tags: ['Product design', 'AI-driven design', 'Web design', 'Prototyping', 'Motion graphics', 'TouchDesigner', 'XR / VR / AR'],
      workTitle: '/* selected work */',
      playgroundTitle: '/* playground */',
      askPlaceholder: 'Ask about my product work, skills or resume…',
      suggestions: ['What AI products have you designed?', 'How do you prototype?', 'What do you code with?'],
    },
    brand: {
      label: 'Brand & Editorial',
      eyebrow: '[ identity · editorial · motion · creative direction ]',
      headline: 'Designer who loves pretty things, <span class="dim">but loves experimenting with what\'s possible even more.</span>',
      intro: 'Brand and editorial designer who gives a voice to those looking for one, creating memorable ideas and things people want to keep.',
      bio: [] as string[],
      tags: ['Visual identity', 'Editorial design', 'Art direction', 'Typography', 'Motion graphics', 'AI-driven design'],
      workTitle: 'Selected <em>work</em>',
      playgroundTitle: '[ playground ]',
      askPlaceholder: 'Ask about my identities, editorial or motion work…',
      suggestions: ['Which identities have you built?', 'How do you art-direct a series?', 'Show me your motion work'],
    },
  },

  // About page — the ID card
  idCard: {
    nameEn: 'LAM, Olivia',
    number: 'DSGN-0001(✦)',
    validFor: 'Product · AI · Creative direction',
    facts: [
      { label: 'Based in', value: 'New York City' },
      { label: 'Currently on repeat', value: 'KAYTRANADA' },
      { label: 'Coffee order', value: 'Almond matcha latte' },
      { label: 'Favourite read', value: 'Educated' },
      { label: 'I always have', value: 'Earphones' },
      { label: 'Favourite accessory atm', value: 'I LOVE cadet caps' },
    ],
    photo: '/hero/me-id.webp' as string | null,
    backBio: "Off the clock, I'm planning my next trip to try new cuisines and learn about different cultures. Brunch is my favourite meal, fall is my favourite season (a recent discovery), and I love all things fashion and makeup.",
    signature: 'Olivia Lam',
  },

  about: {
    headline: "Hi, I'm Olivia.",
    paragraphs: [
      "Olivia is a Hong Kong-born designer and AI creative technologist. She has been working with emerging tech and AI since its early days, including at her design internships at Animoca Brands and Silverside AI.",
      "She emphasises the importance of visual craft in her work and is constantly exploring ways to push boundaries: enhancing what we're already capable of, finding ways to go beyond it, and always seeking out work that is innovative and new.",
    ],
    values: [
      { title: 'Craft first, always', text: 'AI and technology help me move fast. Visual craft is never the part I rush.' },
      { title: 'Experiment, then edit', text: 'I explore widely, then cut ruthlessly. The best idea is rarely the first one.' },
      { title: 'Make it worth keeping', text: 'Design people want to save, share and come back to, like a ticket you don’t throw away.' },
      { title: 'Give it a voice', text: 'Every brand, product and person has something to say. My job is to help them say it clearly.' },
    ],
    services: [
      { title: 'Product & AI design', text: 'Research, flows, interaction design, prototyping, designing for AI behavior.' },
      { title: 'Creative technology', text: 'TouchDesigner, extended reality, coded web experiences.' },
      { title: 'Brand, editorial & motion', text: 'Visual identities, books and editorial series, motion graphics.' },
    ],
    experience: [
      { what: '[Role] · [Company]', when: '[Years]' },
      { what: '[Role] · [Company]', when: '[Years]' },
      { what: '[Education]', when: '[Years]' },
    ],
    // The toolbox on the About page. Names matching toolIcons show their logo.
    tools: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop', 'Adobe InDesign', 'After Effects', 'Premiere Pro', 'Procreate', 'TouchDesigner', '8th Wall', 'HTML', 'CSS', 'JavaScript', 'VS Code', 'Claude', 'Cursor', 'Midjourney', 'Nano Banana', 'Seedance', 'Kling AI', 'ElevenLabs', 'Suno', 'Meshy AI'],
  },

  // Playground — small experiments. media: '/media/playground/clip.mp4' or an image path, or null.
  // sound: true adds a sound toggle (and click-to-fullscreen) on the Playground page.
  playground: [
    { title: 'Revitalize', tool: 'Extended reality', note: 'A meditative XR experience designed to slow the viewer down. A bubble expands and contracts to mimic breathing, guiding them through a calm, stylised forest.', media: '/media/playground/revitalize.mp4' as string | null, sound: true, tools: ['Meshy AI', 'Suno', 'Cursor'] },
    { title: 'Netflix recreation', tool: 'Motion graphics', note: 'A recreation of a Netflix motion graphic, animated in After Effects.', media: '/media/playground/netflix.mp4' as string | null, sound: true, tools: ['After Effects'] },
    { title: 'Dragon animation', tool: 'Character animation', note: 'A character animation exercise, practising rigging and movement with pins.', media: '/media/playground/dragon.mp4' as string | null, sound: true, tools: ['Adobe Illustrator', 'After Effects'] },
    { title: 'La Colombe', tool: 'Motion graphics', note: 'A motion piece using La Colombe draft latte to practise match cuts.', media: '/media/playground/la-colombe.mp4' as string | null, sound: true, tools: ['Adobe Photoshop', 'After Effects'] },
    {
      title: 'Vector posters', tool: 'Vector illustration', note: 'Three posters, each composed and illustrated entirely in vector in Adobe Illustrator.', media: null, tools: ['Adobe Illustrator'],
      posters: [
        { title: 'Chinese New Year', note: 'A lion dance celebrating the new year.', src: '/media/playground/cny-poster.webp', w: 1130, h: 1600 },
        { title: 'Joker', note: 'My own take on the film: a representation of the movie, composed and illustrated by me.', src: '/media/playground/joker-poster.webp', w: 1103, h: 1600 },
        { title: 'Steve Lacy', note: 'A poster inspired by 80s psychedelic art.', src: '/media/playground/psychedelic-poster.webp', w: 1113, h: 1600 },
      ],
    },
    { title: 'Hand tracking', tool: 'TouchDesigner', note: 'A real-time hand-tracking experiment. A wireframe shape follows one hand, and a frame stretched between both hands turns the camera feed into pixels, colour and particles.', media: '/media/playground/hand-tracking.mp4' as string | null, controls: true, tools: ['TouchDesigner'] },
    { title: '[Experiment title]', tool: 'Code', note: '[One line]', media: null as string | null },
    { title: '[Experiment title]', tool: 'AI tools', note: '[One line]', media: null as string | null },
  ] as { title: string; tool: string; note: string; media: string | null; sound?: boolean; controls?: boolean; tools?: string[]; fit?: 'contain'; posters?: { title: string; note: string; src: string; w: number; h: number }[] }[],

  // Offscreen — the second Playground tab: drawing, painting and ceramics. Images in public/media/offscreen/.
  offscreen: [
    { title: 'Inescapable', medium: 'Charcoal', src: '/media/offscreen/inescapable.webp', w: 1002, h: 1448 },
    { title: 'Tiger', medium: 'Charcoal', src: '/media/offscreen/tiger.webp', w: 1143, h: 1600 },
    { title: 'Unseen', medium: 'Charcoal', src: '/media/offscreen/unseen.webp', w: 716, h: 994 },
    { title: 'Unseen II', medium: 'Acrylic', src: '/media/offscreen/unseen-2.webp', w: 732, h: 998 },
    { title: 'Skull', medium: 'Charcoal', src: '/media/offscreen/skull.webp', w: 900, h: 1600 },
    { title: 'Still life', medium: 'Graphite', src: '/media/offscreen/still-life.webp', w: 1600, h: 1154 },
    { title: 'Turmoil', medium: 'Procreate', src: '/media/offscreen/turmoil.webp', w: 1179, h: 808 },
    { title: 'Vase', medium: 'Ceramic', src: '/media/offscreen/vase.webp', w: 1600, h: 1201 },
  ],
};

export type Lens = 'product' | 'brand';
