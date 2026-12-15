import { Project, BlogPost, SideQuest, Initiative } from "./types";

export const projects: Project[] = [
  {
    slug: "fundraising-campaigns",
    id: "campaigns", // legacy compatibility
    title: "Fundraising Campaigns",
    company: "GiveWP",
    tags: ["GIVEWP", "PRODUCT"],
    description: "Designed the end-to-end experience for the Campaigns feature, resulting in a 20% user adoption rate within the first week of launch.",
    thumbnail: "givewp_campaigns",
    overview: "At GiveWP, non-profits historically struggled to create interactive, time-sensitive campaigns natively in WordPress, often relying on clunky third-party SaaS integrations. We designed and built a native Campaigns module to simplify campaign setup, offering unified visual tracking, real-time goal metrics, and beautiful custom templates to maximize donor engagement and conversion.",
    role: "Product Designer",
    deliverables: ["User Research", "Information Architecture", "Wireframing", "UI/UX Design", "Prototype Testing", "Design System"],
    sections: [
      {
        title: "1. The Challenge & User Discovery",
        content: "Non-profit administrators are rarely designers or web developers; they need software that accomplishes goals with as little friction as possible. Through interviews with 45 campaign coordinators, we learned they lacked confidence in building brand-consistent landing pages. We needed to create a highly guided creation wizard that outputs perfect results regardless of the user's design skills."
      },
      {
        title: "2. Structuring the Guided Wizard",
        content: "We moved away from a blank-slate editor and built a structured, three-step wizard: Campaign Details, Goals & Progress, and Look & Feel. I sketched numerous flowcharts to ensure users was never presented with more than 3-4 form controls at any given moment. Micro-previews were integrated, updating in real-time as users chose accent colors, campaign logos, or goal bars."
      },
      {
        title: "3. Crafting High-Conversion Goal Trackers",
        content: "We engineered beautiful, prominent visual progress bars with high-contrast indicator cards showing percentage-to-goal, timezone countdowns, and real-time backer counts. These elements were optimized with absolute layout elasticity to fit comfortably inside diverse site structures without breaking styling."
      },
      {
        title: "4. Outcomes & Validation",
        content: "We validated the high-fidelity design via functional React prototypes under direct user tasks. After shipping, GiveWP saw a 20% adoption of the Campaigns module among active users within week one, and non-profits reported an average increase of 14% in peer-to-peer donation conversions due to the improved page clarity."
      }
    ]
  },
  {
    slug: "admin-redesigns",
    id: "redesign", // legacy compatibility
    title: "Admin Redesigns",
    company: "GiveWP",
    tags: ["GIVEWP", "PRODUCT"],
    description: "Spearheaded a cohesive redesign of GiveWP's Donations, Donors, and Subscriptions pages, improving consistency and accelerating development, without a formal design system.",
    thumbnail: "admin_redesigns",
    overview: "GiveWP grew organically over 7 years, leaving its primary WP-Admin pages—Donations, Donors, and Subscriptions—in disjointed states. With no formal design system, developers worked in isolation, creating divergent UI patterns. I spearheaded a modular redesign of these core panels, instilling reusable visual principles to clean up the workspace and accelerate product Shipping rates.",
    role: "Lead Product Designer",
    deliverables: ["Heuristic Evaluation", "UI/UX Audit", "Component Assembly", "Design System Foundation", "Interactive Mockups"],
    sections: [
      {
        title: "1. The Heuristic Audit",
        content: "I started by cataloging all primary views, discovering 14 different table styles, 8 custom button models, and varying input paddings. This divergence led to high cognitive load during routine administrative tasks, like managing refunds or looking up transaction logs."
      },
      {
        title: "2. The Modular UI Blueprint",
        content: "Without the overhead budget for a formal design system project, I proactively created a cohesive UI Blueprint in Figma. I standardized primary table wrappers, search/filter bars, status badges (Active, Cancelled, Refunded), and slider drawers. This gave our engineering team a highly-structured visual vocabulary."
      },
      {
        title: "3. Redesigning Donations & Subscriptions",
        content: "We completely transformed the transaction view. We introduced slide-out details panels (Drawers) that allow admins to modify recurring subscription amounts, trigger manual cash payments, and write internal communication notes seamlessly. Tab navigation was established to partition primary account information, payment logs, and activity records cleanly."
      },
      {
        title: "4. Business & Engineering Impact",
        content: "Shipping the redesigned admin pages received an enthusiastic reception. Page speed metrics improved owing to streamlined DOM code, and developers reported a 40% reduction in front-end development cycle times for subsequent features thanks to the reusable visual blueprint."
      }
    ]
  },
  {
    slug: "visual-form-builder",
    id: "form-builder", // legacy compatibility
    title: "Visual Form Builder",
    company: "GiveWP",
    tags: ["GIVEWP", "PRODUCT"],
    description: "Led the end-to-end design of a visual donation form builder, replacing the legacy editor with a modern, intuitive experience that empowered 100K+ users to create donation forms with ease.",
    thumbnail: "visual_form_builder",
    overview: "The classic GiveWP form editor was tied to WordPress's standard rich text and meta-box system, which was notoriously hard to navigate. We embarked on designing and building the Visual Form Builder (VFB): a responsive, drag-and-drop workspace that brings an accessible visual-centric paradigm to building high-converting donation forms for over 100,000 active non-profit organisations.",
    role: "Lead Product Designer",
    deliverables: ["Product Architecture", "Interaction Design", "Prototyping", "In-depth User Testing", "Developer Cooperation"],
    sections: [
      {
        title: "1. Structural Diagnostics",
        content: "We analyzed the old editor and found users had to navigate across multiple obscured tabs to perform basic tasks like modifying donation amounts. The goal was clear: everything needed to be consolidated. I designed a split-screen canvas: a left-sidebar containing form structure panels, and a right-pane representing a fully interactive, drag-and-drop editing preview."
      },
      {
        title: "2. Perfecting Drag and Drop Physics",
        content: "Drag-and-drop interfaces can easily feel frustrating if drop boundaries are ambiguous. I spent weeks designing precise hover, hold, and insert states. We introduced thick, warm-orange insertion highlights and subtle sound effects/haptics to assure coordinators their actions were being recorded accurately."
      },
      {
        title: "3. Interactive Walkthroughs & Onboarding",
        content: "With such a major paradigm shift, onboarding was vital. I designed a delightful, progressive onboarding overlay showing users how to drag fields, configure gateways, and customize themes. This walkthrough was built with contextual detection to trigger only when a user seemed stuck."
      },
      {
        title: "4. Validation and Market Success",
        content: "In-depth testing with 20 non-profit directors verified a 3.5x reduction in form-creation times. Following general release, the VFB instantly modernized the product, securing GiveWP's position as the leading fundraising tool in the WordPress ecosystem with an average 4.8-star user rating."
      }
    ]
  }
];

