# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences, confirmed by the owner:

1. **Problem submitters.** Members of the public, such as students, workers, small-business owners and healthcare workers, who live with an everyday problem that feels needlessly complicated. Their job on the site is to describe that problem on `/welcome` so Linear Minds can consider building a mobile app that solves it.
2. **Paying clients.** Businesses or individuals who want Linear Minds to build a mobile app for them as a service. Their job is to judge whether the team can deliver and then make contact through `/contact`.
3. **Young builders.** Students and young developers who may want to join a youth-led team. Their job is to understand what the team stands for and whether they belong in it.

Investors and partners are not a primary audience.

## Product Purpose

Linear Minds is a youth-led innovation company based in India. It turns real, everyday problems into simple mobile apps. The website explains that mission, collects problems from the public, brings in client work and attracts young talent.

Success means real problem submissions, client enquiries and recruit interest, all reaching the team.

## Positioning

Linear Minds builds apps from problems that real people send in, and the team doing the building is young. Its pitch is "Complexity, Compressed.": it takes complex applications and turns them into simple handheld tools that need no manual. The problem-submission loop runs from "you share a real problem" to "we build a simple mobile app", and that loop is what sets it apart from a general app agency.

## Operating Context

- **Problem submission (`/welcome`):** name, email or phone, the problem, who it affects, and how they cope with it today.
- **Contact (`/contact`):** a general enquiry form plus contact details.
- **About (`/about`):** who the team is, what it builds, why it exists, and its mindset.
- **Home (`/`):** hero, vision, mission, and a four-step "How It Works" sequence.

## Capabilities and Constraints

- Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Three.js, deployed on Netlify (`@netlify/plugin-nextjs`).
- **Forms:** both `/welcome` (problem) and `/contact` (with a topic field) post to Netlify Forms through `lib/netlifyForms.ts`, registered in `public/__forms.html`, and show an error state if sending fails. Submissions only work on the deployed Netlify site.
- Google Search Console verification is still a placeholder in `app/layout.tsx`.
- Domain: linearminds.in.

## Brand Commitments

- Name: **Linear Minds**.
- Vision: "Inspiring a generation of young minds to pursue their goals with a relentless, laser-focused mindset."
- Mission: "Distilling complex applications into simple, everyday, handheld solutions."
- Slogans: "Driven to Simplify" and "Complexity, Compressed."
- Mindset traits used in the copy: Relentless, Laser-Focused, Simple, Useful.
- Voice: direct, energetic and youthful; it focuses on simplicity and real problems, and avoids hype about trends.
- Logo files: `public/logo-dark.jpeg`, `public/logo-light.jpeg`. The logo's blue is the brand accent.
- **Standing visual preference (confirmed 2026-12-22):** professional and conventional, at the polish level of Linear and Vercel. The owner rejected a bold, concept-driven direction (industrial "press" world) as unprofessional. Keep one refined 3D moment; avoid gimmicks, the dark neon/glass tech look, and novelty typography.
- Contact: info@linearminds.in, www.linearminds.in, based in India.

## Evidence on Hand

- Brand copy and the logo files listed above.
- **No shipped apps can be shown yet.** The owner's in-progress apps (BudgetWise, Due Buddy and others) must not appear as published work or proof until the owner approves it.
- There are no testimonials, client logos, case studies, user counts, team bios or press. Do not make any of them up.

## Product Principles

1. **Real problems first.** Every surface should lead toward sharing a real problem or starting a real conversation, and every form must deliver to the team.
2. **Practice what we preach.** A company that sells simplicity must have a site that is simple to understand and use.
3. **Honest proof only.** Until approved work exists, show credibility through clarity of thinking and process, never through invented results.
4. **Speak to three audiences without diluting the message.** Submitters, clients and recruits should each find their path quickly.
