// "Ask AI Olivia": answers only from /ask-index.json (built from the case studies + site data).
// 1) general questions → overview + category buttons
// 2) category buttons → blurb + project cards that link to the case studies
// 3) skill / tool searches → the projects that best show it
// 4) simple facts (contact, location, availability…)
// 5) anything else → /api/ask (Claude, grounded in the same index) if configured, else a helpful fallback

type Project = { id: string; title: string; category: string; summary: string; role: string; skills: string[]; tools: string[]; url: string; locked: boolean };
type Category = { id: string; label: string; blurb: string; projects: string[]; terms: string[] };
type Index = { email: string; overview: string; followUp: string; categories: Category[]; facts: { terms: string[]; answer: string }[]; projects: Project[] };

let index: Index | null = null;
const load = async () => (index ??= await (await fetch('/ask-index.json')).json());

const norm = (s: string) => ` ${s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9+#]+/g, ' ').trim()} `;
const has = (q: string, term: string) => norm(q).includes(` ${norm(term).trim()}`);

const GENERAL = ['what can she do', 'what can olivia do', 'what can you do', 'what does she do', 'what does olivia do', 'who is', 'tell me about', 'about olivia', 'about her', 'overview', 'summary', 'introduce', 'background', 'strengths', 'speciali', 'what is she good at', 'what kind of designer', 'skills'];