export const blogPosts: BlogPost[] = [
  {
    slug: "how-twitter-could-fix-creator-monetization",
    id: "twitter", // legacy compatibility
    title: "How Twitter Could Fix Creator Monetization",
    tags: ["PRODUCT STRATEGY", "MONETIZATION"],
    date: "May 2026",
    readTime: 15,
    content: `
# How Twitter Could Fix Creator Monetization

For the last decade, social networks have treated creator monetization as an afterthought—patching on tip jars and basic subscriptions long after creators have already established secondary platforms like Patreon, Substack, or Gumroad. Twitter is no exception. Despite having the highest density of creators, intellectuals, and industry leaders, the platform has historically failed to capture and distribute the value it generates.

To truly fix creator monetization, we must stop thinking in terms of "adding payment features" and start thinking about **integrated transaction mechanics**. Here is a product design and strategic roadmap on how Twitter could revolutionize creator monetization natively.

---

## 1. The Core Issue: Platform Disconnection
Today, a creator uses Twitter to build distribution, but immediately funnels their audience off-platform to buy products. This context switch creates a massive drop-off in user conversion:
- User reads a fantastic tweet thread.
- Clicks a link to Substack.
- Redirected to Substack's browser or tab.
- Prompted to enter credit card details in an unfamiliar interface.
- Leaves before completing the signup.

If we keep the entire transaction lifecycle inside the feed, conversion rates multiply drastically.

## 2. Introduce "Inline Transactions" (The Twitter Shop Card)
We need a custom, high-conversion post card format: **The In-Feed Transaction Card**. 

Instead of showing a link preview card, the product designer should build an interactive transaction block directly within the tweet. Powered by Apple Pay, Google Pay, or integrated Web3 wallets, users can purchase ebooks, newsletter subscriptions, or tickets with a simple, secure double-click of their power button—**never leaving the timeline**.

\`\`\`
+------------------------------------------+
|  Creator’s Tweet (Ebook Announcement)    |
+------------------------------------------+
|  +------------------------------------+  |
|  |  [Book Cover Image Preview]        |  |
|  |  Designing SaaS Dashboards - PDF   |  |
|  |  $15.00                            |  |
|  |                                    |  |
|  |  [ BUY NOW - 1 Click Pay ]         |  |
|  +------------------------------------+  |
+------------------------------------------+
\`\`\`

## 3. Dynamic Sponsor Matching (The Creator Marketplace)
Direct tip jars put the financial burden entirely on the audience. A more sustainable engine is **Sponsorship**. 

Twitter could build a native, automated sponsor match engine. Brands submit budget pools and specify target audience metrics (e.g., "Software Engineers with 10k+ followers who tweet about TypeScript"). Creators can opt-in to have automated, beautifully designed sponsor banners appended to their high-performing threads. This aligns incentives: brand gains authentic reach, creator gets paid directly for impressions, and users get free, high-value content.

## 4. Federated Context Subscriptions
Instead of paywalling a creator's entire profile, Twitter should enable **federated contextual lists**. 
Creators can curate exclusive, high-value interest lists (e.g., "Weekly Design System Deep-Dives" or "Direct Seed Deal-flows") and charge a small micro-fee. Users can selectively subscribe to these high-value lists directly within their main home page timeline, creating a highly customized, premium reading feed without having to dig through standalone newsletters.

---

### Conclusion
True monetization isn’t about adding a tip icon next to a biography. It’s about building transaction primitives directly into the core conversational feed. By decreasing checkout friction to zero-clicks and automating sponsorship matching, Twitter could turn from an attention-broker into the most valuable value-broker on the internet.
`
  },
  {
    slug: "onboarding-in-ai-products-breaking",
    id: "onboarding", // legacy compatibility
    title: "Onboarding in AI Products is Breaking",
    tags: ["PRODUCT DESIGN", "AI", "UX"],
    date: "April 2026",
    readTime: 5,
    content: `
# Onboarding in AI Products is Breaking

Pick almost any modern AI-powered application shipped over the last two years, sign up, and you are greeted by the exact same visual layout: **The Infinite Empty Chatbox**.

While this minimalist interface works well for advanced practitioners who know exactly what prompts to write, it fails the vast majority of normal users. The blank input field creates a massive "cognitive cold start" problem. The user is left wondering: *What on earth am I supposed to ask this thing?*

Let's discuss why current AI onboarding is broken and how we can design interfaces that bridge the gap from curiosity to productive utility.

---

## 1. The Fallacy of "The Infinite Canvas"
The empty text box is highly customizable, which designers love. It implies the product can do literally anything! But in product design, **limitless freedom is a source of user anxiety**. 

When users don't know the boundaries of what a system can accomplish:
- They write low-quality prompts.
- They get mediocre, generic outputs.
- They conclude the AI tool is useless.
- They churn.

To fix this, we must replace the open-ended text box with **contextual scaffolding**.

## 2. Progressive Prompt Disclosure
Instead of demanding the user write their first prompt from scratch, we should offer highly targeted, progressive alternatives:
1. **Persona Selection**: Ask the user's role on step one (e.g., "I am a Product Manager", "I am an English Teacher").
2. **Preset Templates**: Instantly populate the screen with three hyper-adapted prompt cards (e.g., "Draft a feature PRD" or "Write a homework rubric").
3. **Contextual Variables**: Let users fill in clear placeholders in a prompt structure rather than typing prose (e.g., "Generate a weekly meal plan focusing on [X] calories and avoiding [Y]").

## 3. Designing Collaborative Workspaces
An interface that only supports sending messages back and forth is fundamentally a poor environment for creation. If a user asks an AI to draft an article, they shouldn't have to copy-paste the output back and forth. 

We need to shift our UI paradigm from **Chatbots** to **Collaborative Workspaces**. Split-screen layouts (like Claude's Artifacts or Notion's inline AI) are the future. The output document should reside on its own permanent workspace pane, allowing the user to select specific paragraphs and tell the AI: "refine this paragraph," "make this tone more authoritative," or "add bullet points here."

---

### Conclusion
As product designers, our job is not to build a generic wrapper over an API. Our job is to design the boundaries of user control. If onboarding in AI continues to rely on empty text inputs, adoption will plateau. By introducing progressive disclosure, guided template cards, and side-by-side editing spaces, we can help everyday people harness the true magic of artificial intelligence.
`
  },
  {
    slug: "gaming-industry-ai-before-hype",
    id: "gaming", // legacy compatibility
    title: "The Gaming Industry Had AI Before the Hype. So Why Does It Feel Quiet Now?",
    tags: ["AI", "GAMING"],
    date: "March 2026",
    readTime: 6,
    content: `
# The Gaming Industry Had AI Before the Hype

If you ask a tech investor today what "AI" is, they will describe Large Language Models, generative image diffusers, and transformer blocks. But if you asked a game developer in 2005, they’d describe finite state machines, NavMeshes, and pathfinding heuristics. Game developers were using AI to build deep, responsive, simulated worlds decades before the tech industry branded it "AI."

Yet, as generative AI has exploded across every tech sector over the past few years, the gaming industry is curiously quiet. We aren't seeing AAA blockbusters driven by live, generative-dialogue NPCs. Why this hesitation?

---

## 1. The Collision of Determinism vs. Chaos
The core requirement of game design is **Determinism**.
To create a fun, balanced game, designers must have strict control over what a player experiences. If a boss fight is too hard, they tweak numbers. If a quest-giving NPC says something offensive, they edit the script.

Generative AI models are chaotic and unpredictable. If an NPC in Skyrim is driven by a live LLM:
- It might hallucinate information, giving players a quest that does not exist.
- It might break the suspension of disbelief by referring to real-world politics.
- It creates high latency, breaking the fluid real-time rendering loop.

For game designers, **controlled simulation is always better than chaotic generation**.

## 2. Latency and Hardware Budgets
Modern AAA games run at 60 or 120 frames per second. Every millisecond of the hardware budget is fiercely contested between rendering engine loops, physics, and traditional sound assets.

Running a live LLM locally on a console is extraordinarily expensive. It would consume valuable GPU/CPU resource, dropping framework rates. Operating it in the cloud solves the local issue but introduces notable latency—waiting 1.5 seconds for a non-player character to respond to a voice command kills the immersion.

## 3. Where AI is Actually Winning: Developer Tooling
While generative AI in consumer gameplay is quiet, behind the scenes, it has completely transformed the pipelines:
- **Procedural Generation**: Games like *No Man's Sky* or *Minecraft* have always used rule-based math to generate infinite terrains. Modern neural networks can now generate high-resolution dirt, rock, and flora textures in seconds, cutting asset creation cycles in half.
- **Audio & Translation**: Game localisations are massive, with hundreds of thousands of voiced lines. Generative voice models allow studios to rapidly prototype dialogue and expand accessibility.

---

### Conclusion
Will we ever see fully generative game worlds? Yes, but only when we design game rules that embrace chaos. The future isn't about fitting an open-ended conversational bot into a structured narrative. The future lay in building procedurally simulated worlds where generative systems can run wild within safely designed boundaries.
`
  }
];

