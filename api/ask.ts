// Optional: answers open questions for "Ask AI Olivia" with Claude, grounded ONLY in /ask-index.json.
// Inactive until you add ANTHROPIC_API_KEY in Vercel → Project → Settings → Environment Variables.
// Without the key, the chat still works: it answers from the portfolio index in the browser.
export const config = { runtime: 'edge' };

export default async function handler(request: Request) {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return new Response('Not configured', { status: 503 });

  const { q } = (await request.json().catch(() => ({}))) as { q?: string };
  const question = String(q ?? '').slice(0, 500).trim();
  if (!question) return new Response('Missing question', { status: 400 });

  const origin = new URL(request.url).origin;
  const index = await (await fetch(`${origin}/ask-index.json`)).json();

  const system = `You are the AI version of ${index.name}, answering visitors to her design portfolio (often recruiters).
Answer ONLY from the portfolio data below. If the answer is not in the data, say you don't have that information and suggest emailing ${index.email}.
Never invent projects, employers, dates, numbers or skills. Speak about Olivia in the third person, warmly and briefly (2 to 3 sentences, UK spelling).
Return JSON only: {"answer": string, "projects": string[]} where projects lists up to 3 project ids from the data that are most relevant (or []).

PORTFOLIO DATA:
${JSON.stringify({ about: index.about, services: index.services, overview: index.overview, categories: index.categories.map((c: any) => ({ label: c.label, blurb: c.blurb })), facts: index.facts.map((f: any) => f.answer), projects: index.projects.map((p: any) => ({ id: p.id, title: p.title, category: p.category, summary: p.summary, role: p.role, skills: p.skills, tools: p.tools })) })}`;

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: 'claude-haiku-5-5', max_tokens: 400, system, messages: [{ role: 'user', content: question }] }),
  });
  if (!res.ok) return new Response('Upstream error', { status: 502 });
  const data = await res.json();
  const text: string = data?.content?.[0]?.text ?? '';
  let out: { answer: string; projects: string[] };
  try {
    out = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
  } catch {
    out = { answer: text, projects: [] };
  }
  const ids = new Set(index.projects.map((p: any) => p.id));
  out.projects = (out.projects ?? []).filter((id) => ids.has(id)).slice(0, 3);
  return new Response(JSON.stringify(out), { headers: { 'content-type': 'application/json' } });
}
