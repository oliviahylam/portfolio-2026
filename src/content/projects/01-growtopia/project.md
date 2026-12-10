---
title: Growtopia
year: 2025
lens: [product]
template: case-study
order: 3
category: AI product design · Built & deployed end-to-end
summary: A productivity platform that blends Pomodoro focus sessions with cozy gardening mechanics, turning tasks into progress and play — designed, built and shipped in one month with an AI-accelerated workflow.
hook: A productivity platform that blends Pomodoro focus sessions with cozy gardening mechanics, turning tasks into progress and play. Designed an AI workflow to support the design process.
link: { label: "Play the game (best on laptop)", url: "https://growtopia-phz5.vercel.app/main.html?v=1" }
coverRatio: 1.778
coverVideo: /media/growtopia/cover.mp4
thumbVideo: /media/growtopia/thumb.mp4
thumbRatio: 1.6
role: Product Designer
timeline: "1 month (2025)"
outcome: Designed, built and deployed end-to-end
tools: [ChatGPT, Claude, Figma, Midjourney, Cursor, Kling AI, Suno]
skills: [AI product design, Full-stack AI build, UI/UX, Product design, Systems thinking, Game design, AI image generation, AI animation generation, AI audio generation, Prompt design]
industry: Productivity · Games
parts:
  - { label: Overview, anchor: product-glimpse }
  - { label: AI workflow, anchor: ai-workflow-accelerating-design-and-development }
  - { label: Problem & goals, anchor: problem--goals }
  - { label: Users & research, anchor: target-audience }
  - { label: Design process, anchor: design-process }
  - { label: Features, anchor: key-implementation-features }
  - { label: Final product, anchor: final-product--special-game-features }
  - { label: Impact, anchor: impact--outcome }
deliverables: "Brand and UI design, asset library and a deployed web app"
---

I designed, built and deployed Growtopia end-to-end in one month, using AI tools to speed up both the design and the development.

## Product glimpse

![Growtopia product glimpse](/media/growtopia/glimpse.mp4)

## AI workflow: accelerating design and development

I integrated AI tools throughout the design process to speed up iteration and expand creative exploration.

![AI workflow — ideation, game systems, design, assets, build, motion and audio](./ai-workflow.webp)

### Asset library: Midjourney

Every item, plant growth stage and scene in the game was generated with Midjourney, then curated and refined into one consistent cozy, lo-fi pixel style.

