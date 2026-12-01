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
tools: [Figma, Claude, Zoom, Seedance, Nano Banana]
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
  - { label: Solution, anchor: solution }
  - { label: Outcome, anchor: outcome }
  - { label: Research, anchor: problem-statement }
  - { label: People, anchor: people }
  - { label: Insights, anchor: insights }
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

<section class="a-statement a-statement--solution" id="solution">
  <span class="mono">The solution</span>
  <p class="a-statement__line">What if your wearable <span class="dim">came with an ally?</span></p>
  <p class="a-lead a-lead--wide">Allyn is an AI health ally for any wearable. It explains your data in plain words, builds a pathway around how you choose to heal, and walks you into your doctor's office prepared.</p>
</section>



<span class="mono a-label" id="campaign">Campaign video</span>

<div class="asset-slot asset-slot--video">Placeholder · Allyn campaign video</div>

<div class="ai-two">
  <div class="ai-two__col ai-two__col--process"><span class="ai-note__tag">AI in my process</span><h4>How I built it</h4><p>Claude for research synthesis and prototyping. Nano Banana and Seedance for the hero visuals. Figma for design and prototyping.</p></div>
  <div class="ai-two__col ai-two__col--product"><span class="ai-note__tag">AI in the product</span><h4>What it does for people</h4><p>An AI agent builds your pathway, explains your data in plain words, and Ask Allyn answers questions using your own wearable data.</p></div>
</div>

<h2 id="features">Four core features, <span class="dim">one clear next step.</span></h2>

<div class="a-features">
  <div class="a-feature"><img src="/media/allyn/screen-pathway.webp" width="393" height="852" alt="Pathway tab" loading="lazy" /><span class="mono">01</span><b>Personal pathway</b><span>An AI agent builds your plan from your care approach and goals.</span></div>
  <div class="a-feature"><img src="/media/allyn/screen-today.webp" width="393" height="852" alt="Today screen with insight" loading="lazy" /><span class="mono">02</span><b>Insights + experiments</b><span>Your data in plain words, with one small action to test.</span></div>
  <div class="a-feature"><img src="/media/allyn/screen-visit-brief.webp" width="393" height="852" alt="Visit brief" loading="lazy" /><span class="mono">03</span><b>Checkup prep</b><span>What to ask, plus a one-page visit brief.</span></div>
  <div class="a-feature"><img src="/media/allyn/screen-care-map.webp" width="393" height="852" alt="Care map" loading="lazy" /><span class="mono">04</span><b>Provider finder</b><span>Providers that match your goal and care approach.</span></div>
</div>

<h2 id="outcome">The outcome</h2>

<div class="a-stats">
  <div class="a-stat"><b>4.9/5</b><span>concept rating from interviewees</span></div>
  <div class="a-stat"><b>4 / 4</b><span>said they'd use it</span></div>
  <div class="a-stat"><b>11</b><span>changes from testing</span></div>
</div>

<h2 id="problem-statement">Discovery <span class="dim">and research.</span></h2>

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

<h2 id="research">Before designing, <span class="dim">I listened.</span></h2>

<div class="a-bignums"><div class="a-bignum"><b>10</b><span>wearable users surveyed</span></div><div class="a-bignum"><b>4</b><span>in-depth interviews, 30 to 45 minutes each</span></div></div>

<div class="carousel carousel--peek" data-carousel data-label="Research · swipe to explore">
<div class="carousel__track">
<div class="carousel__slide"><div class="c-card">
  <span class="mono">Who I interviewed</span>
  <div class="c-people">
  <div class="c-person"><div class="asset-slot">Portrait · Rennie</div><b>Rennie, 60</b><span>Oral surgeon</span><span class="mono">Oura · Eight Sleep · Dexcom</span><span>Functional + Western</span></div>
  <div class="c-person"><div class="asset-slot">Portrait · Vera</div><b>Vera, 54</b><span>Parent, trains 5× a week</span><span class="mono">Oura · Apple Watch</span><span>Functional + Western + acupuncture</span></div>
  <div class="c-person"><div class="asset-slot">Portrait · Ian</div><b>Ian, 21</b><span>Biology and CS student</span><span class="mono">Apple Watch · Fitbit</span><span>Western</span></div>
  <div class="c-person"><div class="asset-slot">Portrait · Jillian</div><b>Jillian, 19</b><span>Medical student</span><span class="mono">Apple Watch</span><span>Western + functional + Chinese</span></div>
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
<div class="carousel__slide"><div class="c-card">
  <span class="mono">The competition</span>
  <p class="c-text">None of them let you choose your care approach or find matching providers nearby.</p>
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
</div></div>
</div>
</div>


