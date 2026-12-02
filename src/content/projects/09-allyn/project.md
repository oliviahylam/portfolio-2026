---
title: Allyn
year: 2026
inProgress: true
lens: [product]
template: case-study
theme: allyn
opener: "Your ring sees you every night. Your doctor sees you once a year. <span class=\"dim\">They’ve never met.</span>"
order: 1
category: Case study · AI product design
summary: An AI health ally that turns wearable data into a personal plan, across Western, functional and Eastern care. Designed solo, from research to a 25-screen high-fidelity prototype.
hook: An AI health ally that turns wearable data into a personal plan, across Western, functional and Eastern care.
coverVideo: /media/allyn/thumbnail.mp4
coverRatio: 1.778
thumbVideo: /media/allyn/thumbnail.mp4
thumbRatio: 1.778
role: "AI Product Designer (solo): research, strategy, branding, UI, prototyping"
timeline: "3 months"
deliverables: "Brand identity, UI design system, 25-screen high-fidelity prototype, campaign video"
outcome: "Concept rated 4.9 / 5 by interviewees; 4 of 4 said they'd use it"
industry: Health · Wearables · AI
tools: [Figma, Claude, Zoom, Seedance, Nano Banana, Premiere Pro]
skills: [AI product design, UX research, Product strategy, Branding, UI design system, Prototyping]
ai:
  inProduct: "An AI agent builds a personal pathway from your care approach and goals, explains your data in plain words, and Ask Allyn answers questions using your connected wearable data."
  inProcess:
    - { tool: "Figma", role: "Design & prototyping", note: "Design, prototyping, variables and Figma Slides for the start-up deck." }
    - { tool: "Claude", role: "Research synthesis & prototyping", note: "AI-assisted research synthesis and prototyping." }
    - { tool: "Zoom", role: "Interviews", note: "Running the four in-depth interviews." }
    - { tool: "Nano Banana", role: "Image generation", note: "Staging the screens as floating devices for the hero visuals." }
    - { tool: "Seedance", role: "Video generation", note: "Animating the hero mockup into the cover film." }
parts:
  - { label: At a glance, anchor: glance }
  - { label: Problem, anchor: problem }
  - { label: Gaps, anchor: gaps }
  - { label: Solution, anchor: solution }
  - { label: Key features, anchor: features }
  - { label: Outcome, anchor: outcome }
  - { label: Research, anchor: problem-statement }
  - { label: User testing, anchor: research }
  - { label: Insights, anchor: insights }
  - { label: Personas, anchor: people }
  - { label: Design goals, anchor: design-goals }
  - { label: Priorities, anchor: priorities }
  - { label: Testing, anchor: testing }
  - { label: Brand, anchor: brand }
  - { label: Product, anchor: product }
  - { label: Beyond the phone, anchor: beyond-the-phone }
  - { label: Designing for AI, anchor: designing-for-ai }
  - { label: AI workflow, anchor: ai-workflow }
  - { label: Next, anchor: next }
---
<h2 id="glance">At a glance</h2>

<div class="carousel" data-carousel data-label="Allyn in 5 slides">
<div class="carousel__track">
<div class="carousel__slide"><div class="c-card">
  <span class="mono">01 · The problem</span>
  <p class="c-big">Wearables collect everything. <span class="dim">Nobody explains it.</span></p>
  <p class="c-text">Trackers show numbers without meaning, and ignore how people actually choose to heal.</p>
  <div class="c-ctas"><a class="c-cta" href="#problem">Read the problem ↓</a></div>
</div></div>
<div class="carousel__slide"><div class="c-card">
  <span class="mono">02 · My role</span>
  <p class="c-big">Solo, from research <span class="dim">to a 25-screen prototype.</span></p>
  <ul class="c-list"><li><b>Research</b>User research and testing</li><li><b>Strategy</b>Features and priorities</li><li><b>Brand</b>Name, logo, design system</li><li><b>Product</b>UI and prototype</li></ul>
  <div class="c-ctas"><a class="c-cta" href="#research">See the research ↓</a></div>
</div></div>
<div class="carousel__slide"><div class="c-card">
  <span class="mono">03 · Key insight</span>
  <p class="c-big">People don't need more data. <span class="dim">They need it explained, in a way that respects how they heal.</span></p>
  <div class="c-ctas"><a class="c-cta" href="#insights">See all insights ↓</a></div>
</div></div>
<div class="carousel__slide"><div class="c-card">
  <span class="mono">04 · The solution</span>
  <p class="c-big">An AI health ally <span class="dim">for any wearable.</span></p>
  <ul class="c-list"><li><span class="mono">01</span><b>Personal pathway</b>Built around your care approach</li><li><span class="mono">02</span><b>Plain-word insights</b>With a 14-day experiment</li><li><span class="mono">03</span><b>Checkup prep</b>A one-page visit brief</li><li><span class="mono">04</span><b>Provider finder</b>Care that matches you, nearby</li></ul>
  <div class="c-ctas"><a class="c-cta" href="#product">See the product ↓</a></div>
</div></div>
<div class="carousel__slide"><div class="c-card">
  <span class="mono">05 · The result</span>
  <div class="c-stats"><div class="c-stat"><b>4.9</b><span>out of 5, concept rating from user testing</span></div><div class="c-stat"><b>4/4</b><span>said they would use it</span></div><div class="c-stat"><b>11</b><span>parts of the product reshaped by testing</span></div></div>
  <div class="c-ctas"><a class="c-cta" href="#problem">Read the full story ↓</a><a class="c-cta c-cta--ghost" href="#prototype">Watch the prototype</a></div>
</div></div>
</div>
</div>

<section class="a-statement" id="problem">
  <span class="mono">The problem</span>
  <p class="a-statement__line">Wearables collect everything. <span class="dim">Nobody explains it.</span></p>
  <div class="asset-slot asset-slot--video">Placeholder · wearables visual: Oura, WHOOP, Apple Watch and Fitbit, with their scores floating around</div>
</section>

<div class="a-band" aria-label="The problem in numbers">
  <div class="a-band__item"><b>41%</b><span>of US adults now use a wearable to track their health</span><small>Yale School of Medicine · HINTS, 2024</small></div>
  <div class="a-band__item"><b>27%</b><span>have ever shared that data with a doctor, though 78% say they would</span><small>JMIR · HINTS 6, 2022</small></div>
  <div class="a-band__item"><b>37%</b><span>of US adults use complementary approaches like acupuncture, yoga or meditation</span><small>NIH · NCCIH, 2022</small></div>
</div>

<h2 id="gaps">The gaps</h2>

My research showed four places where wearable users are left on their own. No product I looked at closes all four.

<div class="a-gaps">
  <div class="a-gap"><span class="a-gap__n">01</span><h4>Data without meaning</h4><p>Trackers report scores but rarely explain them or say what to do next.</p><div class="a-gap__ev"><b>4 / 4</b><span>interviewees had moments where their tracker felt wrong</span></div></div>
  <div class="a-gap"><span class="a-gap__n">02</span><h4>One-size-fits-all care</h4><p>Apps assume one way of healing, but most people mix approaches.</p><div class="a-gap__ev"><b>3 / 4</b><span>interviewees already mix Western, functional and Chinese medicine</span></div></div>
  <div class="a-gap"><span class="a-gap__n">03</span><h4>No bridge to the doctor</h4><p>The data rarely makes it into the appointment, and checkups happen unprepared.</p><div class="a-gap__ev"><b>2 / 4</b><span>interviewees do no preparation before checkups</span></div></div>
  <div class="a-gap"><span class="a-gap__n">04</span><h4>Finding care runs on referrals</h4><p>No tool matches people with nearby providers who practise the care they want.</p><div class="a-gap__ev"><b>4 / 4</b><span>found their doctors through referrals, not search</span></div></div>
</div>

<span class="mono a-label">Where competitors stop</span>

<div class="a-table-wrap"><table class="c-mini-table">
  <thead><tr><th></th><th>January AI</th><th>Oura</th><th>Superpower</th><th>Parsley</th><th>ChatGPT</th><th class="is-us">Allyn</th></tr></thead>
  <tbody>
    <tr><td>01 · Explains your data</td><td>✓</td><td>✓</td><td>✓</td><td>—</td><td>✓</td><td class="is-us">✓</td></tr>
    <tr><td>02 · Choose your care approach</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td class="is-us">✓</td></tr>
    <tr><td>03 · Prepares you for the doctor</td><td>—</td><td>—</td><td>✓</td><td>✓</td><td>—</td><td class="is-us">✓</td></tr>
    <tr><td>04 · Finds providers nearby</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td class="is-us">✓</td></tr>
  </tbody>
</table></div>