<div class="lib" data-lib>
  <div class="lib__bar">
    <div class="lib__tabs" role="group" aria-label="Filter assets">
      <button type="button" data-filter="all" aria-pressed="true">All <span>31</span></button>
      <button type="button" data-filter="tools" aria-pressed="false">Items & rewards</button>
      <button type="button" data-filter="plants" aria-pressed="false">Plants & growth</button>
      <button type="button" data-filter="scenes" aria-pressed="false">Scenes</button>
    </div>
    <span class="lib__hint">Scroll inside to see more ↓</span>
  </div>
  <div class="lib__scroll" tabindex="0" aria-label="Asset library">
    <div class="lib__grid">
    <figure class="lib__tile" data-cat="tools"><img width="300" height="300" src="/media/growtopia/library/coin.webp" alt="Coin" loading="lazy" /><figcaption>Coin</figcaption></figure>
    <figure class="lib__tile" data-cat="tools"><img width="300" height="300" src="/media/growtopia/library/sun.webp" alt="Sun" loading="lazy" /><figcaption>Sun</figcaption></figure>
    <figure class="lib__tile" data-cat="tools"><img width="300" height="300" src="/media/growtopia/library/water.webp" alt="Water" loading="lazy" /><figcaption>Water</figcaption></figure>
    <figure class="lib__tile" data-cat="tools"><img width="300" height="300" src="/media/growtopia/library/watering-can.webp" alt="Watering can" loading="lazy" /><figcaption>Watering can</figcaption></figure>
    <figure class="lib__tile" data-cat="tools"><img width="300" height="300" src="/media/growtopia/library/shovel.webp" alt="Shovel" loading="lazy" /><figcaption>Shovel</figcaption></figure>
    <figure class="lib__tile" data-cat="tools"><img width="300" height="300" src="/media/growtopia/library/pesticide.webp" alt="Pesticide" loading="lazy" /><figcaption>Pesticide</figcaption></figure>
    <figure class="lib__tile" data-cat="tools"><img width="300" height="300" src="/media/growtopia/library/focus.webp" alt="Focus" loading="lazy" /><figcaption>Focus</figcaption></figure>
    <figure class="lib__tile" data-cat="tools"><img width="300" height="300" src="/media/growtopia/library/streak.webp" alt="Streak" loading="lazy" /><figcaption>Streak</figcaption></figure>
    <figure class="lib__tile" data-cat="tools"><img width="300" height="300" src="/media/growtopia/library/soft-narrative.webp" alt="Caterpillar (pest)" loading="lazy" /><figcaption>Caterpillar (pest)</figcaption></figure>
    <figure class="lib__tile" data-cat="tools"><img width="300" height="300" src="/media/growtopia/library/shop.webp" alt="Garden shop" loading="lazy" /><figcaption>Garden shop</figcaption></figure>
    <figure class="lib__tile" data-cat="plants"><img width="300" height="300" src="/media/growtopia/library/apple.webp" alt="Apple" loading="lazy" /><figcaption>Apple</figcaption></figure>
    <figure class="lib__tile" data-cat="plants"><img width="300" height="300" src="/media/growtopia/library/blueberry.webp" alt="Blueberry" loading="lazy" /><figcaption>Blueberry</figcaption></figure>
    <figure class="lib__tile" data-cat="plants"><img width="300" height="300" src="/media/growtopia/library/apple-stage-1.webp" alt="Apple tree · stage 1" loading="lazy" /><figcaption>Apple tree · stage 1</figcaption></figure>
    <figure class="lib__tile" data-cat="plants"><img width="300" height="300" src="/media/growtopia/library/apple-stage-2.webp" alt="Apple tree · stage 2" loading="lazy" /><figcaption>Apple tree · stage 2</figcaption></figure>
    <figure class="lib__tile" data-cat="plants"><img width="300" height="300" src="/media/growtopia/library/apple-stage-3.webp" alt="Apple tree · stage 3" loading="lazy" /><figcaption>Apple tree · stage 3</figcaption></figure>
    <figure class="lib__tile" data-cat="plants"><img width="300" height="300" src="/media/growtopia/library/apple-stage-4.webp" alt="Apple tree · stage 4" loading="lazy" /><figcaption>Apple tree · stage 4</figcaption></figure>
    <figure class="lib__tile" data-cat="plants"><img width="300" height="300" src="/media/growtopia/library/apple-stage-5.webp" alt="Apple tree · stage 5" loading="lazy" /><figcaption>Apple tree · stage 5</figcaption></figure>
    <figure class="lib__tile" data-cat="plants"><img width="300" height="300" src="/media/growtopia/library/apple-sprite-1.webp" alt="Apple plot · stage 1" loading="lazy" /><figcaption>Apple plot · stage 1</figcaption></figure>
    <figure class="lib__tile" data-cat="plants"><img width="300" height="300" src="/media/growtopia/library/apple-sprite-2.webp" alt="Apple plot · stage 2" loading="lazy" /><figcaption>Apple plot · stage 2</figcaption></figure>
    <figure class="lib__tile" data-cat="plants"><img width="300" height="300" src="/media/growtopia/library/apple-sprite-3.webp" alt="Apple plot · stage 3" loading="lazy" /><figcaption>Apple plot · stage 3</figcaption></figure>
    <figure class="lib__tile" data-cat="plants"><img width="300" height="300" src="/media/growtopia/library/apple-sprite-4.webp" alt="Apple plot · stage 4" loading="lazy" /><figcaption>Apple plot · stage 4</figcaption></figure>
    <figure class="lib__tile" data-cat="plants"><img width="300" height="300" src="/media/growtopia/library/apple-sprite-5.webp" alt="Apple plot · stage 5" loading="lazy" /><figcaption>Apple plot · stage 5</figcaption></figure>
    <figure class="lib__tile" data-cat="plants"><img width="300" height="300" src="/media/growtopia/library/blueberry-stage-1.webp" alt="Blueberry · stage 1" loading="lazy" /><figcaption>Blueberry · stage 1</figcaption></figure>
    <figure class="lib__tile" data-cat="plants"><img width="300" height="300" src="/media/growtopia/library/blueberry-stage-2.webp" alt="Blueberry · stage 2" loading="lazy" /><figcaption>Blueberry · stage 2</figcaption></figure>
    <figure class="lib__tile" data-cat="plants"><img width="300" height="300" src="/media/growtopia/library/blueberry-stage-3.webp" alt="Blueberry · stage 3" loading="lazy" /><figcaption>Blueberry · stage 3</figcaption></figure>
    <figure class="lib__tile" data-cat="plants"><img width="300" height="300" src="/media/growtopia/library/blueberry-stage-4.webp" alt="Blueberry · stage 4" loading="lazy" /><figcaption>Blueberry · stage 4</figcaption></figure>
    <figure class="lib__tile" data-cat="plants"><img width="300" height="300" src="/media/growtopia/library/blueberry-stage-5.webp" alt="Blueberry · stage 5" loading="lazy" /><figcaption>Blueberry · stage 5</figcaption></figure>
    <figure class="lib__tile" data-cat="scenes"><img width="300" height="300" src="/media/growtopia/library/garden.webp" alt="Garden" loading="lazy" /><figcaption>Garden</figcaption></figure>
    <figure class="lib__tile" data-cat="scenes"><img width="300" height="300" src="/media/growtopia/library/garden-alt-1.webp" alt="Garden · option 1" loading="lazy" /><figcaption>Garden · option 1</figcaption></figure>
    <figure class="lib__tile" data-cat="scenes"><img width="300" height="300" src="/media/growtopia/library/garden-alt-2.webp" alt="Garden · option 2" loading="lazy" /><figcaption>Garden · option 2</figcaption></figure>
    <figure class="lib__tile" data-cat="scenes"><img width="300" height="300" src="/media/growtopia/library/night.webp" alt="Garden · night" loading="lazy" /><figcaption>Garden · night</figcaption></figure>
    </div>
  </div>