export const sideQuests: SideQuest[] = [
  {
    slug: "techeventghana",
    id: "techeventghana", // legacy compatibility
    title: "TechEventGhana",
    description: "Built a community-driven platform for discovering meaningful design and tech events in Ghana.",
    thumbnail: "techeventghana",
    tags: ["TECHEVENTGHANA", "AI-ASSISTED"],
    overview: "Finding design workshops, software dev meetups, or product conferences in Ghana was always a scattered experience, often relying on word of mouth or private WhatsApp groups. I built TechEventGhana to serve as a unified, beautifully organized central directory for the community.",
    impact: [
      { value: "40+", label: "Events Logged" },
      { value: "500+", label: "Monthly Actives" },
      { value: "2.5x", label: "Discovery Rate" }
    ],
    websiteUrl: "https://www.techeventghana.com/"
  },
  {
    slug: "ghana-will-work",
    id: "gww", // legacy compatibility
    title: "Ghana Will Work",
    description: "Created an awareness initiative to spark dialogue on how Ghana's government spending could be better invested to improve the economy.",
    thumbnail: "ghana_will_work",
    tags: ["GHANA-WILL-WORK", "AI-ASSISTED"],
    overview: "Ghana Will Work is a civic visualization project that analyzes public government budget data. By translating dense, bureaucratic financial reports into high-contrast interactive bar charts, the site raises public awareness and sparks healthy national dialogue around tax allocations and national development.",
    impact: [
      { value: "15k+", label: "Page Views" },
      { value: "20+", label: "Press Mentions" },
      { value: "88%", label: "UX Clarity Score" }
    ],
    websiteUrl: "https://ghana-will-work.vercel.app/"
  }
];