<section class="a-statement a-statement--solution" id="solution">
  <span class="mono">The solution</span>
  <p class="a-statement__line">What if your wearable <span class="dim">came with an ally?</span></p>
  <p class="a-lead a-lead--wide">Allyn is an AI health ally for any wearable. It explains your data in plain words, builds a pathway around how you choose to heal, and walks you into your doctor's office prepared.</p>
</section>



<span class="mono a-label" id="campaign">Campaign video</span>

<div class="asset-slot asset-slot--video">Placeholder · Allyn campaign video</div>



<span class="mono a-label">How each feature closes a gap</span>

<div class="a-closes">
  <div class="a-close"><div class="a-close__head"><span class="a-close__gap">Closes gap 02</span><h4>Personal pathway</h4></div><ul><li>Choose Western, functional, Eastern or holistic care, or a mix, then set a goal and a deadline.</li><li>A health profile adds conditions, medication and supplements, so advice has context.</li><li>An AI agent builds a plan of small weekly steps. It still works without a tracker, through a daily check-in.</li></ul><p class="a-close__res"><span class="mono">From research</span>3 / 4 interviewees mix care, and their doctors don’t always agree.</p></div>
  <div class="a-close"><div class="a-close__head"><span class="a-close__gap">Closes gap 01</span><h4>Insights + experiments</h4></div><ul><li>A morning push and a 30-second check-in start each day.</li><li>Insights lead with why, show your own numbers and end with sources.</li><li>Each insight becomes one 14-day experiment, compared against your own baseline.</li></ul><p class="a-close__res"><span class="mono">From research</span>All 4 had moments where their tracker felt wrong. Rennie: “The most important thing I can add is the push.”</p></div>
  <div class="a-close"><div class="a-close__head"><span class="a-close__gap">Closes gap 03</span><h4>Checkup prep</h4></div><ul><li>Questions adapt to your doctor type: Western, functional or Chinese medicine.</li><li>Tests are framed as questions to ask, never diagnoses, with space for your own concerns.</li><li>A one-page visit brief shares your trends by PDF or link. The doctor decides.</li></ul><p class="a-close__res"><span class="mono">From research</span>Vera: “There are some markers here that the doctor will not request if you didn’t mention it.”</p></div>
  <div class="a-close"><div class="a-close__head"><span class="a-close__gap">Closes gap 04</span><h4>Provider finder</h4></div><ul><li>Filter by care approach, provider type, distance, price and insurance.</li><li>A map ranks matches for your goal, with ratings, reviews and nearby blood test labs.</li><li>Book, add it to your calendar and rate the visit after. Telehealth if nothing is nearby.</li></ul><p class="a-close__res"><span class="mono">From research</span>Vera: “How do I know that that doctor or that practitioner is actually good?”</p></div>
  <div class="a-close"><div class="a-close__head"><span class="a-close__gap">Works across all four</span><h4>Ask Allyn</h4></div><ul><li>Ask about your health in your own words, by typing or hold-to-speak.</li><li>Answers use your connected wearables and show what they are based on, for example “Oura Ring + Fitbit · last 14 days”.</li><li>Never gives dosing advice, and points back to your doctor when it matters.</li></ul><p class="a-close__res"><span class="mono">From research</span>Vera wanted to ask questions about her own data.</p></div>
</div>

<h2 id="features">Key features <span class="dim">&amp; screens.</span></h2>

<span class="mono a-label" id="prototype">From the prototype</span>

<div class="feature-vid feature-vid--phone">
  <figure><video src="/media/allyn/proto-onboarding.mp4" autoplay muted loop playsinline data-expand aria-label="Prototype: Personal pathway"></video></figure>
  <div class="feature-vid__text"><span class="mono">01 · Personal pathway</span><h3>Set up in a few taps</h3><p>Pick how you like to heal, your goals and a deadline, then connect any wearable. An AI agent builds your plan from there.</p></div>
</div>

<div class="feature-vid feature-vid--phone feature-vid--flip">
  <figure><video src="/media/allyn/proto-insights.mp4" autoplay muted loop playsinline data-expand aria-label="Prototype: Insights + experiments"></video></figure>
  <div class="feature-vid__text"><span class="mono">02 · Insights + experiments</span><h3>One clear next step</h3><p>A morning push and a quick check-in lead to Today: your data in plain words, with one small action to test for 14 days.</p></div>
</div>

<div class="feature-vid feature-vid--phone">
  <figure><video src="/media/allyn/proto-prep.mp4" autoplay muted loop playsinline data-expand aria-label="Prototype: Checkup prep"></video></figure>
  <div class="feature-vid__text"><span class="mono">03 · Checkup prep</span><h3>Walk in prepared</h3><p>Questions adapt to your doctor type. Pick the tests to ask about, add your own concerns, and share a one-page visit brief.</p></div>
</div>

<div class="feature-vid feature-vid--phone feature-vid--flip">
  <figure><video src="/media/allyn/proto-provider.mp4" autoplay muted loop playsinline data-expand aria-label="Prototype: Provider finder"></video></figure>
  <div class="feature-vid__text"><span class="mono">04 · Provider finder</span><h3>Care that matches you</h3><p>Filter by care approach, compare matches on the map with ratings, price and insurance, then book and add it to your calendar.</p></div>
</div>

<div class="feature-vid feature-vid--phone">
  <figure><video src="/media/allyn/proto-ask-allyn.mp4" autoplay muted loop playsinline data-expand aria-label="Prototype: Ask Allyn"></video></figure>
  <div class="feature-vid__text"><span class="mono">AI · Ask Allyn</span><h3>Answers from your own data</h3><p>Ask anything about your health and Allyn answers using your connected wearables, showing what each answer is based on, for example “Oura Ring + Fitbit · last 14 days”.</p></div>
</div>

<p class="a-proto-cta"><a class="c-cta" href="https://www.figma.com/proto/840PbjV95dEV8CyYgIV4ON/Allyn?page-id=183%3A1229&amp;node-id=267-360&amp;viewport=132%2C-2880%2C0.33&amp;t=NqJ1yP21BvQuCjeg-8&amp;scaling=scale-down&amp;content-scaling=fixed&amp;starting-point-node-id=267%3A360&amp;show-proto-sidebar=1&amp;hide-ui=1" target="_blank" rel="noopener">Try the live prototype ↗</a></p>
</div>

<h2 id="outcome">The outcome</h2>

<div class="a-stats">
  <div class="a-stat"><b>4.9/5</b><span>concept rating from interviewees</span></div>
  <div class="a-stat"><b>4 / 4</b><span>said they'd use it</span></div>
  <div class="a-stat"><b>11</b><span>changes from testing</span></div>
</div>

<section class="a-statement a-statement--solution" id="problem-statement">
  <span class="mono">Research</span>
  <p class="a-statement__line">Understanding <span class="dim">the problem space.</span></p>
</section>

<p class="a-lead">Wearables collect huge amounts of data, but most people don't know what it means, what to do about it, or how to bring it to their doctor. Existing apps report numbers but ignore <em>how</em> someone wants to heal, so health decisions end up scattered across devices, doctors and Google.</p>

<div class="a-hmw-big"><span class="mono">How might we</span><p>help wearable users understand and act on their health data, so they can reach their health goals with confidence?</p></div>

<h2 id="who-what-why">Who, what, <span class="dim">why.</span></h2>

<div class="a-www">
  <div><span class="mono">Who</span><p>Oura, WHOOP and Fitbit owners who want more from their data.</p></div>
  <div><span class="mono">What</span><p>Explanations and next steps, not just scores and charts.</p></div>
  <div><span class="mono">Why</span><p>Personal plans and nearby care that fit how they want to heal.</p></div>
</div>

<h2 id="five-whys">The 5 whys</h2>

<ol class="a-whys-big">
  <li><span>01</span><div><b>Why do tracker users struggle to improve their health?</b><p>Their apps show numbers like heart rate and HRV, but rarely explain them.</p></div></li>
  <li><span>02</span><div><b>Why don't they know what to do next?</b><p>Goals, blood work, diet and symptoms all live somewhere else.</p></div></li>
  <li><span>03</span><div><b>Why is scattered context a problem?</b><p>People piece together advice from social media, AI chats and forums that often conflicts.</p></div></li>
  <li><span>04</span><div><b>Why is this hard to fix?</b><p>No tool combines personal data, goals and different health approaches into one plan.</p></div></li>
  <li><span>05</span><div><b>Why does this matter?</b><p>People waste money on supplements and tests, drop routines, and miss the right questions at checkups.</p></div></li>
</ol>

<h2 id="market">Market opportunity</h2>

Wearables are growing fast, and AI is where the growth is heading. But the data still stops at the user: most people never bring it to their doctor.