</div>

### Background image and animation: Midjourney & Kling AI

![Garden — day](./garden.webp)
![Garden — night](./night.webp)

![Background animation](/media/growtopia/bg-transition.mp4)
![Background animation — night](/media/growtopia/bg-transition1.mp4)

## My role

I designed, developed, and deployed the project end-to-end, handling everything from concept and UI/UX to development and launch.

## Problem & goals

Traditional productivity tools often feel rigid and uninspiring, which makes it difficult for people to stay engaged over time. While timers and task lists provide structure, they rarely offer the sense of quick progress and reward that keeps users motivated.

<div class="card-grid card-grid--3">
  <div class="info-card"><span class="info-card__num">Goal 01</span><h4>Make productivity engaging</h4><p>Turn focus and productive work into something fun, rewarding, and interactive. Provide quick feedback, visible progress, and rewarding completion.</p></div>
  <div class="info-card"><span class="info-card__num">Goal 02</span><h4>Player retention via cozy game mechanics</h4><p>Incorporate short reward loops, nurturing tasks, and playful progression inspired by games like Hay Day and Animal Crossing.</p></div>
  <div class="info-card"><span class="info-card__num">Goal 03</span><h4>Balance productivity with play</h4><p>Blend structured focus with playful rewards, creating a system that builds consistency, motivation, and a sense of accomplishment.</p></div>
</div>

## Target audience

<div class="card-grid card-grid--2">
  <div class="persona">
    <div class="persona__head"><span class="persona__avatar" aria-hidden="true">M</span><div><h4>Maya</h4><span>An overwhelmed college student</span></div></div>
    <blockquote>“I lose focus easily. I wish productivity felt less like a chore and more like a game.”</blockquote>
    <dl>
      <dt>Pain points</dt><dd>Procrastinates, finds timers rigid, gets demotivated.</dd>
      <dt>Needs</dt><dd>Quick feedback, visible progress, a structured focus tool that won’t be distracting.</dd>
      <dt>Design response</dt><dd>Pomodoro timer + garden growth loop.</dd>
    </dl>
  </div>
  <div class="persona">
    <div class="persona__head"><span class="persona__avatar" aria-hidden="true">A</span><div><h4>Alex</h4><span>A young professional</span></div></div>
    <blockquote>“I need to get through long work sessions, but I burn out fast and lose track of tasks.”</blockquote>
    <dl>
      <dt>Pain points</dt><dd>Gets distracted, struggles to sustain attention, finds apps too plain.</dd>
      <dt>Needs</dt><dd>Calm environment, motivating rewards, a sense of accomplishment.</dd>
      <dt>Design response</dt><dd>Lo-fi soundtrack, calming visuals, day/night animation and weather integration.</dd>
    </dl>
  </div>
</div>

## User research

To understand why productivity apps often fail to keep users motivated, I looked at how playful, nurturing systems sustain engagement. Unlike rigid task-based tools, these systems create quick reward loops, visible progress, and immersive environments that encourage consistency over time. Drawing from these patterns, I explored how similar mechanics could reframe productivity as something more rewarding and enjoyable.

