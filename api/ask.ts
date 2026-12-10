// "Ask AI Olivia": answers visitors' questions with Claude, grounded ONLY in /ask-index.json
// (the case studies, About page, playground and site data).
// Needs ANTHROPIC_API_KEY in Vercel → Project → Settings → Environment Variables (then redeploy).
// Without the key this returns 503 and the chat falls back to its built-in, rule-based answers.
export const config = { runtime: 'edge' };

type Turn = { role: 'user' | 'assistant'; content: string };

let cached: { at: number; system: string; ids: Set<string>; cats: Set<string> } | null = null;

// RESUME_TEXT is set privately in Vercel (not in this public repo), so the resume itself stays off the site.
async function buildSystem(origin: string) {
  const resume = String(process.env.RESUME_TEXT ?? '').slice(0, 12000).trim();
  if (cached && Date.now() - cached.at < 10 * 60 * 1000) return cached;
  const index = await (await fetch(`${origin}/ask-index.json`)).json();
  const data = {
    about: index.about,
    services: index.services,
    overview: index.overview,
    facts: index.facts.map((f: any) => f.answer),
    background_and_interests: index.topics.map((t: any) => t.answer),
    areas: index.categories.map((c: any) => ({ id: c.id, label: c.label, blurb: c.blurb, projects: c.projects })),
    projects: index.projects.map((p: any) => ({
      id: p.id,
      title: p.title,
      category: p.category,
      summary: p.summary,
      role: p.role,
      year: p.year,
      timeline: p.timeline,
      context: p.context,
      deliverables: p.deliverables,
      skills: p.skills,
      tools: p.tools,
      password_protected: p.locked,
      case_study_text: p.text,
    })),
  };
  const system = `You are "AI Olivia", the assistant on ${index.name}'s design portfolio. Visitors are often recruiters and hiring managers.

RULES
- Answer ONLY from the PORTFOLIO DATA below. Never invent projects, employers, dates, numbers, clients, tools or skills.
- You may also use the RESUME section (if present) for experience, education, clients, skills and software. Never share a phone number, address or any password.
- If the answer isn't in the data, say so plainly and suggest emailing ${index.email}. Never tell visitors to download or open her resume.
- Speak about Olivia in the third person. Warm, confident but modest, specific. Never say "a lot of". UK spelling. No em dashes.
- Respect each project's context. Projects whose context is "Student project" (the Danish Museum of Science and Technology rebrand and the Copenhagen Jazz Festival identity) are coursework: never call them clients, client work or brands she worked with; call them student projects. Kaye Pluto is freelance work for an artist. Internship projects were done as an intern.
- Be concise: usually 2 to 4 sentences. Use concrete details from the case studies (what she did, how, the result) rather than generic praise.
- For password-protected projects, only use the summary and listed skills/tools; say the full case study is password protected.
- Recommend the projects that best show what was asked by listing their ids (most relevant first, max 4). Use [] if none fit.
- Set "areas": true ONLY when the visitor asks a broad, open question about everything Olivia can do (e.g. "what can she do?", "what are her skills?"), so the site can offer buttons to explore each area. Otherwise false.
- If the visitor asks something unrelated to Olivia or her work, politely steer back.

Always reply by calling the "reply" tool.

PORTFOLIO DATA
${JSON.stringify(data)}${resume ? `\n\nRESUME\n${resume}` : ''}`;
  cached = { at: Date.now(), system, ids: new Set(index.projects.map((p: any) => p.id)), cats: new Set() };
  return cached;
}

export default async function handler(request: Request) {
  // GET /api/ask → which settings are present (never their values)
  if (request.method === 'GET') {
    return new Response(JSON.stringify({ ai: Boolean(process.env.ANTHROPIC_API_KEY), resume: Boolean(String(process.env.RESUME_TEXT ?? '').trim()), resumeChars: String(process.env.RESUME_TEXT ?? '').trim().length }), { headers: { 'content-type': 'application/json' } });
  }
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return new Response('Not configured', { status: 503 });

  const body = (await request.json().catch(() => ({}))) as { q?: string; history?: Turn[] };
  const question = String(body.q ?? '').slice(0, 500).trim();
  if (!question) return new Response('Missing question', { status: 400 });

  // the last few turns, so follow-ups like "tell me more about that one" work
  const history = (Array.isArray(body.history) ? body.history : [])
    .filter((t) => (t.role === 'user' || t.role === 'assistant') && typeof t.content === 'string' && t.content.trim())
    .slice(-8)
    .map((t) => ({ role: t.role, content: t.content.slice(0, 1200) }));
  while (history.length && history[0].role !== 'user') history.shift();
  const messages: Turn[] = [...history, { role: 'user', content: question }];
  // the API needs alternating roles
  const merged: Turn[] = [];
  for (const m of messages) {
    if (merged.length && merged[merged.length - 1].role === m.role) merged[merged.length - 1].content += `\n${m.content}`;
    else merged.push({ ...m });
  }

  const { system, ids } = await buildSystem(new URL(request.url).origin);

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({
      model: 'claude-haiku-5-5',
      max_tokens: 900,
      system,
      messages: merged,
      // a tool call guarantees well-formed fields (quotes inside the answer can't break it)
      tools: [{
        name: 'reply',
        description: 'Send the answer to the visitor.',
        input_schema: {
          type: 'object',
          properties: {
            answer: { type: 'string', description: 'The answer, 2 to 4 sentences.' },
            projects: { type: 'array', items: { type: 'string' }, description: 'Up to 4 project ids, most relevant first.' },
            areas: { type: 'boolean', description: 'True only for broad "what can she do" questions.' },
          },
          required: ['answer', 'projects', 'areas'],
        },
      }],
      tool_choice: { type: 'tool', name: 'reply' },
    }),
  });
  if (!res.ok) return new Response('Upstream error', { status: 502 });
  const data = await res.json();
  // join every text block (the reply can contain more than one block)
  const call = (data?.content ?? []).find((b: any) => b?.type === 'tool_use' && b?.input);
  const text: string = call ? JSON.stringify(call.input) : (data?.content ?? []).filter((b: any) => b?.type === 'text').map((b: any) => b.text).join('\n').trim();
  let out: { answer: string; projects: string[]; areas: boolean } = { answer: '', projects: [], areas: false };
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  try {
    if (start >= 0 && end > start) out = { ...out, ...JSON.parse(text.slice(start, end + 1)) };
  } catch {}
  if (!out.answer) {
    // salvage the answer from JSON that was cut off or slightly malformed
    const m = text.match(/"answer"\s*:\s*"((?:[^"\\]|\\.)*)/);
    if (m) out.answer = m[1].replace(/\\n/g, ' ').replace(/\\"/g, '"').replace(/\\(.)/g, '$1');
    else if (start < 0) out.answer = text; // plain text reply
    const pm = text.match(/"projects"\s*:\s*\[([^\]]*)\]/);
    if (pm) out.projects = [...pm[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
  }
  out.answer = String(out.answer ?? '').replace(/\s*—\s*/g, ', ').trim();
  out.projects = (Array.isArray(out.projects) ? out.projects : []).filter((id) => ids.has(id)).slice(0, 4);
  out.areas = Boolean(out.areas);
  if (!out.answer) {
    return new Response(JSON.stringify({ error: 'empty', stop: data?.stop_reason, blocks: (data?.content ?? []).map((b: any) => b?.type), preview: text.slice(0, 300) }), { status: 502, headers: { 'content-type': 'application/json' } });
  }
  return new Response(JSON.stringify(out), { headers: { 'content-type': 'application/json' } });
}