<div class="a-gaps a-gaps--3">
  <div class="a-gap"><span class="a-gap__n">Market size</span><div class="a-gap__ev a-gap__ev--top"><b>$87B</b><span>global wearable technology market in 2025</span></div><p>Projected to reach $239B by 2032, growing about 15% a year.</p><small class="a-src">MarketsandMarkets, 2025</small></div>
  <div class="a-gap"><span class="a-gap__n">Direction</span><div class="a-gap__ev a-gap__ev--top"><b>AI</b><span>AI-based wearables are expected to lead the market</span></div><p>Growth is shifting from devices to AI-enabled, health-focused ecosystems.</p><small class="a-src">MarketsandMarkets, 2025</small></div>
  <div class="a-gap"><span class="a-gap__n">The gap</span><div class="a-gap__ev a-gap__ev--top"><b>78% → 27%</b><span>would share their data with a doctor, vs. have actually done it</span></div><p>People want their data to reach their care. Nothing gets it there.</p><small class="a-src">JMIR, 2025</small></div>
</div>

<div class="a-opps">
  <div><span class="mono">Opportunity 01</span><p>An AI layer that works across every wearable brand, not one device.</p></div>
  <div><span class="mono">Opportunity 02</span><p>Personal plans that respect Western, functional and Eastern care.</p></div>
  <div><span class="mono">Opportunity 03</span><p>A bridge from wearable data to the doctor's office and nearby providers.</p></div>
</div>

<h2 id="competition">Competitive analysis</h2>

None of them let you choose your care approach or find matching providers nearby.

<div class="a-table-wrap"><table class="c-mini-table">
    <thead><tr><th></th><th>January AI</th><th>Oura</th><th>Superpower</th><th>Parsley</th><th>ChatGPT</th><th class="is-us">Allyn</th></tr></thead>
    <tbody>
      <tr><td>AI insights</td><td>✓</td><td>✓</td><td>✓</td><td>—</td><td>✓</td><td class="is-us">✓</td></tr>
      <tr><td>Any wearable brand</td><td>✓</td><td>—</td><td>✓</td><td>—</td><td>✓</td><td class="is-us">✓</td></tr>
      <tr><td>Nothing to sell</td><td>✓</td><td>—</td><td>—</td><td>—</td><td>✓</td><td class="is-us">✓</td></tr>
      <tr><td>Choose care approach</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td class="is-us">✓</td></tr>
      <tr><td>Find providers nearby</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td class="is-us">✓</td></tr>
    </tbody>
  </table></div>

<section class="a-statement a-statement--solution" id="research">
  <span class="mono">User testing &amp; synthesis</span>
  <p class="a-statement__line">Before designing, <span class="dim">I listened.</span></p>
</section>

Through a survey and in-depth interviews, I learned what wearable users actually need. My most important goal was to understand where their data stops being useful, and what would make them trust a tool enough to act on it.

<div class="a-ur-people">
  <figure><img src="/media/allyn/person-rennie-face.webp" width="320" height="320" alt="Rennie" loading="lazy" /><figcaption>Rennie</figcaption></figure>
  <figure><img src="/media/allyn/person-vera-face.webp" width="320" height="320" alt="Vera" loading="lazy" /><figcaption>Vera</figcaption></figure>
  <figure><img src="/media/allyn/person-ian-face.webp" width="320" height="320" alt="Ian" loading="lazy" /><figcaption>Ian</figcaption></figure>
  <figure><img src="/media/allyn/person-jillian-face.webp" width="320" height="320" alt="Jillian" loading="lazy" /><figcaption>Jillian</figcaption></figure>
</div>

<div class="a-ur-cards">
  <div class="a-ur-card"><h4>Goal</h4><div><p class="a-ur-quote">“Help wearable users <em>understand</em> and <em>act</em> on their health data, in a way that respects <em>how they heal</em>.”</p><ol><li>Find where tracker data stops being useful.</li><li>Learn how people choose care and find providers.</li><li>Test whether the four core features feel worth using.</li></ol></div></div>
  <div class="a-ur-card"><h4>Tested with</h4><div><div class="a-ur-big"><b>10</b><span>wearable users surveyed</span></div><div class="a-ur-big"><b>4</b><span>in-depth interviews, 30 to 45 minutes each, ages 19 to 60</span></div></div></div>
  <div class="a-ur-card"><h4>How it's tested</h4><div><ul class="a-ur-list"><li>Online survey</li><li>1:1 interviews over Zoom</li><li>Concept testing</li><li>Feature ranking</li><li>Mid-fidelity walkthroughs</li><li>Synthesis with Claude</li><li>Iterating features and wireframes</li></ul></div></div>
</div>



<div class="carousel carousel--peek" data-carousel data-label="Interviews &amp; survey">
<div class="carousel__track">
<div class="carousel__slide"><div class="c-card">
  <span class="mono">Who I interviewed</span>
  <div class="c-people">
  <div class="c-person"><img class="c-person__img" src="/media/allyn/person-rennie.webp" width="900" height="900" alt="Rennie, interviewee" loading="lazy" /><b>Rennie, 60</b><span>Oral surgeon</span><span class="mono">Oura · Eight Sleep · Dexcom</span><span>Functional + Western</span></div>
  <div class="c-person"><img class="c-person__img" src="/media/allyn/person-vera.webp" width="900" height="900" alt="Vera, interviewee" loading="lazy" /><b>Vera, 54</b><span>Parent, trains 5× a week</span><span class="mono">Oura · Apple Watch</span><span>Functional + Western + acupuncture</span></div>
  <div class="c-person"><img class="c-person__img" src="/media/allyn/person-ian.webp" width="900" height="900" alt="Ian, interviewee" loading="lazy" /><b>Ian, 21</b><span>Biology and CS student</span><span class="mono">Apple Watch · Fitbit</span><span>Western</span></div>
  <div class="c-person"><img class="c-person__img" src="/media/allyn/person-jillian.webp" width="900" height="900" alt="Jillian, interviewee" loading="lazy" /><b>Jillian, 19</b><span>Medical student</span><span class="mono">Apple Watch</span><span>Western + functional + Chinese</span></div>
  </div>
</div></div>
<div class="carousel__slide"><div class="c-card">
  <span class="mono">By the numbers</span>
  <div class="c-stats">
    <div class="c-stat"><b>3/4</b><span>already mix care approaches</span></div>
    <div class="c-stat"><b>3/4</b><span>use two or more devices</span></div>
    <div class="c-stat"><b>4/4</b><span>found doctors through referrals</span></div>
    <div class="c-stat"><b>2/4</b><span>do no preparation before checkups</span></div>
  </div>
</div></div>
<div class="carousel__slide"><div class="c-card">
  <span class="mono">Survey results · n=10</span>
  <div class="asset-slot">Placeholder · survey charts (devices used, what people want from their data, willingness to pay)</div>
</div></div>
</div>
</div>


<h2 id="insights">What real users <span class="dim">taught me.</span></h2>

<div class="a-insights">
  <div class="a-insight"><img class="a-insight__img" src="/media/allyn/person-vera-face.webp" width="320" height="320" alt="Vera" loading="lazy" /><span class="mono">01</span><h4>People mix care, and their doctors don't always agree.</h4><blockquote>“I'm open to any kind of practitioner that will improve my health.”<cite>Vera</cite></blockquote></div>
  <div class="a-insight"><img class="a-insight__img" src="/media/allyn/person-vera-face.webp" width="320" height="320" alt="Vera" loading="lazy" /><span class="mono">02</span><h4>Data needs context before people trust it.</h4><blockquote>“There are some markers here that the doctor will not request if you didn't mention it.”<cite>Vera</cite></blockquote></div>
  <div class="a-insight"><img class="a-insight__img" src="/media/allyn/person-rennie-face.webp" width="320" height="320" alt="Rennie" loading="lazy" /><span class="mono">03</span><h4>Accountability keeps people coming back.</h4><blockquote>“The most important thing I can add is the push. A daily push.”<cite>Rennie</cite></blockquote></div>
  <div class="a-insight"><img class="a-insight__img" src="/media/allyn/person-vera-face.webp" width="320" height="320" alt="Vera" loading="lazy" /><span class="mono">04</span><h4>Finding a provider needs trust signals.</h4><blockquote>“How do I know that that doctor or that practitioner is actually good?”<cite>Vera</cite></blockquote></div>
</div>

<h2 id="people">Personas: two people, <span class="dim">two ways of healing.</span></h2>