## Design process

### Visual research and inspiration

I studied cozy, nurturing games — Animal Crossing, Hay Day and plant-growing puzzle games — alongside lo-fi focus apps, looking at how they reward small actions and make progress visible.

![Visual research and inspiration board](./inspo.webp)

### Userflow

The core experience was mapped in three phases, plus a monetization flow.

<div class="flows">
  <figure class="flows__p1"><figcaption><span>Phase 1</span> Core loop</figcaption><img src="/media/growtopia/flows/userflow-phase-1.webp" width="2400" height="1000" alt="Userflow phase 1: core loop" loading="lazy" /></figure>
  <figure class="flows__p2" style="--ar:.768"><figcaption><span>Phase 2</span></figcaption><img src="/media/growtopia/flows/userflow-phase-2.webp" width="1128" height="1468" alt="Userflow phase 2" loading="lazy" /></figure>
  <figure class="flows__p3" style="--ar:.656"><figcaption><span>Phase 3</span></figcaption><img src="/media/growtopia/flows/userflow-phase-3.webp" width="940" height="1432" alt="Userflow phase 3" loading="lazy" /></figure>
  <figure class="flows__m" style="--ar:.267"><figcaption><span>Monetization</span></figcaption><img src="/media/growtopia/flows/userflow-monetization.webp" width="500" height="1872" alt="Monetization userflow" loading="lazy" /></figure>
</div>

## Key implementation features

<div class="card-grid card-grid--3">
  <div class="info-card"><h4>Focus mode</h4><ul><li>Pomodoro timer + to-do list</li><li>Custom AI-generated lo-fi soundtrack</li></ul></div>
  <div class="info-card"><h4>Garden mode</h4><ul><li>Planting, tending, and harvesting system</li><li>Purchase items at the garden shop</li><li>Harvest fruit for rewards</li></ul></div>
  <div class="info-card"><h4>Reward loop</h4><ul><li>Quick progress feedback via visual plant growth</li><li>Earn money and rewards through growing and harvesting</li></ul></div>
  <div class="info-card"><h4>Environmental integration</h4><ul><li>Real-time weather reflected in-game</li><li>Weather simulator for different conditions</li></ul></div>
  <div class="info-card"><h4>AI-accelerated workflow</h4><ul><li>Asset generation, music creation, prototyping</li><li>Shipped from concept → deploy in 1 month</li></ul></div>
  <div class="info-card"><h4>Deployment</h4><ul><li>Designed, built and deployed a working online game</li><li>End-to-end execution</li></ul></div>
</div>

## Final product & special game features

### Full game walkthrough (with audio)

<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/AF2atL8RSuQ?rel=0" title="Growtopia full game walkthrough with audio" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>

### Focus mode: timer, to-do list, lo-fi soundtrack

Designed to support deep work sessions, Focus Mode combines a Pomodoro timer, to-do list, and an original set of AI-generated lo-fi tracks created specifically for the game.

![Pomodoro timer](/media/growtopia/pomodoro.mp4)
![Focus mode](/media/growtopia/focus-mode.mp4)

### Garden mode: planting, harvesting, tending, garden shop

Turn productivity into play by planting, tending, and harvesting crops. Completed tasks grow your garden, while the shop adds rewards and progression.

![Planting](/media/growtopia/planting.mp4)
![Tending](/media/growtopia/tending.mp4)

![Garden shop](./shop.webp)

### Environmental features: real-time weather, weather simulation through API

The game tracks the player’s location and mimics real-time weather conditions within the game, creating a more immersive and personalized experience.

![Weather](/media/growtopia/weather.mp4)

## Impact & outcome

This project taught me how to balance ambition with usability, adapt quickly through iteration, and keep clarity and user experience at the core. Most importantly, it showed me that even solo projects can become proof-of-concept products when approached with structure, iteration, and focus.

<div class="card-grid card-grid--4">
  <div class="info-card"><h4>Timeline</h4><p>Completed and deployed in one month, demonstrating efficiency under tight deadlines.</p></div>
  <div class="info-card"><h4>Design cycle</h4><p>Managed the entire design cycle: research, information architecture, UI/UX, prototyping, and development.</p></div>
  <div class="info-card"><h4>AI acceleration</h4><p>Leveraged AI tools to streamline workflows, explore creative directions, and facilitate execution.</p></div>
  <div class="info-card"><h4>Initiative</h4><p>Brought the project from concept to launch independently, showing adaptability and ownership.</p></div>
</div>
