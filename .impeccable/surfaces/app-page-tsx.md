---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/welcome/page.tsx","app/about/page.tsx","app/contact/page.tsx"]
---

## Scope

Whole-site redesign: `/` home, `/welcome` problem intake, `/about`, `/contact`, plus shared nav and footer. Visitor mode: **Persuade**.

## Audience, job, action

- Lead audience on the home page: problem submitters. Clients and young builders get their own clear paths further down.
- Primary action: describe a problem. It works from the first viewport (hero prompt box → `/welcome` prefilled → Netlify `problem` form).
- Secondary: client enquiry and "join the crew" through `/contact` (Netlify `contact` form with a topic field).
- Proof: no shipped work, testimonials or numbers exist. Example problems are labelled as examples.
- Constraints: one refined 3D moment, fast on budget Android phones, with reduced-motion and no-WebGL fallbacks.

## Direction contract

THESIS: The category standard, played straight at Linear/Vercel polish (the owner took the standing exit after rejecting "The Press"). A calm, precise product-company site that makes "we turn everyday problems into simple apps" obvious in seconds. It refuses gimmicks, dark neon glass and novelty type.

OWN-WORLD: White (#ffffff) and off-white (#fafafa) grounds, near-black text (#0a0a0a), muted grey (#5f6368), hairline borders (#e8e8e8), one accent blue taken from the logo (#1a6bf5). Geist throughout, with tight display tracking. 8–12px radii, soft offset shadows, black primary buttons, a prompt-box input.

STORY: The visitor reads what Linear Minds does, sees scattered interface pieces become one simple app, trusts a focused young team, and types their problem.

FIRST VIEWPORT: Centred headline and one-line subhead, the prompt box (problem field and Send button) directly beneath, a secondary "Start a project" link, and below them the 3D stage where floating UI fragments assemble into a phone showing one clean app screen.

FORM: Canon (the category standard), chosen through the standing exit; seed key 125e95cf. Benchmarks: Linear, Vercel. Signature interaction: the fragment-to-phone assembly on load, parallaxing gently with the pointer. Motion grammar: exponential ease-out, short fades and rises, nothing looping.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- The owner's LM mark is in use (`public/logo-mark.png`, cropped from `logo-light.jpeg`). A vector SVG of the mark would sharpen it at small sizes; ask the owner for one.