<div class="card-grid card-grid--2">
  <div class="persona">
    <div class="persona__head"><img class="persona__img" src="/media/allyn/person-maya-face.webp" width="320" height="320" alt="Maya, persona" loading="lazy" /><div><h4>Maya, 31</h4><span>Marketing manager · Oura · functional</span></div></div>
    <blockquote>“I want to lower my numbers naturally, with a plan that fits 60-hour weeks.”</blockquote>
    <dl><dt>Goal</dt><dd>Lower blood pressure and cholesterol</dd><dt>Allyn helps</dt><dd>A functional heart pathway and clinics near work</dd></dl>
  </div>
  <div class="persona">
    <div class="persona__head"><img class="persona__img" src="/media/allyn/person-kevin-face.webp" width="320" height="320" alt="Kevin, persona" loading="lazy" /><div><h4>Kevin, 27</h4><span>Finance · WHOOP · Western + Chinese</span></div></div>
    <blockquote>“WHOOP says my recovery is in the red. I don't know where to start.”</blockquote>
    <dl><dt>Goal</dt><dd>Sleep better</dd><dt>Allyn helps</dt><dd>Beginner sleep lessons and acupuncturists nearby</dd></dl>
  </div>
</div>

<h2 id="journeys">Journeys <span class="dim">and empathy.</span></h2>

<div class="carousel" data-carousel data-label="Maps">
<div class="carousel__track">
<div class="carousel__slide"><div class="c-card">
  <span class="mono">Journey map · Maya and Kevin</span>
<div class="a-journey">
  <div class="a-journey__row a-journey__stages"><span class="mono">Stages</span><span>Discover</span><span>Onboard</span><span>Set pathway</span><span>Daily insights</span><span>Checkup prep</span><span>Find care</span></div>
  <div class="a-journey__row a-journey__feel"><span class="mono">Feelings<small><i class="l1"></i>Maya <i class="l2"></i>Kevin</small></span><div class="a-journey__chart"><svg viewBox="0 0 600 110" preserveAspectRatio="none" aria-hidden="true"><polyline points="50,68 150,50 250,32 350,46 450,24 550,14" fill="none" stroke="#9DB4F5" stroke-width="2.5"/><polyline points="50,82 150,64 250,50 350,32 450,28 550,21" fill="none" stroke="#B8A3F2" stroke-width="2.5" stroke-dasharray="6 5"/><circle cx="50" cy="68" r="4.5" fill="#9DB4F5"/><circle cx="150" cy="50" r="4.5" fill="#9DB4F5"/><circle cx="250" cy="32" r="4.5" fill="#9DB4F5"/><circle cx="350" cy="46" r="4.5" fill="#9DB4F5"/><circle cx="450" cy="24" r="4.5" fill="#9DB4F5"/><circle cx="550" cy="14" r="4.5" fill="#9DB4F5"/><circle cx="50" cy="82" r="4.5" fill="#121A3A" stroke="#B8A3F2" stroke-width="2"/><circle cx="150" cy="64" r="4.5" fill="#121A3A" stroke="#B8A3F2" stroke-width="2"/><circle cx="250" cy="50" r="4.5" fill="#121A3A" stroke="#B8A3F2" stroke-width="2"/><circle cx="350" cy="32" r="4.5" fill="#121A3A" stroke="#B8A3F2" stroke-width="2"/><circle cx="450" cy="28" r="4.5" fill="#121A3A" stroke="#B8A3F2" stroke-width="2"/><circle cx="550" cy="21" r="4.5" fill="#121A3A" stroke="#B8A3F2" stroke-width="2"/></svg></div></div>
  <div class="a-journey__row a-journey__maya"><span class="mono">Maya</span><span>Hears about Allyn from a friend</span><span>Connects Oura and uploads labs</span><span>Picks functional; goal: lower BP</span><span>Sees a BP spike after short sleep</span><span>Brings a one-page brief to her doctor</span><span>Books a functional clinic nearby</span></div>
  <div class="a-journey__row a-journey__kevin"><span class="mono">Kevin</span><span>Sees Allyn on a sleep thread</span><span>Connects WHOOP, skips labs</span><span>Picks Western + Chinese; goal: sleep</span><span>Learns late coffee hurts his sleep</span><span>Asks his doctor about acupuncture</span><span>Finds an acupuncturist near work</span></div>
  <div class="a-journey__row a-journey__for"><span class="mono">Design for</span><span>A sample insight before sign-up</span><span>Lab uploads that are optional</span><span>Mixing care approaches</span><span>Beginner lessons in plain language</span><span>A brief shared by PDF or link</span><span>Telehealth when none is nearby</span></div>
</div>
</div></div>
<div class="carousel__slide"><div class="c-card">
  <span class="mono">Empathy map · Maya</span>
<div class="a-empathy">
  <div class="a-empathy__q a-empathy__q--says"><span class="mono">Says</span><ul><li>Why is my BP still high?</li><li>What do these scores mean?</li><li>Is this supplement safe?</li><li>“Let's start a statin”</li><li>Can my doctors work together?</li><li>I need a plan that fits my week</li><li>Is it stress or my diet?</li><li>Who can I see near me?</li></ul></div>
  <div class="a-empathy__q a-empathy__q--thinks"><span class="mono">Thinks</span><ul><li>Am I doing this right?</li><li>Do I really need statins?</li><li>Who should I trust?</li><li>Is this worth the money?</li><li>Why is my BP up today?</li><li>There must be a root cause</li><li>What am I missing?</li><li>I don't want more pills</li></ul></div>
  <div class="a-empathy__q a-empathy__q--does"><span class="mono">Does</span><ul><li>Checks Oura every morning</li><li>Asks ChatGPT about symptoms</li><li>Meal-preps heart-healthy</li><li>Listens to health podcasts</li><li>Buys supplements online</li><li>Logs her BP readings</li><li>Googles doctors nearby</li><li>Works through lunch</li></ul></div>
  <div class="a-empathy__q a-empathy__q--feels"><span class="mono">Feels</span><ul><li>Overwhelmed</li><li>Dismissed</li><li>Anxious</li><li>Hopeful</li><li>Curious</li><li>Unsure who to trust</li><li>Frustrated</li><li>Motivated</li></ul></div>
  <div class="a-empathy__c"><b>Maya</b><span class="mono">Persona 01</span></div>
</div>
</div></div>
</div>
</div>

<h2 id="design-goals">User feedback &amp; <span class="dim">revised design goals.</span></h2>

Based on the feedback, I refined my design goals so every feature answers something users actually told me.

<div class="a-learns">
  <div class="a-learn"><h4>Key learning 1</h4><div><b>Respect every way of healing</b><p>People already mix Western, functional and Chinese medicine, and their doctors don’t always agree.</p></div></div>
  <div class="a-learn"><h4>Key learning 2</h4><div><b>Explain before advising</b><p>Data only becomes useful once it has context: why it changed, and what it means for you.</p></div></div>
  <div class="a-learn"><h4>Key learning 3</h4><div><b>Keep people accountable</b><p>A small daily push matters more than another dashboard.</p></div></div>
  <div class="a-learn"><h4>Key learning 4</h4><div><b>Make care feel trustworthy</b><p>Without a referral, people need proof a provider is good: ratings, price, insurance.</p></div></div>
</div>

<div class="a-goals">
  <div class="a-goal"><span class="a-goal__n">Goal 01</span><div><b>Personalise around care approach</b><p>Care approach comes first in onboarding, and every pathway, insight and question adapts to it.</p></div><span class="a-goal__f">→ Personal pathway</span></div>
  <div class="a-goal"><span class="a-goal__n">Goal 02</span><div><b>Show the why, with evidence</b><p>Insights compare your own numbers, explain why, and end with sources. A health profile adds context.</p></div><span class="a-goal__f">→ Insights + experiments</span></div>
  <div class="a-goal"><span class="a-goal__n">Goal 03</span><div><b>One small nudge a day</b><p>A morning push, a 30-second check-in and one 14-day experiment at a time.</p></div><span class="a-goal__f">→ Insights + Ask Allyn</span></div>
  <div class="a-goal"><span class="a-goal__n">Goal 04</span><div><b>Prepare, then hand off to the doctor</b><p>Questions adapt to doctor type, and a one-page brief brings the data into the visit.</p></div><span class="a-goal__f">→ Checkup prep</span></div>
  <div class="a-goal"><span class="a-goal__n">Goal 05</span><div><b>Build trust into finding care</b><p>Ratings, reviews, price, insurance and a match score on every provider.</p></div><span class="a-goal__f">→ Provider finder</span></div>
</div>

<div class="ai-note ai-note--process"><span class="ai-note__tag">AI in my process · Claude</span><p>I used Claude to synthesise the survey answers and four interviews into clear patterns.</p></div>

<h2 id="priorities">From insights <span class="dim">to priorities.</span></h2>

<span class="mono a-label">Impact vs effort · how I chose the four</span>

