---
title: "Why I Made AmplifyWoW"
description: "The motivation and the madness behind building a World of Warcraft character management tool."
date: "2025-11-26"
tag: "Blog"
legacyBlogUrl: true
draft: true
toc: false
---

<p class="body drop-cap">Every developer eventually hits a point where their hobbies collide with their profession. For me, that collision resulted in AmplifyWoW. I had spent years managing my World of Warcraft character stable using a convoluted series of Google Sheets that were as brittle as they were ugly.</p>

<p class="body">I realized that if I was going to spend hundreds of hours playing a game, I could at least spend a few dozen hours making a proper tool to manage that time.</p>

<h2 class="h2">The Death of Spreadsheets</h2>

<p class="body">Spreadsheets are the developer's original sin. We use them because they are frictionless to start, but they invariably become a nightmare to maintain. Here is why my sheet had to die:</p>

<ul class="list">
  <li>Zero integration. Updating an item level required manual data entry.</li>
  <li>Visually uninspiring. Nothing kills the fantasy of an epic RPG faster than Arial size 10 inside a white grid.</li>
  <li>No historical data. I couldn't track my progress over time, only my current state.</li>
</ul>

<div class="section-rule"><div class="sr-line"></div><span class="sr-mark">✦ ✦ ✦</span><div class="sr-line"></div></div>

<h2 class="h2">Building It Properly</h2>

<p class="body">The decision to build it from scratch was partly practical, partly educational. I wanted an excuse to dive deep into <a href="https://kit.svelte.dev" target="_blank" rel="noopener noreferrer">SvelteKit</a> and experiment with GSAP for high-performance layout transitions. The constraints were clear:</p>

<ol class="list">
  <li>It had to be terrifyingly fast.</li>
  <li>It had to persist state flawlessly.</li>
  <li>It had to look like a premium product.</li>
</ol>

<div class="note">
  <span class="note-label">Design Philosophy</span>
  <p>I distinctly leaned away from standard generic color palettes and adopted a strict, opinionated, harmonious color system that would reflect well on a web developer's portfolio while servicing the game's aesthetic.</p>
</div>

<p class="body">Ultimately, AmplifyWoW was a massive success in scratching my own itch. It's the tool I use daily now. If you're going to overengineer something, overengineer something you love playing.</p>