export function initAsk() {
  const panel = document.querySelector<HTMLElement>('[data-ask-panel]');
  if (!panel) return;
  const log = panel.querySelector<HTMLElement>('[data-ask-log]')!;
  const input = panel.querySelector<HTMLInputElement>('[data-ask-input]')!;
  const starters = panel.querySelector<HTMLElement>('[data-ask-starters]');

  const scroll = () => (log.scrollTop = log.scrollHeight);
  const bubble = (who: 'me' | 'bot') => {
    const el = document.createElement('div');
    el.className = `msg msg--${who}`;
    log.appendChild(el);
    return el;
  };
  const say = (text: string, who: 'me' | 'bot' = 'bot') => {
    const el = bubble(who);
    const p = document.createElement('p');
    p.textContent = text;
    el.appendChild(p);
    scroll();
    return el;
  };
  const chips = (el: HTMLElement, items: { label: string; onClick: () => void }[], title?: string) => {
    if (title) {
      const t = document.createElement('p');
      t.className = 'msg__sub';
      t.textContent = title;
      el.appendChild(t);
    }
    const row = document.createElement('div');
    row.className = 'msg__chips';
    items.forEach((it) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = it.label;
      b.addEventListener('click', it.onClick);
      row.appendChild(b);
    });
    el.appendChild(row);
    scroll();
  };
  const cards = (el: HTMLElement, list: Project[], why?: Map<string, string[]>) => {
    const wrap = document.createElement('div');
    wrap.className = 'msg__cards';
    list.forEach((p) => {
      const a = document.createElement('a');
      a.className = 'ask-card';
      a.href = p.url;
      const reasons = why?.get(p.id)?.slice(0, 3).join(' · ');
      a.innerHTML = `<span class="ask-card__t"></span><span class="ask-card__c"></span>${reasons ? '<span class="ask-card__w"></span>' : ''}<span class="ask-card__go" aria-hidden="true">→</span>`;
      a.querySelector('.ask-card__t')!.textContent = p.title + (p.locked ? ' 🔒' : '');
      a.querySelector('.ask-card__c')!.textContent = p.category;
      if (reasons) a.querySelector('.ask-card__w')!.textContent = `Shows: ${reasons}`;
      wrap.appendChild(a);
    });
    el.appendChild(wrap);
    scroll();
  };
  const byId = (ix: Index, id: string) => ix.projects.find((p) => p.id === id);

  const categoryButtons = (ix: Index, el: HTMLElement, except?: string) =>
    chips(el, ix.categories.filter((c) => c.id !== except).map((c) => ({ label: c.label, onClick: () => showCategory(ix, c, true) })), except ? 'Explore something else:' : ix.followUp);

  function showOverview(ix: Index) {
    const el = say(ix.overview);
    categoryButtons(ix, el);
  }
  function showCategory(ix: Index, c: Category, echo = false) {
    if (echo) say(c.label, 'me');
    const el = say(c.blurb);
    const list = c.projects.map((id) => byId(ix, id)).filter(Boolean) as Project[];
    if (list.length) cards(el, list);
    categoryButtons(ix, el, c.id);
  }
  function searchProjects(ix: Index, q: string) {
    const scored = ix.projects.map((p) => {
      const why: string[] = [];
      let score = 0;
      for (const s of p.skills) if (!GENERIC.has(norm(s).trim()) && (has(q, s) || norm(s).includes(norm(q).trim()) && norm(q).trim().length > 2)) { score += 3; if (!why.includes(s)) why.push(s); }
      for (const t of p.tools) if (has(q, t)) { score += 2; if (!why.includes(t)) why.push(t); }
      if (has(q, p.title)) { score += 5; }
      const words = norm(q).trim().split(' ').filter((w) => w.length > 3 && !STOP.has(w));
      for (const w of words) {
        if (norm(p.category).includes(` ${w}`)) score += 1.5;
        if (norm(p.summary).includes(` ${w}`)) score += 1;
      }
      return { p, score, why };
    });
    return scored.filter((x) => x.score >= 2).sort((a, b) => b.score - a.score);
  }

  async function ask(q: string) {
    starters?.remove();
    say(q, 'me');
    let ix: Index;
    try { ix = await load(); } catch { say(`Sorry, I couldn't load my notes. Email the real Olivia at ${(window as any).__ASK_EMAIL__ ?? ''}.`); return; }
    const nq = norm(q);

    // 1. a specific project by name
    const named = ix.projects.filter((p) => p.title.length > 3 && has(q, p.title.split(/[:/(]/)[0].trim()));
    if (named.length === 1) {
      const p = named[0];
      const el = say(`${p.title}: ${p.summary}${p.role ? ` Olivia's role: ${p.role}.` : ''}`);
      cards(el, [p]);
      return;
    }

    // 2. general / overview
    if (GENERAL.some((g) => nq.includes(` ${g}`)) && !ix.categories.some((c) => c.terms.some((t) => has(q, t) && t.length > 2 && !['skills'].includes(t)))) {
      showOverview(ix);
      return;
    }

    // 3. facts
    const fact = ix.facts.find((f) => f.terms.some((t) => has(q, t)));
    const catHit = ix.categories.map((c) => ({ c, n: c.terms.filter((t) => has(q, t)).length })).filter((x) => x.n).sort((a, b) => b.n - a.n);
    if (fact && !catHit.length) { say(fact.answer); return; }

    // 4. skill / tool search → projects
    const hits = searchProjects(ix, q);
    const specific = hits.filter((h) => h.why.length);
    const whyMap = new Map(specific.map((h) => [h.p.id, h.why]));
    if (catHit.length) {
      // category answer, with the projects that match the exact skill first
      const c = catHit[0].c;
      const el = say(c.blurb);
      const ids = [...new Set([...specific.map((h) => h.p.id), ...c.projects])].slice(0, 5);
      cards(el, ids.map((id) => byId(ix, id)).filter(Boolean) as Project[], whyMap);
      categoryButtons(ix, el, c.id);
      return;
    }
    if (specific.length) {
      const top = specific.slice(0, 4);
      const found = [...new Set(top.flatMap((h) => h.why))].slice(0, 3).join(', ');
      const el = say(`Here's where Olivia has used ${found}:`);
      cards(el, top.map((h) => h.p), whyMap);
      return;
    }
    if (hits.length && hits[0].score >= 3) {
      const top = hits.slice(0, 3);
      const el = say(top.length === 1 ? 'This project is the best place to look:' : 'These projects are the best place to look:');
      cards(el, top.map((h) => h.p));
      return;
    }

    // 5. open question → grounded AI (if set up), otherwise a helpful fallback
    try {
      const res = await fetch('/api/ask', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ q }) });
      if (!res.ok) throw new Error();
      const data = await res.json();
      const el = say(data.answer);
      const list = (data.projects ?? []).map((id: string) => byId(ix, id)).filter(Boolean) as Project[];
      if (list.length) cards(el, list);
      return;
    } catch {}
    const el = say(`I don't have that in my portfolio notes. Try asking about a skill, like "UX research", "logo design" or "AR", or email the real Olivia at ${ix.email}.`);
    categoryButtons(ix, el);
  }

  panel.querySelector('[data-ask-form]')!.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    input.value = '';
    ask(q);
  });
  panel.querySelectorAll<HTMLButtonElement>('[data-ask-suggest]').forEach((b) => b.addEventListener('click', () => ask(b.textContent || '')));
}

const STOP = new Set(['what', 'which', 'does', 'have', 'show', 'with', 'about', 'olivia', 'olivias', 'experience', 'work', 'projects', 'project', 'that', 'this', 'there', 'they', 'from', 'your', 'some', 'want', 'looking', 'someone', 'skill', 'skills', 'good', 'know', 'done', 'design', 'designer', 'designs']);

const GENERIC = new Set(['design', 'advertising', 'storytelling', 'identity']);