<div class="a-matrix" role="img" aria-label="Impact vs effort matrix: all candidate features sit in the high-value half">
  <span class="a-matrix__ax a-matrix__ax--t">High value</span><span class="a-matrix__ax a-matrix__ax--b">Low value</span><span class="a-matrix__ax a-matrix__ax--l">Low effort</span><span class="a-matrix__ax a-matrix__ax--r">High effort</span>
  <span class="a-matrix__chip" style="left:6%;top:16%">Detailed daily insights</span>
  <span class="a-matrix__chip" style="left:22%;top:6%">Care approach & goal setup</span>
  <span class="a-matrix__chip" style="left:6%;top:36%">Daily check-ins</span>
  <span class="a-matrix__chip" style="left:30%;top:28%">Checkup prep</span>
  <span class="a-matrix__chip" style="left:33%;top:40%">Reading tracker data</span>
  <span class="a-matrix__chip" style="left:48%;top:17%">Red flags</span>
  <span class="a-matrix__chip" style="left:68%;top:12%">Personal pathway</span>
  <span class="a-matrix__chip" style="left:68%;top:28%">Provider finder</span>
</div>

<figure class="a-flow-wrap">
<span class="mono">User flow · goal-first</span>
<svg class="a-flow" viewBox="0 0 1180 790" role="img" aria-label="User flow, goal-first: download, welcome, choose care approach, set a goal, connect a tracker or set up daily check-ins, AI builds a pathway, then Today leads to symptoms, insights, checkup prep and the care map, ending in booking a provider.">
<defs><marker id="fa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L8 4 L0 8 Z" class="f-arrow"/></marker></defs>
<rect x="30" y="34" width="120" height="52" rx="26" class="f-pill"/><text x="90" y="65" class="f-t f-t--inv">Download Allyn</text><rect x="180.0" y="32.0" width="140" height="56" rx="12" class="f-box"/><text x="250" y="57" class="f-t">Welcome</text><text x="250" y="74" class="f-s">sample insight</text><rect x="340.0" y="32.0" width="140" height="56" rx="12" class="f-box"/><text x="410" y="57" class="f-t">Care approach</text><text x="410" y="74" class="f-s">Western · functional</text><rect x="500.0" y="32.0" width="140" height="56" rx="12" class="f-box"/><text x="570" y="57" class="f-t">Set your goal</text><text x="570" y="74" class="f-s">sleep · heart · more</text><path d="M735 26 L801 60 L735 94 L669 60 Z" class="f-dia"/><text x="735" y="64" class="f-t">Have a tracker?</text><rect x="830.0" y="32.0" width="140" height="56" rx="12" class="f-box"/><text x="900" y="57" class="f-t">Connect tracker</text><text x="900" y="74" class="f-s">Oura · WHOOP · Fitbit</text><rect x="990.0" y="32.0" width="140" height="56" rx="12" class="f-box"/><text x="1060" y="57" class="f-t">Upload labs</text><text x="1060" y="74" class="f-s">optional · skip</text><rect x="665.0" y="162.0" width="140" height="56" rx="12" class="f-box"/><text x="735" y="187" class="f-t">Daily check-in</text><text x="735" y="204" class="f-s">energy · sleep</text><rect x="830.0" y="162.0" width="140" height="56" rx="12" class="f-box f-ai"/><text x="900" y="187" class="f-t">AI builds pathway</text><text x="900" y="204" class="f-s">approach + goal</text><rect x="990.0" y="162.0" width="140" height="56" rx="12" class="f-box f-ai"/><text x="1060" y="187" class="f-t">Today (home)</text><text x="1060" y="204" class="f-s">insight · one action</text><rect x="310.0" y="322.0" width="140" height="56" rx="12" class="f-box"/><text x="380" y="347" class="f-t">Log symptoms</text><text x="380" y="364" class="f-s">chips + severity</text><rect x="490.0" y="322.0" width="140" height="56" rx="12" class="f-box f-ai"/><text x="560" y="347" class="f-t">Insight detail</text><text x="560" y="364" class="f-s">why · evidence</text><rect x="670.0" y="322.0" width="140" height="56" rx="12" class="f-box f-ai"/><text x="740" y="347" class="f-t">Checkup prep</text><text x="740" y="364" class="f-s">what to ask</text><rect x="850.0" y="322.0" width="140" height="56" rx="12" class="f-box f-ai"/><text x="920" y="347" class="f-t">Care map</text><text x="920" y="364" class="f-s">by care approach</text><path d="M380 446 L446 480 L380 514 L314 480 Z" class="f-dia"/><text x="380" y="484" class="f-t">Red flag?</text><rect x="490.0" y="452.0" width="140" height="56" rx="12" class="f-box"/><text x="560" y="477" class="f-t">14-day experiment</text><text x="560" y="494" class="f-s">plan · daily tick</text><rect x="670.0" y="452.0" width="140" height="56" rx="12" class="f-box"/><text x="740" y="477" class="f-t">Visit brief</text><text x="740" y="494" class="f-s">PDF · share link</text><path d="M920 446 L986 480 L920 514 L854 480 Z" class="f-dia"/><text x="920" y="484" class="f-t">Match nearby?</text><rect x="140" y="454" width="120" height="52" rx="26" class="f-pill"/><text x="200" y="485" class="f-t f-t--inv">Back to Today</text><rect x="310.0" y="582.0" width="140" height="56" rx="12" class="f-box f-safe"/><text x="380" y="607" class="f-t">Seek care now</text><text x="380" y="624" class="f-s">call · directions</text><rect x="1020.0" y="452.0" width="140" height="56" rx="12" class="f-box"/><text x="1090" y="477" class="f-t">Telehealth</text><text x="1090" y="494" class="f-s">online by approach</text><rect x="850.0" y="582.0" width="140" height="56" rx="12" class="f-box"/><text x="920" y="607" class="f-t">Provider detail</text><text x="920" y="624" class="f-s">approach · distance</text><rect x="860" y="704" width="120" height="52" rx="26" class="f-pill"/><text x="920" y="735" class="f-t f-t--inv">Book or save</text><path d="M150 60 L180.0 60" class="f-l" marker-end="url(#fa)"/><path d="M320.0 60 L340.0 60" class="f-l" marker-end="url(#fa)"/><path d="M480.0 60 L500.0 60" class="f-l" marker-end="url(#fa)"/><path d="M640.0 60 L669 60" class="f-l" marker-end="url(#fa)"/><path d="M801 60 L830.0 60" class="f-l" marker-end="url(#fa)"/><text x="812" y="52" class="f-y">YES</text><path d="M970.0 60 L990.0 60" class="f-l" marker-end="url(#fa)"/><path d="M735 94 L735 162" class="f-l" marker-end="url(#fa)"/><text x="745" y="120" class="f-y">NO</text><path d="M805.0 190 L830.0 190" class="f-l" marker-end="url(#fa)"/><path d="M1060 88 L1060 124 L900 124 L900 162" class="f-l" marker-end="url(#fa)"/><path d="M970.0 190 L990.0 190" class="f-l" marker-end="url(#fa)"/><path d="M1060 218 L1060 270 L380 270" class="f-l"/><text x="1050" y="262" class="f-y" text-anchor="end">FROM TODAY</text><path d="M380 270 L380 322" class="f-l" marker-end="url(#fa)"/><path d="M560 270 L560 322" class="f-l" marker-end="url(#fa)"/><path d="M740 270 L740 322" class="f-l" marker-end="url(#fa)"/><path d="M920 270 L920 322" class="f-l" marker-end="url(#fa)"/><path d="M380 378 L380 446" class="f-l" marker-end="url(#fa)"/><path d="M560 378 L560 452" class="f-l" marker-end="url(#fa)"/><path d="M740 378 L740 452" class="f-l" marker-end="url(#fa)"/><path d="M920 378 L920 446" class="f-l" marker-end="url(#fa)"/><path d="M314 480 L260 480" class="f-l" marker-end="url(#fa)"/><text x="292" y="472" class="f-y">NO</text><path d="M380 514 L380 582" class="f-l" marker-end="url(#fa)"/><text x="390" y="538" class="f-y">YES</text><path d="M986 480 L1020.0 480" class="f-l" marker-end="url(#fa)"/><text x="1000" y="472" class="f-y">NO</text><path d="M920 514 L920 582" class="f-l" marker-end="url(#fa)"/><text x="930" y="538" class="f-y">YES</text><path d="M920 638 L920 704" class="f-l" marker-end="url(#fa)"/>
<text x="40" y="610" class="f-k">WHY GOAL-FIRST</text>
<text x="40" y="632" class="f-n">Personal from the first screen, and still</text>
<text x="40" y="652" class="f-n">works without a tracker. Fits Maya and Kevin.</text>
<rect x="40" y="692" width="18" height="18" rx="5" class="f-box"/><text x="66" y="705" class="f-lg">Screen</text><rect x="150" y="692" width="18" height="18" rx="5" class="f-box f-ai"/><text x="176" y="705" class="f-lg">AI agent</text><path d="M269 692 L278 701 L269 710 L260 701 Z" class="f-dia"/><text x="286" y="705" class="f-lg">Decision</text><rect x="370" y="692" width="18" height="18" rx="5" class="f-box f-safe"/><text x="396" y="705" class="f-lg">Safety</text>
</svg>
</figure>