<h2 id="journeys">Journeys <span class="dim">and empathy.</span></h2>

<div class="carousel" data-carousel data-label="Maps · swipe to explore">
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

<div class="ai-note ai-note--process"><span class="ai-note__tag">AI in my process · Claude</span><p>I used Claude to synthesise the survey answers and four interviews into clear patterns.</p></div>

<h2 id="people">Two people, <span class="dim">two ways of healing.</span></h2>

<div class="card-grid card-grid--2">
  <div class="persona">
    <div class="asset-slot persona__photo">Placeholder · Maya persona image</div>
    <div class="persona__head"><span class="persona__avatar" aria-hidden="true">M</span><div><h4>Maya, 31</h4><span>Marketing manager · Oura · functional</span></div></div>
    <blockquote>“I want to lower my numbers naturally, with a plan that fits 60-hour weeks.”</blockquote>
    <dl><dt>Goal</dt><dd>Lower blood pressure and cholesterol</dd><dt>Allyn helps</dt><dd>A functional heart pathway and clinics near work</dd></dl>
  </div>
  <div class="persona">
    <div class="asset-slot persona__photo">Placeholder · Kevin persona image</div>
    <div class="persona__head"><span class="persona__avatar" aria-hidden="true">K</span><div><h4>Kevin, 27</h4><span>Finance · WHOOP · Western + Chinese</span></div></div>
    <blockquote>“WHOOP says my recovery is in the red. I don't know where to start.”</blockquote>
    <dl><dt>Goal</dt><dd>Sleep better</dd><dt>Allyn helps</dt><dd>Beginner sleep lessons and acupuncturists nearby</dd></dl>
  </div>
</div>

<h2 id="insights">What real users <span class="dim">taught me.</span></h2>

<div class="a-insights">
  <div class="a-insight"><div class="a-insight__photo asset-slot">Photo · Vera</div><span class="mono">01</span><h4>People mix care, and their doctors don't always agree.</h4><blockquote>“I'm open to any kind of practitioner that will improve my health.”<cite>Vera</cite></blockquote></div>
  <div class="a-insight"><div class="a-insight__photo asset-slot">Photo · Vera</div><span class="mono">02</span><h4>Data needs context before people trust it.</h4><blockquote>“There are some markers here that the doctor will not request if you didn't mention it.”<cite>Vera</cite></blockquote></div>
  <div class="a-insight"><div class="a-insight__photo asset-slot">Photo · Rennie</div><span class="mono">03</span><h4>Accountability keeps people coming back.</h4><blockquote>“The most important thing I can add is the push. A daily push.”<cite>Rennie</cite></blockquote></div>
  <div class="a-insight"><div class="a-insight__photo asset-slot">Photo · Vera</div><span class="mono">04</span><h4>Finding a provider needs trust signals.</h4><blockquote>“How do I know that that doctor or that practitioner is actually good?”<cite>Vera</cite></blockquote></div>
</div>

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

<div class="even-row">
  <figure style="--ar:1.667"><img src="/media/allyn/user-flow.webp" width="1600" height="960" alt="User flow: goal-first" loading="lazy" /><figcaption><b>User flow · goal-first, works with or without a tracker</b></figcaption></figure>
</div>

<h2 id="testing">Testing reshaped <span class="dim">the product.</span></h2>

<div class="a-bignum"><b>11</b><span>changes from testing mid-fidelity wireframes with all four interviewees</span></div>