export const initiatives: Initiative[] = [
  {
    slug: "boldeshift",
    id: "boldeshift", // legacy compatibility
    title: "BoldeShift",
    description: "Created an invite-only community where creatives, technologists, and changemakers collaborate to push boundaries and drive bold impact.",
    thumbnail: "boldeshift",
    tags: ["BOLDESHIFT", "COMMUNITY"],
    overview: "BoldeShift is a curated, tight-knit collective of highly skilled designers, engineers, and brand strategists in Ghana. We noticed that local talent often worked in silos, so we established an invite-only masterminds ecosystem to share resources and collaborate on bold, high-impact civic projects.",
    impact: [
      { value: "30+", label: "Active Members" },
      { value: "4", label: "Shipped Projects" },
      { value: "100%", label: "Talent Retention" }
    ],
    websiteUrl: "https://www.boldeshift.com"
  },
  {
    slug: "mentorship",
    id: "mentorship", // legacy compatibility
    title: "Mentorship Program",
    description: "Mentored 10 designers through a 3-month program, dedicating 3,000+ minutes to teaching product design fundamentals and equipping them with practical skills to thrive in real-world roles.",
    thumbnail: "mentorship_program",
    tags: ["MENTORSHIP", "PRODUCT DESIGN"],
    overview: "To bridge the gap between design theory and industry-grade product execution, I designed a comprehensive 12-week design mentorship curriculum. Through 1-on-1 portfolio reviews, heuristic tear-downs, and client pitching simulations, I guided 10 selected students into career readiness.",
    impact: [
      { value: "10", label: "Graduated Mentees" },
      { value: "3,000+", label: "Minutes of Mock Reviews" },
      { value: "70%", label: "Junior Placements" }
    ],
    websiteUrl: "https://adplist.org/mentors/jeffrey-de-graft-hinson"
  },
  {
    slug: "thedsgnjunkies",
    id: "dsgnjunkies", // legacy compatibility (both thedsgnjunkies and dsgnjunkies)
    title: "theDsgnJunkies",
    description: "Co-founded a thriving 350+ member design community dedicated to upskilling African talent and providing the tools needed to succeed on the global stage.",
    thumbnail: "thedsgnjunkies",
    tags: ["THEDSGNJUNKIES", "COMMUNITY"],
    overview: "Co-founded in 2021 as a weekly design podcast, theDsgnJunkies has expanded into a massive community of over 350 active participants. We focus on bridging educational gaps for African designers, hosting regular Figma Masterclasses, portfolio roast streams, and publishing free localized learning materials.",
    impact: [
      { value: "350+", label: "Community Members" },
      { value: "12k+", label: "Social Reach" },
      { value: "50+", label: "Free Resources" }
    ],
    websiteUrl: "https://thedsgnjunkies.com"
  },
  {
    slug: "fidcon",
    id: "fidcon", // legacy compatibility
    title: "FiDCon",
    description: "Organized a premier design conference, featuring insightful talks, hands-on workshops, and access to quality networking opportunities.",
    thumbnail: "fidcon_conference",
    tags: ["FIDCON", "EVENT"],
    overview: "Under the umbrella of theDsgnJunkies, we curated and organized FiDCon (Future in Design Conference). Featuring 12 industry speakers, live design battles, interactive tech workshops, and dedicated networking hubs, it was praised as one of the most practical and visually stunning design events in West Africa.",
    impact: [
      { value: "450+", label: "Live Attendees" },
      { value: "12", label: "Guest Keynotes" },
      { value: "96%", label: "Rating Satisfaction" }
    ],
    websiteUrl: "https://thedsgnjunkies.com/fidcon"
  }
];

// For backward compatibility with imports using specific variable names
export const projectsData = projects;
export const blogPostsData = blogPosts;
export const sideQuestsData = sideQuests;
export const initiativesData = initiatives;