<h2 id="testing">Testing reshaped <span class="dim">the product.</span></h2>

<div class="a-bignum"><b>11</b><span>changes from testing mid-fidelity wireframes with all four interviewees</span></div>

<div class="a-iter">
  <div class="a-iter__text"><span class="mono">01 · Personal pathway</span><h3>Make setup feel personal in under a minute, and respect every way of healing.</h3><span class="a-iter__k mono">How I redesigned it</span><ul><li>Tiles gained icons and one-line descriptions, and became multi-select with a free-text or voice option.</li><li>Added a health profile step for conditions and medication, after interviewees said trackers lack context.</li><li>The wearables wheel became multi-select, since 3 of 4 interviewees use two or more devices.</li></ul></div>
  <div class="a-iter__screens"><figure><img src="/media/allyn/mid-onboard-approach.webp" width="704" height="1530" alt="Care approach: mid-fidelity" loading="lazy" /><figcaption><b>Mid-fi</b>Care approach</figcaption></figure><figure><img src="/media/allyn/screen-care-approach.webp" width="393" height="852" alt="Care approach: final" loading="lazy" /><figcaption><b>Final</b>Care approach</figcaption></figure><figure><img src="/media/allyn/mid-onboard-wearables.webp" width="704" height="1530" alt="Wearables: mid-fidelity" loading="lazy" /><figcaption><b>Mid-fi</b>Wearables</figcaption></figure><figure><img src="/media/allyn/screen-wearables.webp" width="393" height="852" alt="Wearables: final" loading="lazy" /><figcaption><b>Final</b>Wearables</figcaption></figure></div>
</div>

<div class="a-iter">
  <div class="a-iter__text"><span class="mono">02 · Insights + experiments</span><h3>Replace the dashboard with one clear next step, and make the data feel trustworthy.</h3><span class="a-iter__k mono">How I redesigned it</span><ul><li>Added a morning push and a daily check-in, after Rennie called the daily push the most important feature.</li><li>Insights now compare your own numbers, lead with why, add a “your approach” note and end with sources.</li><li>The action became a clear 14-day experiment, with progress shown as a pixel ring.</li></ul></div>
  <div class="a-iter__screens"><figure><img src="/media/allyn/mid-today.webp" width="704" height="1530" alt="Today: mid-fidelity" loading="lazy" /><figcaption><b>Mid-fi</b>Today</figcaption></figure><figure><img src="/media/allyn/screen-today.webp" width="393" height="852" alt="Today: final" loading="lazy" /><figcaption><b>Final</b>Today</figcaption></figure><figure><img src="/media/allyn/mid-insight.webp" width="704" height="1530" alt="Insight: mid-fidelity" loading="lazy" /><figcaption><b>Mid-fi</b>Insight</figcaption></figure><figure><img src="/media/allyn/screen-insight.webp" width="393" height="852" alt="Insight: final" loading="lazy" /><figcaption><b>Final</b>Insight</figcaption></figure></div>
</div>

<div class="a-iter">
  <div class="a-iter__text"><span class="mono">03 · Checkup prep</span><h3>Help people walk in prepared, without feeling like they are diagnosing themselves.</h3><span class="a-iter__k mono">How I redesigned it</span><ul><li>Questions now adapt to doctor type, after Jillian pointed out a Western doctor would push back on functional advice.</li><li>Added an “other concerns” box for anything the data does not show.</li><li>The brief shows trends as small charts and shares by PDF or link, with “your doctor decides” on every page.</li></ul></div>
  <div class="a-iter__screens"><figure><img src="/media/allyn/mid-whattoask.webp" width="704" height="1530" alt="What to ask: mid-fidelity" loading="lazy" /><figcaption><b>Mid-fi</b>What to ask</figcaption></figure><figure><img src="/media/allyn/screen-what-to-ask.webp" width="393" height="852" alt="What to ask: final" loading="lazy" /><figcaption><b>Final</b>What to ask</figcaption></figure><figure><img src="/media/allyn/mid-brief.webp" width="704" height="1530" alt="Visit brief: mid-fidelity" loading="lazy" /><figcaption><b>Mid-fi</b>Visit brief</figcaption></figure><figure><img src="/media/allyn/screen-visit-brief.webp" width="393" height="852" alt="Visit brief: final" loading="lazy" /><figcaption><b>Final</b>Visit brief</figcaption></figure></div>
</div>

<div class="a-iter">
  <div class="a-iter__text"><span class="mono">04 · Provider finder</span><h3>Help people trust a provider they found without a referral.</h3><span class="a-iter__k mono">How I redesigned it</span><ul><li>Added ratings, reviews, price and insurance to every match, because people rely on referrals.</li><li>A “suggested for your goal” match score ranks results, with blood test labs and physio filters added.</li><li>Booking now adds the visit to your calendar and asks you to rate it afterwards.</li></ul></div>
  <div class="a-iter__screens"><figure><img src="/media/allyn/mid-map.webp" width="704" height="1530" alt="Care map: mid-fidelity" loading="lazy" /><figcaption><b>Mid-fi</b>Care map</figcaption></figure><figure><img src="/media/allyn/screen-care-map.webp" width="393" height="852" alt="Care map: final" loading="lazy" /><figcaption><b>Final</b>Care map</figcaption></figure><figure><img src="/media/allyn/mid-provider.webp" width="704" height="1530" alt="Provider profile: mid-fidelity" loading="lazy" /><figcaption><b>Mid-fi</b>Provider profile</figcaption></figure><figure><img src="/media/allyn/screen-provider.webp" width="393" height="852" alt="Provider profile: final" loading="lazy" /><figcaption><b>Final</b>Provider profile</figcaption></figure></div>
</div>

<h2 id="brand">Align → Attune → <span class="dim">Allyn.</span></h2>

<div class="carousel" data-carousel data-label="Brand identity">
<div class="carousel__track">
<div class="carousel__slide"><div class="c-card"><span class="mono">Brand identity</span><div class="asset-slot">Placeholder · brand identity overview (logo, colours and type on one board)</div></div></div>
<div class="carousel__slide"><figure class="c-card" style="margin:0;min-height:0"><img src="/media/allyn/logo-v2.webp" width="1600" height="568" alt="Symbol directions v2" loading="lazy" /><figcaption class="mono">Symbols from the meaning of the word</figcaption></figure></div>
<div class="carousel__slide"><figure class="c-card" style="margin:0;min-height:0"><img src="/media/allyn/logo-v4.webp" width="1600" height="568" alt="Symbol directions v4" loading="lazy" /><figcaption class="mono">Unity, support and alignment</figcaption></figure></div>
<div class="carousel__slide"><figure class="c-card" style="margin:0;min-height:0"><img src="/media/allyn/logo-clasp.webp" width="1600" height="659" alt="Clasp refinement" loading="lazy" /><figcaption class="mono">Refining the clasp</figcaption></figure></div>
<div class="carousel__slide"><figure class="c-card" style="margin:0;min-height:0"><img src="/media/allyn/logo-final.webp" width="1600" height="765" alt="Final Allyn logo" loading="lazy" /><figcaption class="mono">The clasp: two hooks, one hold, for you and your ally</figcaption></figure></div>
<div class="carousel__slide"><figure class="c-card" style="margin:0;min-height:0"><img src="/media/allyn/stylescape.webp" width="1600" height="1138" alt="Allyn stylescape" loading="lazy" /><figcaption class="mono">Stylescape · night sky, one confident blue, soft auras per health area</figcaption></figure></div>
<div class="carousel__slide"><div class="c-card"><span class="mono">Colour · a night sky and one confident blue</span>
<div class="swatches">
  <div class="swatch" style="--c:#121A3A"><span>Night sky</span><code>#121A3A</code></div>
  <div class="swatch" style="--c:#4F74E0"><span>Allyn blue</span><code>#4F74E0</code></div>
  <div class="swatch swatch--light" style="--c:#9DB4F5"><span>Sky</span><code>#9DB4F5</code></div>
  <div class="swatch swatch--light" style="--c:#C9D6FA"><span>Mist</span><code>#C9D6FA</code></div>
  <div class="swatch swatch--light" style="--c:#C1D1FF"><span>Nav idle</span><code>#C1D1FF</code></div>
  <div class="swatch swatch--light" style="--c:#FFFFFF"><span>White</span><code>#FFFFFF</code></div>