<div class="even-row">
  <figure style="--ar:.46"><img src="/media/allyn/midfi-wearables.webp" width="440" height="956" alt="Wearables: mid-fidelity before testing" loading="lazy" /><figcaption><b>Before</b>Wearables · mid-fi</figcaption></figure>
  <figure style="--ar:.461"><img src="/media/allyn/screen-wearables.webp" width="393" height="852" alt="Wearables: after testing" loading="lazy" /><figcaption><b>After</b>Wearables · v3</figcaption></figure>
  <figure style="--ar:.46"><img src="/media/allyn/midfi-what-to-ask.webp" width="440" height="956" alt="What to ask: mid-fidelity before testing" loading="lazy" /><figcaption><b>Before</b>What to ask · mid-fi</figcaption></figure>
  <figure style="--ar:.461"><img src="/media/allyn/screen-what-to-ask.webp" width="393" height="852" alt="What to ask: after testing" loading="lazy" /><figcaption><b>After</b>What to ask · v3</figcaption></figure>
  <figure style="--ar:.46"><img src="/media/allyn/midfi-provider.webp" width="440" height="956" alt="Provider: mid-fidelity before testing" loading="lazy" /><figcaption><b>Before</b>Provider · mid-fi</figcaption></figure>
  <figure style="--ar:.461"><img src="/media/allyn/screen-provider.webp" width="393" height="852" alt="Provider: after testing" loading="lazy" /><figcaption><b>After</b>Provider · v3</figcaption></figure>
</div>

<div class="card-grid card-grid--4">
  <div class="info-card"><h4>Mixed care</h4><p>Questions adapt to your doctor type.</p></div>
  <div class="info-card"><h4>Context</h4><p>A health profile for conditions and medications.</p></div>
  <div class="info-card"><h4>Accountability</h4><p>A morning push and Ask Allyn chat.</p></div>
  <div class="info-card"><h4>Trust</h4><p>Ratings, price and insurance on every provider.</p></div>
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

<span class="mono a-label" id="prototype">Prototype walkthrough</span>

<div class="a-features a-protos">
  <div class="a-feature"><video src="/media/allyn/proto-onboarding.mp4" autoplay muted loop playsinline data-expand aria-label="Prototype: Onboarding"></video><span class="mono">01</span><b>Onboarding</b><span>Pick your care approach, goals and wearables.</span></div>
  <div class="a-feature"><video src="/media/allyn/proto-insights.mp4" autoplay muted loop playsinline data-expand aria-label="Prototype: Insights"></video><span class="mono">02</span><b>Insights</b><span>Morning push, check-in, Today and your pathway.</span></div>
  <div class="a-feature"><video src="/media/allyn/proto-prep.mp4" autoplay muted loop playsinline data-expand aria-label="Prototype: Checkup prep"></video><span class="mono">03</span><b>Checkup prep</b><span>What to ask, then a one-page brief to share.</span></div>
  <div class="a-feature"><video src="/media/allyn/proto-provider.mp4" autoplay muted loop playsinline data-expand aria-label="Prototype: Provider finder"></video><span class="mono">04</span><b>Provider finder</b><span>Filter, compare on the map, then book.</span></div>
</div>

<p class="a-proto-cta"><a class="c-cta" href="https://www.figma.com/proto/840PbjV95dEV8CyYgIV4ON/Allyn?node-id=267-360&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=239%3A251&page-id=183%3A1229" target="_blank" rel="noopener">Try the live prototype ↗</a></p>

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

