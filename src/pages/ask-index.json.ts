// Static knowledge base for "Ask AI Olivia", built from the case studies + site data.
import type { APIRoute } from 'astro';
import { getProjects } from '../lib';
import { site } from '../data/site';
import { ask } from '../data/ask';

const clean = (s?: string) => (s ?? '').replace(/\s+/g, ' ').trim();
const isPlaceholder = (s?: string) => !s || /\[[^\]]+\]/.test(s);
// plain text of a case study body for the AI (no HTML, markdown, links or media)
const bodyText = (md?: string) =>
  clean(
    (md ?? '')
      .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/[#*_>`|]+/g, ' ')
      .replace(/\[[^\]]*placeholder[^\]]*\]/gi, ' ')
      .replace(/&[a-z]+;/g, ' ')
  ).slice(0, 9000);
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const GET: APIRoute = async () => {
  const projects = (await getProjects())
    .filter((p) => !p.data.comingSoon && !isPlaceholder(p.data.summary))
    .map((p) => {
      const d = p.data as any;
      return {
        id: p.id,
        title: clean(d.title),
        category: clean(d.category),
        summary: clean(d.summary),
        role: clean(d.role),
        year: String(d.year ?? ''),
        skills: (d.skills ?? []).map(clean),
        tools: (d.tools ?? []).map(clean),
        url: `/work/${p.id}`,
        locked: Boolean(d.locked),
        timeline: clean(d.timeline),
        context: clean((d.extraFacts ?? []).find((f: any) => f.label === 'Context')?.value),
        deliverables: clean(d.deliverables),
        // password-protected case studies keep their text private
        text: d.locked ? '' : bodyText((p as any).body),
        thumb: d.thumb?.src ?? (typeof d.cover === 'object' ? d.cover?.src : null) ?? null,
      };
    });

  const playground = site.playground
    .filter((x) => !isPlaceholder(x.title) && !x.posters)
    .map((x) => ({
      id: `pg:${slugify(x.title)}`,
      title: x.title,
      category: `Playground · ${x.tool}`,
      summary: clean(x.note),
      role: '',
      year: '',
      skills: [x.tool],
      tools: x.tools ?? [],
      url: '/playground',
      locked: false,
      thumb: null,
    }));

  const fill = (s: string) =>
    s
      .replaceAll('{email}', site.email)
      .replaceAll('{location}', site.location)
      .replace('{status}', site.status)
      .replaceAll('{currently}', site.currently)
      .replaceAll('{previously}', site.previously)
      .replace('{tools}', site.about.tools.join(', '));

  const body = {
    name: site.name,
    email: site.email,
    about: site.about.paragraphs,
    services: site.about.services,
    greeting: ask.greeting,
    overview: ask.overview,
    followUp: ask.followUp,
    categories: ask.categories,
    facts: ask.facts.map((f) => ({ terms: f.terms, answer: fill(f.answer) })),
    topics: ask.topics.map((t) => ({ ...t, answer: fill(t.answer) })),
    projects: [...projects, ...playground],
  };
  return new Response(JSON.stringify(body), { headers: { 'content-type': 'application/json' } });
};