</div>

<div class="swatches">
  <div class="swatch" style="--c:linear-gradient(135deg,#9AAFED,#597CE2);background:linear-gradient(135deg,#9AAFED,#597CE2)"><span>Selected gradient</span><code>#9AAFED → #597CE2</code></div>
  <div class="swatch swatch--light" style="--c:#F29AB4"><span>Rose</span><code>#F29AB4</code></div>
  <div class="swatch swatch--light" style="--c:#B8A3F2"><span>Lilac</span><code>#B8A3F2</code></div>
  <div class="swatch swatch--light" style="--c:#93D9BC"><span>Mint</span><code>#93D9BC</code></div>
  <div class="swatch swatch--light" style="--c:#FFF1C2"><span>Cream</span><code>#FFF1C2</code></div>
</div>
<div class="a-auras">
  <div class="a-aura" style="background:radial-gradient(circle at 30% 30%,#9DB4F5,#4F74E0 55%,#121A3A)">Sleep</div>
  <div class="a-aura" style="background:radial-gradient(circle at 30% 30%,#F29AB4,#B05278 55%,#121A3A)">Heart</div>
  <div class="a-aura" style="background:radial-gradient(circle at 30% 30%,#B8A3F2,#6E57C9 55%,#121A3A)">Stress</div>
  <div class="a-aura" style="background:radial-gradient(circle at 30% 30%,#93D9BC,#3E9A7A 55%,#121A3A)">Recovery</div>
  <div class="a-aura" style="background:radial-gradient(circle at 30% 30%,#FFF1C2,#D9A94E 55%,#121A3A)">Energy</div>
  <div class="a-aura" style="background:radial-gradient(circle at 30% 30%,#C9D6FA,#597CE2 55%,#121A3A)">Care</div>
</div>
</div></div>
<div class="carousel__slide"><div class="c-card"><span class="mono">Type</span>
<div class="a-type">
  <div><span class="mono">Urbanist · text</span><span class="a-type__sample">Morning, Kevin. <span class="dim">Sleep was short.</span></span><p>Display 40 · H1 34 two-tone · H2 24 · H3 18 · Body 15 · Caption 12</p></div>
  <div><span class="mono">JetBrains Mono · labels</span><span class="a-type__sample" style="font-family:'JetBrains Mono';font-size:18px;letter-spacing:.08em;text-transform:uppercase">Today's insight · Day 9 of 14</span><p>11 pt, uppercase, for small labels</p></div>
  <div><span class="mono">Doto · metrics</span><span class="a-type__sample" style="font-family:'Doto';font-weight:900;font-size:64px">62</span><p>84 / 56 / 28 for scores and numbers</p></div>
</div>
</div></div>
<div class="carousel__slide"><figure class="c-card" style="margin:0;min-height:0"><img src="/media/allyn/design-system.webp" width="1600" height="1008" alt="Allyn UI design system" loading="lazy" /><figcaption class="mono">UI design system</figcaption></figure></div>
</div>
</div>

<h2 id="product">One clear next step, <span class="dim">on every screen.</span></h2>

![Allyn high-fidelity screens](/media/allyn/hero.webp)



<div class="carousel" data-carousel data-label="Key flows">
<div class="carousel__track">
<div class="carousel__slide"><div class="c-card"><span class="mono">Onboarding · Maya</span><p class="c-text">Care approach comes first, because everything else adapts to it.</p>
<div class="even-row">
  <figure style="--ar:.461"><img src="/media/allyn/screen-care-approach.webp" width="393" height="852" alt="Onboarding: choose your care approach" loading="lazy" /><figcaption><b>1.1 · Care approach</b></figcaption></figure>
  <figure style="--ar:.461"><img src="/media/allyn/screen-health-profile.webp" width="393" height="852" alt="Health profile: conditions and medications" loading="lazy" /><figcaption><b>1.3 · Health profile</b></figcaption></figure>
  <figure style="--ar:.461"><img src="/media/allyn/screen-wearables.webp" width="393" height="852" alt="Onboarding: connect your wearables" loading="lazy" /><figcaption><b>1.4 · Wearables</b>Multi-device ring</figcaption></figure>
</div>
</div></div>
<div class="carousel__slide"><div class="c-card"><span class="mono">Insights & action · Kevin</span><p class="c-text">One clear next step instead of a dashboard.</p>
<div class="even-row">
  <figure style="--ar:.461"><img src="/media/allyn/screen-morning-push.webp" width="393" height="852" alt="Morning push notification" loading="lazy" /><figcaption><b>2.0 · Morning push</b></figcaption></figure>
  <figure style="--ar:.461"><img src="/media/allyn/screen-today.webp" width="393" height="852" alt="Today: sleep score and today's insight" loading="lazy" /><figcaption><b>2.1 · Today</b>Pixel sleep-score ring</figcaption></figure>
  <figure style="--ar:.461"><img src="/media/allyn/screen-ask-allyn.webp" width="393" height="852" alt="Ask Allyn AI chat" loading="lazy" /><figcaption><b>2.5 · Ask Allyn</b></figcaption></figure>
</div>
</div></div>
<div class="carousel__slide"><div class="c-card"><span class="mono">Checkup prep · Maya</span><p class="c-text">A one-page brief that hands off to the doctor, who decides.</p>
<div class="even-row">
  <figure style="--ar:.461"><img src="/media/allyn/screen-what-to-ask.webp" width="393" height="852" alt="What to ask your doctor" loading="lazy" /><figcaption><b>3.2 · What to ask</b></figcaption></figure>
  <figure style="--ar:.461"><img src="/media/allyn/screen-visit-brief.webp" width="393" height="852" alt="Visit brief for a doctor's appointment" loading="lazy" /><figcaption><b>3.3 · Visit brief</b>One page for the doctor</figcaption></figure>
  <figure style="--ar:.461"><img src="/media/allyn/screen-brief-share.webp" width="393" height="852" alt="Visit brief preview and share" loading="lazy" /><figcaption><b>3.4 · Preview & share</b></figcaption></figure>
</div>
</div></div>
<div class="carousel__slide"><div class="c-card"><span class="mono">Provider finder · Kevin</span><p class="c-text">Trust signals like ratings, price and insurance, because people rely on referrals.</p>
<div class="even-row">
  <figure style="--ar:.461"><img src="/media/allyn/screen-care-map.webp" width="393" height="852" alt="Care map with matches" loading="lazy" /><figcaption><b>4.1 · Care map</b></figcaption></figure>
  <figure style="--ar:.461"><img src="/media/allyn/screen-provider.webp" width="393" height="852" alt="Provider profile" loading="lazy" /><figcaption><b>4.2 · Provider profile</b></figcaption></figure>
  <figure style="--ar:.461"><img src="/media/allyn/screen-book.webp" width="393" height="852" alt="Book a visit" loading="lazy" /><figcaption><b>4.3 · Book a visit</b></figcaption></figure>
</div>
</div></div>
</div>
</div>

<span class="mono a-label">Micro-interactions</span>

<div class="card-grid card-grid--4">
  <div class="asset-slot">Placeholder · sliding nav bubble</div>
  <div class="asset-slot">Placeholder · wearable ring glowing on</div>
  <div class="asset-slot">Placeholder · hold-to-speak, “Listening…”</div>
  <div class="asset-slot">Placeholder · pulsing top-match pin</div>
</div>

<h2 id="beyond-the-phone">Allyn <span class="dim">beyond the phone.</span></h2>

Speculative concepts for smart glasses and mixed reality, following Kevin and Maya.

<div class="a-xr">
  <figure><img src="/media/allyn/xr-cafe.webp" width="1280" height="800" alt="Café nudge" loading="lazy" data-zoom /><figcaption><span class="mono">A · Smart glasses</span><b>Café nudge</b><span>One gentle reason at the right moment, at most one nudge a day.</span></figcaption></figure>
  <figure><img src="/media/allyn/xr-visit.webp" width="1280" height="800" alt="Visit mode at the doctor" loading="lazy" data-zoom /><figcaption><span class="mono">A · Smart glasses</span><b>Visit mode at the doctor</b><span>Maya’s brief stays small and private in her eyeline.</span></figcaption></figure>
  <figure><img src="/media/allyn/xr-walk.webp" width="1280" height="800" alt="Walking to your appointment" loading="lazy" data-zoom /><figcaption><span class="mono">A · Smart glasses</span><b>Walking to your appointment</b><span>A ground arrow and one small card guide Kevin to the clinic.</span></figcaption></figure>
  <figure><img src="/media/allyn/xr-spatial.webp" width="1280" height="800" alt="Spatial home" loading="lazy" data-zoom /><figcaption><span class="mono">B · Mixed reality</span><b>Spatial home</b><span>Phone tabs become floating panels you place around the room.</span></figcaption></figure>
  <figure><img src="/media/allyn/xr-telehealth.webp" width="1280" height="800" alt="Telehealth with your brief" loading="lazy" data-zoom /><figcaption><span class="mono">B · Mixed reality</span><b>Telehealth with your brief</b><span>The brief sits beside the doctor’s video in one shared view.</span></figcaption></figure>
  <figure><img src="/media/allyn/xr-winddown.webp" width="1280" height="800" alt="Immersive wind-down" loading="lazy" data-zoom /><figcaption><span class="mono">B · VR</span><b>Immersive wind-down</b><span>A guided breath before bed, compared against nights without it.</span></figcaption></figure>
