---
title: "AmplifyWoW"
description: "A suite of tools and guides for World of Warcraft"
github: "https://github.com/m-durrani/amplify-wow"
draft: true
toc: false
---

<p class="body">AmplifyWoW was born out of a very simple, pervasive frustration: I had too many characters, too many specs, and absolutely no way to track what I actually enjoyed playing. I needed a dashboard, a command center for my Azerothian existence.</p>

<p class="body">What started as a simple SvelteKit prototype quickly grew into a fully-fledged dashboard that integrates seamlessly with Blizzard's official API to pull real-time character data, tracking everything from item levels to mythic rating progress.</p>

<h2 class="h2">The Architecture</h2>

<p class="body">I designed the core system to be incredibly lightweight while handling massive amounts of data from the Blizzard API. SvelteKit was the obvious choice for a few reasons:</p>

<ol class="list">
  <li>It ships minimal client-side JavaScript, leaving the browser free to handle complex GSAP animations.</li>
  <li>Its server-side routing combined seamlessly with my auth implementation.</li>
  <li>The development experience is genuinely unparalleled for UI-heavy applications.</li>
</ol>

<div class="note">
  <span class="note-label">Technical Challenge</span>
  <p>The Blizzard API is notoriously rate-limited and frequently caches stale data. Working around this without burning through tokens required implementing a custom Redis-based caching layer.</p>
</div>

<h2 class="h2">Design System</h2>

<p class="body">Visually, AmplifyWoW needed to feel like it belonged in the Warcraft universe without relying on the heavy, skeuomorphic parchment textures the game uses. I opted for a dark, glassy aesthetic. Here is a brief look at the data structure I used to manage the state:</p>

<pre><code>interface CharacterState {
    id: string;
    classId: number;
    raceId: number;
    status: 'have' | 'want' | 'dont_want';
    lastUpdated: number;
}</code></pre>

<div class="section-rule"><div class="sr-line"></div><span class="sr-mark">✦ ✦ ✦</span><div class="sr-line"></div></div>

<h2 class="h2">Moving Forward</h2>

<p class="body">The application is currently stable and serves a small, dedicated user base. Future plans include implementing a talent tree analyzer and potentially predictive routing for leveling new characters.</p>

<div class="post-footer">
  <div class="pf-left">v1.2.0 Deployed</div>
  <div class="pf-right"><a href="https://github.com/m-durrani/amplify-wow" target="_blank" rel="noopener noreferrer">View Source <span class="external-arrow" aria-hidden="true">↗</span></a></div>
</div>
