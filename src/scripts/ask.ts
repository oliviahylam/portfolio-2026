// "Ask AI Olivia": answers only from /ask-index.json (built from the case studies + site data).
// When ANTHROPIC_API_KEY is set in Vercel, every typed question goes to /api/ask first (Claude,
// grounded in the same index, with the conversation so far). If that isn't available, the
// built-in rule-based answers below take over:
// 1) general questions → overview + category buttons
// 2) category buttons → blurb + project cards that link to the case studies
// 3) skill / tool searches → the projects that best show it
// 4) simple facts (contact, location, availability…)
// 5) anything else → /api/ask (Claude, grounded in the same index) if configured, else a helpful fallback

type Project = { id: string; title: string; category: string; summary: string; role: string; skills: string[]; tools: string[]; url: string; locked: boolean };
type Category = { id: string; label: string; blurb: string; projects: string[]; terms: string[] };
type Topic = { id: string; terms: string[]; answer: string; projects?: string[] };
type Index = { email: string; overview: string; followUp: string; categories: Category[]; facts: { terms: string[]; answer: string }[]; topics: Topic[]; projects: Project[] };

let index: Index | null = null;
const load = async () => (index ??= await (await fetch('/ask-index.json')).json());

const norm = (s: string) => ` ${s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9+#]+/g, ' ').trim()} `;
const has = (q: string, term: string) => norm(q).includes(` ${norm(term).trim()}`);

// Only these broad 'what can she do' questions get the overview + category buttons.
const GENERAL = ['what can she do', 'what can olivia do', 'what can you do', 'what does she do', 'what does olivia do', 'what is she good at', 'what are her skills', 'what skills does she have', 'her strengths', 'what are her strengths', 'specialities', 'specialties', 'specialise', 'specialize', 'what kind of designer', 'what type of designer', 'what areas', 'overview of her work', 'summarise her', 'summarize her'];

export function initAsk() {
  const panel = document.querySelector<HTMLElement>('[data-ask-panel]');
  if (!panel) return;
  const log = panel.querySelector<HTMLElement>('[data-ask-log]')!;
  const input = panel.querySelector<HTMLInputElement>('[data-ask-input]')!;
  const starters = panel.querySelector<HTMLElement>('[data-ask-starters]');

  const history: { role: 'user' | 'assistant'; content: string }[] = [];
  let aiOff = false; // set once /api/ask says it isn't configured, so we stop trying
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
    history.push({ role: who === 'me' ? 'user' : 'assistant', content: text });
    return el;
  };
  const typing = () => {
    const el = bubble('bot');
    el.classList.add('msg--typing');
    el.innerHTML = '<span></span><span></span><span></span>';
    el.setAttribute('aria-label', 'Thinking');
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
    // the follow-up buttons only continue a conversation that started from the buttons
    if (echo) categoryButtons(ix, el, c.id);
  }
  function searchProjects(ix: Index, q0: string) {
    let q = q0;
    for (const [a, b] of ALIASES) if (has(q0, a)) q += ` ${b}`;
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

    // 0. real AI first (when configured): it reads the case studies and writes the answer
    if (!aiOff) {
      const wait = typing();
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 15000);
        const res = await fetch('/api/ask', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ q, history: history.slice(0, -1).slice(-8) }),
          signal: ctrl.signal,
        });
        clearTimeout(timer);
        wait.remove();
        if (res.status === 503 || res.status === 404 || res.status === 405) aiOff = true;
        if (res.ok) {
          const data = await res.json();
          const el = say(data.answer);
          const list = (data.projects ?? []).map((id: string) => byId(ix, id)).filter(Boolean) as Project[];
          if (list.length) cards(el, list);
          if (data.areas) categoryButtons(ix, el);
          return;
        }
      } catch {
        wait.remove();
      }
    }

    // 1. a specific project by name
    const named = ix.projects.filter((p) => p.title.length > 3 && has(q, p.title.split(/[:/(]/)[0].trim()));
    if (named.length === 1) {
      const p = named[0];
      const el = say(`${p.title}: ${p.summary}${p.role ? ` Olivia's role: ${p.role}.` : ''}`);
      cards(el, [p]);
      return;
    }

    // 2. broad "what can she do" → overview + buttons
    if (GENERAL.some((g) => nq.includes(` ${g}`))) {
      showOverview(ix);
      return;
    }

    // 2b. written answers (interests, what she enjoys, process, background)
    const topic = ix.topics.find((t) => t.terms.some((term) => has(q, term)));
    if (topic) {
      const el = say(topic.answer);
      const list = (topic.projects ?? []).map((id) => byId(ix, id)).filter(Boolean) as Project[];
      if (list.length) cards(el, list);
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
    const BROAD = ['ai', 'artificial intelligence', 'generative', 'genai', 'brand', 'branding', 'identity', 'identities', 'visual system', 'xr', 'vr', 'ar', 'extended reality', 'mixed reality', 'creative tech', 'emerging', 'experimental', 'product', 'product design', 'ux', 'ui', 'editorial', 'print'];
    const broad = catHit.length && BROAD.some((t) => has(q, t)) && !specific.some((h) => h.why.some((w) => !BROAD.includes(norm(w).trim()) && norm(w).trim().split(' ').length > 1 && has(q, w)));
    if (specific.length && !broad) {
      // a specific skill or tool: answer directly with the projects that show it
      const top = specific.slice(0, 4);
      const found = [...new Set(top.flatMap((h) => h.why))].slice(0, 2);
      const list = top.map((h) => h.p);
      const names = list.map((p) => p.title.split(/[:(]/)[0].trim());
      const tools = new Set(list.flatMap((p) => p.tools));
      const nice = found.map((w) => (tools.has(w) || /[A-Z].*[A-Z]/.test(w.slice(1)) || /^[A-Z]{2}/.test(w) ? w : w.toLowerCase()));
      const yes = /^\s*(does|has|have|is|can|did|do|any)\b/i.test(q) ? 'Yes. ' : '';
      const lead = `${yes}Olivia has used ${nice.join(' and ')} in ${list.length === 1 ? names[0] : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`}.`;
      const el = say(lead);
      cards(el, list, whyMap);
      return;
    }
    if (catHit.length) {
      // a broad area ("branding", "AI", "XR"): the written blurb + its projects (exact matches first), no buttons
      if (specific.length) {
        const c = catHit[0].c;
        const el = say(c.blurb);
        const ids = [...new Set([...specific.map((h) => h.p.id), ...c.projects])].slice(0, 5);
        cards(el, ids.map((id) => byId(ix, id)).filter(Boolean) as Project[], whyMap);
        return;
      }
      // a broad area ("branding", "AI", "XR"): the written blurb + its projects, no buttons
      showCategory(ix, catHit[0].c);
      return;
    }
    if (hits.length && hits[0].score >= 3) {
      const top = hits.slice(0, 3);
      const el = say(top.length === 1 ? 'This project is the best place to look:' : 'These projects are the best place to look:');
      cards(el, top.map((h) => h.p));
      return;
    }

    say(`I don't have that in my portfolio notes, so the real Olivia is the best person to ask: ${ix.email}. I can tell you about her projects, skills, process or experience.`);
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

const ALIASES: [string, string][] = [['ux research', 'user research'], ['user research', 'ux research'], ['ar', 'augmented reality'], ['vr', 'virtual reality'], ['xr', 'extended reality'], ['ux', 'ui/ux'], ['ui', 'ui/ux'], ['logo', 'logo design'], ['motion', 'motion graphics'], ['coding', 'creative coding'], ['web design', 'responsive web design']];