</div>

</div>

</div>

<div class="carousel" data-carousel data-label="Design elements for glasses">
<div class="carousel__track">
<div class="carousel__slide"><figure class="c-card" style="margin:0;min-height:0"><span class="mono">01 · Where things go</span><img src="/media/allyn/glasses-el-1.webp" width="1040" height="800" alt="Glasses design elements: Where things go" loading="lazy" /></figure></div>
<div class="carousel__slide"><figure class="c-card" style="margin:0;min-height:0"><span class="mono">02 · Glance cards & priority</span><img src="/media/allyn/glasses-el-2.webp" width="1040" height="800" alt="Glasses design elements: Glance cards & priority" loading="lazy" /></figure></div>
<div class="carousel__slide"><figure class="c-card" style="margin:0;min-height:0"><span class="mono">03 · Input & voice</span><img src="/media/allyn/glasses-el-3.webp" width="1040" height="800" alt="Glasses design elements: Input & voice" loading="lazy" /></figure></div>
<div class="carousel__slide"><figure class="c-card" style="margin:0;min-height:0"><span class="mono">04 · Colour & legibility</span><img src="/media/allyn/glasses-el-4.webp" width="1040" height="800" alt="Glasses design elements: Colour & legibility" loading="lazy" /></figure></div>
</div>
</div>

<h2 id="designing-for-ai">Show the evidence. <span class="dim">The doctor decides.</span></h2>



How one reading becomes something you can act on:

<div class="card-grid card-grid--4">
  <div class="info-card"><h4>Your tracker says</h4><p><b class="a-inline-num">71 bpm</b><br>Resting heart rate, up from 64 last week.</p></div>
  <div class="info-card"><h4>Why</h4><p>It rose after three late nights and two evenings with alcohol, which both tend to raise resting heart rate.</p></div>
  <div class="info-card"><h4>Try</h4><p>A 14-day experiment: alcohol-free weeknights, lights out by 11 pm, and a 20-minute morning walk.</p></div>
  <div class="info-card"><h4>If it stays high</h4><p>Ask your doctor whether a thyroid panel and iron levels make sense. <em>Evidence label: emerging research.</em></p></div>
</div>

<div class="card-grid card-grid--4">
  <div class="info-card"><h4>Transparent</h4><p>Every insight shows why, with sources.</p></div>
  <div class="info-card"><h4>Safe</h4><p>No dosing advice. Tests are questions, not diagnoses.</p></div>
  <div class="info-card"><h4>In control</h4><p>Edit your approach, goals and brief at any time.</p></div>
  <div class="info-card"><h4>Human limits</h4><p>Data access, privacy and trust need partnerships and people.</p></div>
</div>

<h2 id="ai-workflow">Designing with AI <span class="dim">as a creative partner.</span></h2>

Each tool had one job, from the first idea to the final cut. I checked every output and kept the design decisions with me.

<div class="a-pipe" aria-label="AI workflow from ideation to final edit">
  <div class="a-stage"><span class="a-stage__n">01</span><span class="a-stage__s">Think</span><div class="a-stage__logos"><img src="/tools/claude.svg" alt="" width="28" height="28" /></div><b>Claude</b><p>Ideation, planning, research, logic flows</p></div>
  <div class="a-stage"><span class="a-stage__n">02</span><span class="a-stage__s">Design</span><div class="a-stage__logos"><img src="/tools/figma.svg" alt="" width="28" height="28" /></div><b>Figma</b><p>User flows and mid-fidelity wireframes</p></div>
  <div class="a-stage"><span class="a-stage__n">03</span><span class="a-stage__s">Refine</span><div class="a-stage__logos"><img src="/tools/figma.svg" alt="" width="28" height="28" /><img src="/tools/claude.svg" alt="" width="28" height="28" /></div><b>Figma → Claude MCP</b><p>Polished screens and end cards</p></div>
  <div class="a-stage"><span class="a-stage__n">04</span><span class="a-stage__s">Prototype</span><div class="a-stage__logos"><img src="/tools/figma.svg" alt="" width="28" height="28" /></div><b>Figma agent</b><p>High-fidelity prototype and micro-interactions</p></div>
  <div class="a-stage"><span class="a-stage__n">05</span><span class="a-stage__s">Generate</span><div class="a-stage__logos"><img src="/tools/nano-banana.svg" alt="" width="28" height="28" /><img src="/tools/seedance.svg" alt="" width="28" height="28" /></div><b>Nano Banana + Seedance</b><p>Stills, product animations, campaign video</p></div>
  <div class="a-stage"><span class="a-stage__n">06</span><span class="a-stage__s">Edit</span><div class="a-stage__logos"><img src="/tools/adobe-premiere.svg" alt="" width="28" height="28" /></div><b>Premiere Pro</b><p>Editing and putting it all together</p></div>
</div>

<div class="a-tools">
  <div class="a-tool"><img src="/tools/claude.svg" alt="" width="40" height="40" /><div><b>Claude <span class="a-tool__tag">Ideation &amp; research</span></b><p>Brainstorming, planning, research synthesis, organising findings and mapping the logic flows behind each feature.</p></div></div>
  <div class="a-tool"><img src="/tools/figma.svg" alt="" width="40" height="40" /><div><b>Figma <span class="a-tool__tag">User flows &amp; wireframes</span></b><p>Designing the user flows and the mid-fidelity wireframes I tested with all four interviewees.</p></div></div>
  <div class="a-tool"><span class="a-tool__pair"><img src="/tools/figma.svg" alt="" width="40" height="40" /><img src="/tools/claude.svg" alt="" width="40" height="40" /></span><div><b>Figma → Claude MCP <span class="a-tool__tag">Polished designs</span></b><p>Connecting Figma to Claude to push the screens to a more polished level and build the end cards.</p></div></div>
  <div class="a-tool"><img src="/tools/figma.svg" alt="" width="40" height="40" /><div><b>Figma agent <span class="a-tool__tag">Hi-fi prototyping</span></b><p>Wiring the high-fidelity prototype and building the micro-interactions.</p></div></div>
  <div class="a-tool"><img src="/tools/nano-banana.svg" alt="" width="40" height="40" /><div><b>Nano Banana <span class="a-tool__tag">Image generation</span></b><p>Still images for the product and keyframes for the campaign video.</p></div></div>
  <div class="a-tool"><img src="/tools/seedance.svg" alt="" width="40" height="40" /><div><b>Seedance <span class="a-tool__tag">Video generation</span></b><p>Product animations, short videos and the official campaign video.</p></div></div>
  <div class="a-tool"><img src="/tools/adobe-premiere.svg" alt="" width="40" height="40" /><div><b>Premiere Pro <span class="a-tool__tag">Editing</span></b><p>Editing every video and putting everything together.</p></div></div>
</div>

<div class="ai-two">
  <div class="ai-two__col ai-two__col--process"><span class="ai-note__tag">AI in my process</span><h4>How I built it</h4><p>Claude to think and plan, Figma and the Figma agent to design and prototype, Nano Banana and Seedance to generate, and Premiere Pro to edit it all together.</p></div>
  <div class="ai-two__col ai-two__col--product"><span class="ai-note__tag">AI in the product</span><h4>What it does for people</h4><p>An AI agent builds your pathway, explains your data in plain words, and Ask Allyn answers questions using your own wearable data.</p></div>
</div>
<h2 id="next">What comes <span class="dim">next.</span></h2>

<div class="card-grid card-grid--4">
  <div class="info-card"><h4>01</h4><p>Test the v3 prototype with users.</p></div>
  <div class="info-card"><h4>02</h4><p>Partner with wearable companies for data access.</p></div>
  <div class="info-card"><h4>03</h4><p>Design a privacy-first data model.</p></div>
  <div class="info-card"><h4>04</h4><p>Find a pricing model, starting with a free tier.</p></div>
</div>

<div class="asset-slot">Placeholder · my reflection, 2 to 3 sentences</div>
