---
title: "Vibe coding as a designer: what I learned shipping real products with AI"
excerpt: "AI coding tools let designers ship, not just mock up. Here's what worked, what broke overnight, and what I'd do differently."
date: "2026-09-02"
category: "Vibe Coding"
readTime: "6 min read"
sample: true
---

A year ago, my work ended at the Figma handoff. Today I ship live products — an API directory, a Chrome extension, client sites — using AI coding tools as my build partners.

## Design first, then build in the same sitting

The biggest shift is speed between idea and feedback. I sketch a layout, describe it to the agent, and see it running in minutes. That makes it cheap to throw away a version that doesn't work.

On one project, the layout went through three versions in a week. The first used category tabs — until I realised there'd be 50+ categories. The fix was obvious only once it was live.

## What AI won't do for you

- **Decide the structure.** You still need to know who the user is and what they're trying to do.
- **Write the content.** Good copy and curated data are where the value lives.
- **Think about cost.** My first launch blew past its free hosting tier overnight. Caching fixed it, but only after I traced the problem myself.

## My setup

I use an agentic IDE for building features, a terminal coding agent for research and refactors, and a chat model for curating data. Each is good at something different.

## Should designers learn to vibe code?

If you want to test ideas with real users faster: yes. You'll design better when you understand what's expensive to build — and you'll stop waiting on a sprint to find out if an idea works.
