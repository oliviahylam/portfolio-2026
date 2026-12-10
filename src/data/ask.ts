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
    'Olivia has a foundation in traditional design, brand and identity, and hands-on experience with emerging tech: designing AI products, using generative AI in her process, and designing for XR and other advanced technology.',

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

  // Questions answered with a written reply (no buttons). Placeholders are filled from site.ts.
  topics: [
    {
      id: 'personal',
      terms: ['like doing', 'likes doing', 'enjoy doing', 'hobbies', 'hobby', 'free time', 'spare time', 'outside of work', 'off the clock', 'for fun', 'weekend', 'interests', 'personality', 'fun fact', 'coffee', 'music', 'favourite', 'favorite'],
      answer: "Outside of design, Olivia is usually planning her next trip to try new cuisines and learn about different cultures. Brunch is her favourite meal, fall is her favourite season, and she loves all things fashion and makeup. A few more: she has KAYTRANADA on repeat, orders an almond matcha latte, and always has her earphones.",
    },
    {
      id: 'enjoy',
      terms: ['enjoy', 'passionate', 'passion', 'love about design', 'favourite kind', 'favorite kind', 'excited', 'motivat', 'inspire', 'drives her', 'what kind of work', 'kind of projects', 'dream'],
      answer: "Olivia is happiest on work that is new: projects that use emerging technology or AI to push past what's already possible, without losing visual craft. Her favourite projects mix the two, like Allyn, an AI health product she branded and designed solo, and the M&M'S campaign, where generative AI was the whole production pipeline.",
      projects: ['allyn', 'silverside-mms'],
    },
    {
      id: 'process',
      terms: ['process', 'approach', 'how does she work', 'how she works', 'workflow', 'method', 'philosophy', 'values', 'principles', 'how does she design', 'way of working'],
      answer: "Olivia's process starts wide and ends sharp: she explores lots of directions, then edits ruthlessly. She uses AI and technology to move fast, but never rushes the visual craft. On product work that means research and interviews first, then flows, mid-fidelity testing and iteration. Allyn shows the full process from survey to high-fidelity prototype.",
      projects: ['allyn'],
    },
    {
      id: 'who',
      terms: ['who is', 'who are you', 'background', 'where is she from', 'where are you from', 'hong kong', 'introduce', 'tell me about olivia', 'tell me about her', 'about olivia', 'about yourself', 'bio'],
      answer: "Olivia is a Hong Kong-born designer and AI creative technologist based in {location}, passionate about designing for emerging technology and the new experiences it makes possible. She has brought that passion to life through design internships at {previously} and {currently}, without losing sight of visual craft.",
    },
  ] as { id: string; terms: string[]; answer: string; projects?: string[] }[],

  // Plain facts the assistant can answer directly.
  facts: [
    { terms: ['contact', 'email', 'reach', 'hire', 'get in touch'], answer: 'You can email Olivia at {email}.' },
    { terms: ['resume', 'cv'], answer: 'Her resume is available on request: email her at {email}.' },
    { terms: ['where', 'located', 'location', 'based', 'live', 'city'], answer: 'Olivia is based in {location}.' },
    { terms: ['available', 'availability', 'open to', 'looking for', 'job', 'role', 'roles', 'full-time', 'full time'], answer: '{status}. The best way to reach her is {email}.' },
    { terms: ['currently', 'work at', 'working at', 'company', 'silverside', 'animoca', 'intern', 'experience at'], answer: 'Olivia is currently at {currently}, and was previously at {previously}.' },
    { terms: ['tools', 'software', 'programs', 'stack'], answer: 'Her tools include {tools}.' },
  ],
};