<div class="carousel" data-carousel data-label="Glasses & XR concepts">
<div class="carousel__track">
<div class="carousel__slide"><figure class="c-card" style="margin:0;min-height:0"><span class="mono">A · Smart glasses</span><img src="/media/allyn/xr-walk.webp" width="1280" height="800" alt="Walking to your appointment" loading="lazy" /><figcaption><b class="c-cap-t">Walking to your appointment</b><span class="c-cap-d">A ground arrow and one small card guide Kevin to the clinic.</span></figcaption></figure></div>
<div class="carousel__slide"><figure class="c-card" style="margin:0;min-height:0"><span class="mono">A · Smart glasses</span><img src="/media/allyn/xr-cafe.webp" width="1280" height="800" alt="Café nudge" loading="lazy" /><figcaption><b class="c-cap-t">Café nudge</b><span class="c-cap-d">One gentle reason at the right moment, at most one nudge a day.</span></figcaption></figure></div>
<div class="carousel__slide"><figure class="c-card" style="margin:0;min-height:0"><span class="mono">A · Smart glasses</span><img src="/media/allyn/xr-visit.webp" width="1280" height="800" alt="Visit mode at the doctor" loading="lazy" /><figcaption><b class="c-cap-t">Visit mode at the doctor</b><span class="c-cap-d">Maya’s brief stays small and private in her eyeline.</span></figcaption></figure></div>
<div class="carousel__slide"><figure class="c-card" style="margin:0;min-height:0"><span class="mono">B · Mixed reality</span><img src="/media/allyn/xr-spatial.webp" width="1280" height="800" alt="Spatial home" loading="lazy" /><figcaption><b class="c-cap-t">Spatial home</b><span class="c-cap-d">Phone tabs become floating panels you place around the room.</span></figcaption></figure></div>
<div class="carousel__slide"><figure class="c-card" style="margin:0;min-height:0"><span class="mono">B · Mixed reality</span><img src="/media/allyn/xr-telehealth.webp" width="1280" height="800" alt="Telehealth with your brief" loading="lazy" /><figcaption><b class="c-cap-t">Telehealth with your brief</b><span class="c-cap-d">The brief sits beside the doctor’s video in one shared view.</span></figcaption></figure></div>
<div class="carousel__slide"><figure class="c-card" style="margin:0;min-height:0"><span class="mono">B · VR</span><img src="/media/allyn/xr-winddown.webp" width="1280" height="800" alt="Immersive wind-down" loading="lazy" /><figcaption><b class="c-cap-t">Immersive wind-down</b><span class="c-cap-d">A guided breath before bed, compared against nights without it.</span></figcaption></figure></div>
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

<div class="feature-vid feature-vid--phone">
  <figure><video src="/media/allyn/proto-ask-allyn.mp4" autoplay muted loop playsinline data-expand aria-label="Ask Allyn AI chat"></video></figure>
  <div class="feature-vid__text"><span class="mono">AI in the product · Ask Allyn</span><h3>Answers from your own data</h3><p>Ask Allyn answers using your connected wearables, and shows what each answer is based on, for example “Oura Ring + Fitbit · last 14 days”, so people can see where it comes from.</p></div>
</div>

How one reading becomes something you can act on:

<div class="card-grid card-grid--4">
  <div class="info-card"><h4>Your tracker says</h4><p><b style="font-family:'Doto';font-size:32px;color:#fff">71 bpm</b><br>Resting heart rate, up from 64 last week.</p></div>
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

I used different AI tools for different jobs, checked every output, and kept the design decisions with me.

<div class="a-tools">
  <div class="a-tool"><img src="/tools/claude.svg" alt="" width="40" height="40" /><div><b>Claude <span class="a-tool__tag">Research &amp; prototyping</span></b><p>Synthesising the survey and interviews into clear patterns, and supporting prototyping from mid-fidelity to v3.</p></div></div>
  <div class="a-tool"><img src="/tools/figma.svg" alt="" width="40" height="40" /><div><b>Figma <span class="a-tool__tag">Design &amp; prototyping</span></b><p>Design, prototyping and variables for the UI system, plus Figma Slides for the start-up deck.</p></div></div>
  <div class="a-tool"><img src="/tools/nano-banana.svg" alt="" width="40" height="40" /><div><b>Nano Banana <span class="a-tool__tag">Image generation</span></b><p>Staging the screens as floating devices for the hero visuals.</p></div></div>
  <div class="a-tool"><img src="/tools/seedance.svg" alt="" width="40" height="40" /><div><b>Seedance <span class="a-tool__tag">Video generation</span></b><p>Animating the hero mockup into the cover film.</p></div></div>
  <div class="a-tool"><img src="/tools/zoom.svg" alt="" width="40" height="40" /><div><b>Zoom <span class="a-tool__tag">Interviews</span></b><p>Running the four in-depth interviews and mid-fidelity walkthroughs.</p></div></div>
</div>

<h2 id="next">What comes <span class="dim">next.</span></h2>

<div class="card-grid card-grid--4">
  <div class="info-card"><h4>01</h4><p>Test the v3 prototype with users.</p></div>
  <div class="info-card"><h4>02</h4><p>Partner with wearable companies for data access.</p></div>
  <div class="info-card"><h4>03</h4><p>Design a privacy-first data model.</p></div>
  <div class="info-card"><h4>04</h4><p>Find a pricing model, starting with a free tier.</p></div>
</div>

<div class="asset-slot">Placeholder · my reflection, 2 to 3 sentences</div>
