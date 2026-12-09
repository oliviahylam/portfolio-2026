// ─────────────────────────────────────────────────────────────
//  "Ask AI Olivia": everything the assistant is allowed to say.
//  Answers come only from this file, the case studies and site.ts.
//  Edit the wording here; project details are pulled from each
//  case study automatically (title, category, skills, tools, summary).
// ─────────────────────────────────────────────────────────────

export type AskCategory = {
  id: string;
  label: string; // button text
  blurb: string; // the answer when the button is clicked
  projects: string[]; // case study slugs (or playground ids) to show as cards
  terms: string[]; // words that point a question at this category
};

export const ask = {
  greeting:
    "Hi! I'm the AI version of Olivia. Ask me what she can do, or search for a skill and I'll point you to the projects that show it.",

  overview:
    'Olivia has a foundation in traditional design, brand and identity, and a lot of experience with emerging tech: designing AI products, using generative AI in her process, and designing for XR and other advanced technology.',

  followUp: 'What would you like to know more about?',

  categories: [
    {
      id: 'ai',
      label: 'Experience with AI',
      blurb:
        "Olivia designs AI products and uses generative AI throughout her process. She designed Allyn, an AI health ally, solo from research to prototype; built and deployed Growtopia end to end with AI tools; and at Silverside AI she creative-directed a fully AI-generated social campaign for M&M'S.",
      projects: ['allyn', 'silverside-mms', 'growtopia'],
      terms: ['ai', 'artificial intelligence', 'generative', 'genai', 'llm', 'machine learning', 'chatgpt', 'claude', 'midjourney', 'nano banana', 'seedance', 'kling', 'elevenlabs', 'prompt', 'agent', 'cursor', 'vibe cod'],
    },
    {
      id: 'brand',
      label: 'Brand identity & visual systems',
      blurb:
        "Olivia builds identities that work as full systems: logo, typeface, colour, layout and motion carried across every touchpoint. She rebranded the Danish Museum of Science and Technology, created a festival identity for Copenhagen Jazz Festival, and art-directed the visual identity for artist Kaye Pluto.",
      projects: ['museum-of-science-and-technology', 'cph-jazz-festival', 'kaye-pluto', 'allyn'],
      terms: ['brand', 'branding', 'identity', 'identities', 'logo', 'visual system', 'design system', 'rebrand', 'typeface', 'type design', 'colour', 'color', 'poster', 'guidelines', 'art direction', 'creative direction'],
    },
    {
      id: 'tech',
      label: 'Experimental & creative tech',
      blurb:
        'Olivia experiments with emerging technology: augmented reality in Urban Tattoos, a coded, immersive screenplay for Inception, a meditative XR forest in Revitalize, and real-time hand tracking in TouchDesigner.',
      projects: ['urban-tattoos', 'inception', 'pg:revitalize', 'pg:hand-tracking', 'synesthesia'],
      terms: ['xr', 'vr', 'ar', 'augmented', 'virtual reality', 'mixed reality', 'extended reality', 'spatial', 'touchdesigner', 'creative tech', 'creative coding', 'interactive', 'installation', 'experimental', 'emerging', '8th wall', 'hand tracking', 'code', 'coding', 'front-end', 'frontend', 'html', 'css', 'javascript', 'developer'],
    },
    {
      id: 'product',
      label: 'Product & UX design',
      blurb:
        'Olivia takes products from research to high-fidelity prototype: user interviews, flows, wireframes, testing and iteration. She designed Gambit Mode for a Web3 chess game with 100,000+ monthly players, the Allyn health app, and the Growtopia productivity platform.',
      projects: ['anichess', 'allyn', 'growtopia', 'styled'],
      terms: ['product', 'ux', 'ui', 'user experience', 'user interface', 'research', 'user research', 'usability', 'testing', 'wireframe', 'prototype', 'prototyping', 'flow', 'app', 'mobile', 'figma', 'web3', 'game', 'interaction'],
    },
    {
      id: 'editorial',
      label: 'Editorial, print & motion',
      blurb:
        'Olivia designs books and editorial series, and brings brands to life with motion. Her editorial work includes the Synesthesia book and the Urban Tattoos coffee table book, and her identities for the museum and the jazz festival both include motion.',
      projects: ['synesthesia', 'urban-tattoos', 'styled', 'cph-jazz-festival'],
      terms: ['editorial', 'print', 'book', 'publication', 'magazine', 'layout', 'typography', 'bookbinding', 'motion', 'animation', 'after effects', 'video', 'illustration'],
    },
  ] as AskCategory[],

  // Plain facts the assistant can answer directly.
  facts: [
    { terms: ['contact', 'email', 'reach', 'hire', 'get in touch'], answer: 'You can email Olivia at {email}.' },
    { terms: ['resume', 'cv'], answer: 'You can download her resume from the Resume link in the header, or email her at {email}.' },
    { terms: ['where', 'located', 'location', 'based', 'live', 'city'], answer: 'Olivia is based in {location}.' },
    { terms: ['available', 'availability', 'open to', 'looking for', 'job', 'role', 'roles', 'full-time', 'full time'], answer: '{status}. The best way to reach her is {email}.' },
    { terms: ['currently', 'work at', 'working at', 'company', 'silverside', 'animoca', 'intern', 'experience at'], answer: 'Olivia is currently at {currently}, and was previously at {previously}.' },
    { terms: ['tools', 'software', 'programs', 'stack'], answer: 'Her tools include {tools}.' },
  ],
};
