// Project content, ported from the live site (ifeoluwaajetomobi.xyz).
// Only material that is already public there is used. NDA-restricted work stays out.

export type Img = { src: string; w: number; h: number; alt: string; caption?: string };

export type Group = { heading: string; items: string[] };

export type Section = {
  title: string;
  lead?: string;
  body?: string[];
  /** Rendered as speech-bubble quotes */
  quotes?: Group[];
  /** Rendered as bullet columns */
  lists?: Group[];
  /** Rendered as option / version cards */
  options?: { label: string; title: string; text: string; chosen?: boolean }[];
  images?: Img[];
  nda?: string;
};

export type CaseStudy = {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  intro: string;
  years: string;
  roles: string[];
  tags: string[];
  cover: Img;
  tint: string;
  nda?: boolean;
  links?: { label: string; href: string }[];
  meta: { label: string; items: string[] }[];
  challenge: string;
  solution: string;
  result: string;
  stats?: { value: string; label: string }[];
  sections: Section[];
  learned: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "digiit-fundit",
    name: "Digiit by FUNDiT Finance",
    headline: "Grew monthly lending from ₦20M to ₦100M+",
    summary:
      "Designed customer, HR and back-office portals from concept to launch, cutting support volume and scaling turnover past ₦100M a month.",
    intro:
      "How I designed Digiit: a self-service payroll loan dashboard that lets employees check balances and repayments without calling the office.",
    years: "2024 – 2026",
    roles: ["Lead Product Designer"],
    tags: ["Fintech", "B2B & B2C"],
    cover: { src: "/projects/uiux/fundit-loan-interface-v2.png", w: 1920, h: 1440, alt: "Digiit loan dashboard interface" },
    tint: "#EEF3EC",
    nda: true,
    links: [{ label: "Moodboard on Figma", href: "https://www.figma.com/board/jQ8kD5gZKU6PWnFLPZ8vRf/FUNDIT-Digiit?node-id=0-1" }],
    meta: [
      { label: "Deliverables", items: ["Product design", "Design system", "Prototype"] },
      { label: "Timeline", items: ["2024 to 2026"] },
      { label: "What I did", items: ["Research", "UX & UI design", "Validation"] },
      { label: "Team", items: ["1 lead developer", "2 engineers", "1 ops lead"] },
    ],
    challenge:
      "I joined FUNDiT Finance as its first product designer, to digitalise the company's 8 finance products, starting with Digiit, its corporate staff loan. Employees of partner companies on payroll loans had to call customer support each time they needed help, HR teams had no dashboard to manage their staff's loans, and the operations team struggled to get important data.",
    solution:
      "As lead product designer, I designed the vital interfaces the three sets of users needed (employees, HR and FUNDiT staff) within my first month, so we could roll them out without delay. Further improvements followed over the next 18 months, and monthly lending grew from ₦20M to over ₦100M in that time.",
    result: "Self-service took pressure off support, and a small view became a sales tool.",
    stats: [
      { value: "₦20M → ₦100M+", label: "Monthly lending, 18 months after launch" },
      { value: "40 → 5", label: "Daily support messages, on average" },
      { value: "2,500+", label: "Applications completed online" },
    ],
    sections: [
      {
        title: "Who, why, and what",
        lead: "Before adding features, I found out who used Digiit and what they kept asking for.",
        body: [
          "I started with FUNDiT's operations team, who worked in the MVP every day. Then I pulled the questions customer support heard most often. Most calls asked for information the system already had.",
        ],
        quotes: [
          {
            heading: "Employees, via support",
            items: ["When is my next repayment due?", "How much do I still owe?", "How much more can I borrow?", "Why was this amount deducted from my salary?"],
          },
          {
            heading: "Company HR",
            items: ["Which of my staff have active loans?", "Is this person eligible?", "Was this month's deduction taken?", "Which loan requests are waiting for my approval?"],
          },
          {
            heading: "FUNDiT operations",
            items: ["Who is behind on payments right now?", "Which companies carry the most risk?", "How much did we disburse this month?", "What's our total outstanding balance?"],
          },
        ],
        images: [{ src: "/projects/uiux/sketches/fundit-empathy-map.svg", w: 1000, h: 760, alt: "Empathy map", caption: "Who uses it, and what was missing." }],
      },
      {
        title: "Structure and flows",
        lead: "One data model underneath, a separate home screen for each user on top.",
        body: [
          "All three dashboards read the same loan records, so numbers never disagree. Most users weren't tech-savvy, so I chose a guided journey over extra features.",
        ],
        images: [
          { src: "/projects/uiux/fundit/employee-home.jpg", w: 2880, h: 2102, alt: "Employee home dashboard", caption: "Employee home: what they owe, the next repayment date and how much more they can borrow." },
          { src: "/projects/uiux/fundit/hr-home.jpg", w: 2880, h: 2910, alt: "Company HR home dashboard", caption: "HR home: approve staff eligibility and track payroll deductions in one place. Designed from scratch." },
        ],
        options: [
          { label: "Layout V1", title: "Every product one click away", text: "Easy to jump to any product, but too little room left for the tables to show the important data." },
          { label: "Layout V2", title: "Top menu, each product as a workspace", text: "Top menus on a light brand gradient, each product its own workspace." },
          { label: "Layout V3 · Final", title: "Shared components, a home screen per role", text: "Cleaner and easier to navigate, and each person sees only what they act on.", chosen: true },
        ],
        nda: "Sitemap, user flows and further interfaces are under NDA.",
      },
      {
        title: "Design system & validation",
        body: [
          "With one month to design all three dashboards, I started from the free Untitled UI design system and adapted it for Digiit: dense financial tables, status pills and a green, amber and red loan-health language. I'm now building a global design system for all of FUNDiT's products.",
          "Before rollout, we presented the final dashboards live to the operations team lead. Their feedback became the next feature requests: auditing data and reconciling it with our core banking system.",
        ],
        images: [{ src: "/projects/uiux/fundit/single-company-v2.jpg", w: 5760, h: 6124, alt: "Company loans view", caption: "The shipped company loans view." }],
      },
    ],
    learned: [
      "Support messages and tickets are research a company already owns. They showed what people needed faster than direct customer interviews.",
    ],
  },
  {
    slug: "fundit-public-sector",
    name: "FUNDiT Public Sector",
    headline: "Replaced Excel approvals with a self-serve loan product",
    summary:
      "Designed self-service loan tracking for public-sector workers alongside internal verification workflows to eliminate manual approvals.",
    intro:
      "How I designed FUNDiT Public Sector: a self-serve loan dashboard for civil servants, with one review queue that replaced Excel for the team behind it.",
    years: "2025",
    roles: ["Lead Product Designer"],
    tags: ["Fintech", "Public Sector"],
    cover: { src: "/projects/uiux/fundit-public-sector-ui.png", w: 1920, h: 1440, alt: "FUNDiT Public Sector dashboard" },
    tint: "#ECEFF6",
    nda: true,
    links: [{ label: "Moodboard on Figma", href: "https://www.figma.com/board/jQ8kD5gZKU6PWnFLPZ8vRf/FUNDIT-Digiit?node-id=0-1" }],
    meta: [
      { label: "Deliverables", items: ["Product design", "Workflow mapping", "Prototype"] },
      { label: "Timeline", items: ["2026"] },
      { label: "What I did", items: ["Research", "UX & UI design", "Design system"] },
      { label: "Worked with", items: ["2 software engineers", "4 operations team members"] },
    ],
    challenge:
      "Public-sector employees couldn't apply for a loan or check what they owed without calling sales or support. Inside FUNDiT, staff tracked every loan in Excel and passed approvals by hand from office to office.",
    solution:
      "With no MVP to start from, I designed two connected dashboards: a self-serve one where employees apply, check balances and see their eligibility, and a review queue that replaced Excel for FUNDiT's staff. Both reuse Digiit's design language, so they feel like one platform family.",
    result: "Employees serve themselves, and approvals left Excel.",
    sections: [
      {
        title: "Who, why, and what",
        lead: "This was a new product, not a redesign. I started by learning how public-sector lending actually works.",
        body: [
          "I ran discovery sessions with the public-sector sales team and the operations team. Eligibility rules, verification steps and the approval chain were nothing like Digiit's corporate lending, so I mapped the whole workflow before drawing a screen.",
        ],
        quotes: [
          { heading: "Employees, via sales", items: ["Can I get a loan?", "How much do I qualify for?", "Where is my application now?"] },
          { heading: "FUNDiT operations", items: ["Which office has this file?", "Who still needs to approve this?", "Is this the latest Excel sheet?"] },
          { heading: "Sales team", items: ["How do I onboard this employee faster?", "What documents do they need?", "Why is this application stuck?"] },
        ],
        images: [{ src: "/projects/uiux/sketches/fundit-public-sector-empathy-map.svg", w: 760, h: 760, alt: "Empathy map", caption: "Who uses it, and what was missing." }],
      },
      {
        title: "Two dashboards, one workflow",
        lead: "Different lending rules meant a separate product, built on the same visual language as Digiit.",
        body: [
          "Every screen on the employee side feeds a step in the staff review queue, so I designed both sides together and could see exactly where one handed off to the other.",
        ],
        images: [
          { src: "/projects/uiux/fundit-public/employee-dashboard.jpg", w: 2880, h: 2060, alt: "Employee dashboard", caption: "Employee dashboard: apply, check balances and see how much more they qualify for." },
          { src: "/projects/uiux/fundit-public/account-officer.jpg", w: 2880, h: 1734, alt: "Account officer dashboard", caption: "Account officer dashboard: manage clients' loans, from new applications to repayments." },
          { src: "/projects/uiux/fundit-public/management.jpg", w: 2880, h: 2482, alt: "Management dashboard", caption: "Management dashboard: loans, repayments, defaults, and the top account officers and ministries." },
        ],
        nda: "Other UIs are under NDA.",
      },
      {
        title: "Design decisions",
        lead: "Reuse what works, and design new only where the lending model differs.",
        lists: [
          {
            heading: "Design system",
            items: [
              "Reused Digiit's component library (cards, status pills, data tables), so staff move between products without relearning anything.",
              "Extended the status colours to cover every approval stage, so staff see where a request sits without opening a spreadsheet.",
              "Added a guided onboarding step for the sales team to convert interested employees faster.",
            ],
          },
          {
            heading: "What changed",
            items: [
              "Employees apply for and manage loans without calling sales or support.",
              "Staff work from one dashboard instead of Excel sheets.",
              "Approvals no longer travel by hand from office to office.",
              "Sales onboards new employees faster.",
            ],
          },
        ],
      },
    ],
    learned: [
      "A lending product can sometimes be mostly about permissions and approval logic, not just visual design.",
      "Designing both sides of a workflow, starting with the customers' needs, keeps the flow in sync, because you can see exactly where one screen feeds the other's queue.",
    ],
  },
  {
    slug: "buildstudio-ng",
    name: "BuildStudio NG",
    headline: "Designed & shipped an API directory with AI",
    summary:
      "Designed and built a curated API directory that cuts the time Nigerian founders and developers spend finding the right API.",
    intro:
      "How I designed & developed BuildStudio NG: a curated API directory that cuts the time Nigerian founders and developers spend finding the right API.",
    years: "2026",
    roles: ["Product Designer & Builder"],
    tags: ["Developer Tools", "Built with AI"],
    cover: { src: "/projects/uiux/buildstudio-ng-hero.jpg", w: 1920, h: 1200, alt: "BuildStudio NG homepage" },
    tint: "#E9E6F7",
    links: [{ label: "Visit live product", href: "https://www.buildstudio.com.ng/" }],
    meta: [
      { label: "Deliverables", items: ["Live website", "Curated API data", "SEO content"] },
      { label: "What I did", items: ["Research", "UX & UI design", "Development with AI"] },
      { label: "Built with", items: ["Antigravity", "Claude Code", "Next.js"] },
    ],
    challenge:
      "Anyone building in Nigeria asks the same questions: which payment gateway, which KYC provider, which SMS API actually works here, and what will it cost? The answers were scattered across provider sites and social media, and global directories barely cover local providers. Often, a founder had to book a meeting with a provider just to find out whether its API would work for them.",
    solution:
      "I designed and built BuildStudio NG, a category-first directory of APIs and builder tools for Nigerian developers and founders. It helps them discover the APIs they need and see all the details about a provider without booking a meeting first.",
    result: "Live, and growing one category at a time.",
    stats: [
      { value: "1,023+", label: "APIs listed" },
      { value: "2.62K+", label: "Monthly users" },
      { value: "5K+", label: "Page views" },
      { value: "200+", label: "Sign-ups" },
    ],
    sections: [
      {
        title: "User personas",
        lead: "Two people decide which API a project uses: the founder choosing what to pay for, and the developer who has to make it work.",
        lists: [
          {
            heading: "The founder",
            items: [
              "Early-stage, building for Nigerian users, often non-technical",
              "Needs clear pricing, cheaper alternatives and a quick way to compare",
              "Pricing is hidden or “on request”, so finding out means booking meetings",
            ],
          },
          {
            heading: "The developer",
            items: [
              "Integrating APIs into a client or company product",
              "Needs auth method, rate limits, sandbox access, regions and docs",
              "Docs are scattered, local providers rank poorly, AI answers are out of date",
            ],
          },
        ],
        quotes: [
          { heading: "Founders ask", items: ["Which payment gateway works best here?", "What will this API cost us?", "Is there a cheaper alternative?"] },
          { heading: "Developers ask", items: ["Which KYC provider can verify BVN?", "Which SMS API actually delivers?", "Where are the docs?"] },
        ],
      },
      {
        title: "Building with AI",
        lead: "The layout went through three versions before it shipped.",
        options: [
          { label: "Version 1 · Dropped", title: "Landing page with search and category tabs", text: "Dropped once I saw how many API categories there would be: far too many for a row of tabs." },
          { label: "Version 2 · Replaced", title: "Left sidebar, two providers per row", text: "Handled the long category list, but left no room for anything else." },
          { label: "Version 3 · Shipped", title: "One provider per row, with ad banners", text: "Restructured to one provider per row, with banners on the right and between listings so the site can earn.", chosen: true },
        ],
        body: [
          "I designed and shipped in the same sitting. Antigravity and Claude Code were my build partners: they let me take an idea from sketch to live feature in days instead of weeks, and spend my time on structure and content rather than boilerplate.",
          "Stack: Next.js for the site and its SEO pages, Redis for caching, Neon Postgres for the listings, PostHog for analytics, Vercel for hosting, the Gemini API for the AI API Matcher, and Grok and Claude Opus for curating the API data.",
        ],
        images: [
          { src: "/projects/uiux/buildstudio/screen-home.jpg", w: 1920, h: 1200, alt: "BuildStudio homepage", caption: "Homepage: every category in the left sidebar, one provider per row." },
          { src: "/projects/uiux/buildstudio/screen-api-detail.jpg", w: 1920, h: 1200, alt: "API detail page", caption: "API detail: highlights, auth, rate limits, sandbox, regions and alternatives." },
          { src: "/projects/uiux/buildstudio/screen-ai-listing.jpg", w: 1920, h: 1200, alt: "Category listing", caption: "A programmatic SEO page for every category." },
        ],
      },
      {
        title: "Beyond the directory",
        lead: "Once the directory was useful on its own, I added five tools around it.",
        images: [
          { src: "/projects/uiux/buildstudio/screen-ai-matcher.jpg", w: 1920, h: 1200, alt: "AI API Matcher", caption: "AI API Matcher: describe what you're building and get the exact APIs you need." },
          { src: "/projects/uiux/buildstudio/screen-hosting.jpg", w: 1920, h: 1200, alt: "Hosting comparison", caption: "Hosting comparison: intro and renewal prices in one table." },
          { src: "/projects/uiux/buildstudio/screen-idea-parlour.jpg", w: 1920, h: 1200, alt: "Idea Parlour", caption: "Idea Parlour: 400+ startup and app ideas for Nigeria." },
          { src: "/projects/uiux/buildstudio/screen-clone-ideas.jpg", w: 1920, h: 1200, alt: "Clone Ideas", caption: "Clone Ideas: blueprints for cloning popular African startups." },
        ],
      },
    ],
    learned: [
      "Caching matters more than I thought. Overnight after launch, the site went over its free tiers and shut down. I traced the problem, and caching was the answer.",
      "Put a feedback channel on every product. A simple form brought in requests from real users, which led to webhook details under each provider, marketing sites and more APIs.",
    ],
  },
  {
    slug: "sidebar-notepads",
    name: "Sidebar Notepads",
    headline: "Built & published a Chrome extension for instant notes",
    summary:
      "Designed for zero-latency capture so researchers and developers never lose context or tab focus when taking notes.",
    intro:
      "How I designed & built Sidebar Notepads: a Chrome extension that keeps your notes beside the page you're reading. Free with no sign-up, with a Pro plan for those who want more.",
    years: "2024",
    roles: ["Founder", "Product Designer"],
    tags: ["Chrome Extension"],
    cover: { src: "/projects/uiux/sidebar-notepads.jpg", w: 2400, h: 1500, alt: "Sidebar Notepads extension" },
    tint: "#F1F5E6",
    links: [{ label: "Chrome Web Store", href: "https://chromewebstore.google.com/detail/sidebar-notepads-pro/kfmdhphdeiclomoaepkfohdodfeaaded" }],
    meta: [
      { label: "Deliverables", items: ["Chrome extension", "Free & Pro plans", "Web Store listing"] },
      { label: "What I did", items: ["Research", "UX & UI design", "Development", "Publishing"] },
      { label: "Built with", items: ["Chrome Side Panel API", "Manifest V3", "Google Drive API"] },
    ],
    challenge:
      "I couldn't find an easy-to-use notepad that lives right in my browser, for jotting down details while researching. Most extensions meant switching to another app or tab, or the UI just wasn't friendly.",
    solution:
      "So I built the notepad I'd love to use daily: a Chrome extension that lives in the browser sidebar. Open it, type, and your notes are saved locally. The free version needs no account; Pro adds Google Drive sync, voice-to-text and more.",
    result: "Published on the Chrome Web Store as Sidebar Notepads PRO.",
    stats: [
      { value: "56", label: "Users on the Chrome Web Store" },
      { value: "4.8 / 5", label: "Average rating" },
      { value: "v1.0.2", label: "Current version" },
    ],
    sections: [
      {
        title: "The research",
        lead: "I reviewed the popular note extensions and noted where each one got in the way.",
        lists: [
          { heading: "Switching", items: ["A separate notes app breaks your reading flow", "A new tab pulls you away from the page"] },
          { heading: "Sign-up", items: ["Most extensions ask for an account first", "Cloud sync before the first note"] },
          { heading: "Popups", items: ["Close as soon as you click the page", "Take your half-written note with them"] },
        ],
      },
      {
        title: "Design decisions",
        lead: "Less effort than opening a sticky note.",
        body: [
          "Local storage is the default, so anyone can start writing immediately. Sign-up only comes in when someone wants Pro: they sign in with Google and upgrade to unlock Drive sync and voice-to-text.",
        ],
        lists: [
          { heading: "Free", items: ["Unlimited notes", "Markdown, code and math preview", "Search across notes", "Light and dark mode"] },
          { heading: "Pro", items: ["Google Drive sync and backup", "Voice-to-text dictation", "$4/month, $15/year or $24 lifetime"] },
        ],
      },
      {
        title: "How it works",
        lead: "Open, type, done.",
        images: [
          { src: "/projects/side/sidebar-notepads-list.jpg", w: 2400, h: 1500, alt: "Notes list", caption: "Notes list with search at the top. Drag to reorder, tap to open." },
          { src: "/projects/side/sidebar-notepads-editor.jpg", w: 2400, h: 1500, alt: "Editor", caption: "Markdown editor with a toolbar and voice input. Notes save as you type." },
          { src: "/projects/side/sidebar-notepads-preview.jpg", w: 2400, h: 1500, alt: "Preview", caption: "Preview mode with headings, lists and code." },
          { src: "/projects/side/sidebar-notepads-dark-preview.jpg", w: 2400, h: 1500, alt: "Dark mode", caption: "Dark mode, with the same lime accent." },
          { src: "/projects/side/sidebar-notepads-settings.jpg", w: 2400, h: 1500, alt: "Pro plan settings", caption: "Free vs Pro, with monthly, yearly and lifetime pricing." },
        ],
      },
    ],
    learned: [
      "How easy it is to vibe code a Chrome extension and get it listed, and how hard it is to set up payment integration for one.",
      "Keep up with Google's policies. The extension was taken down once; I fixed it to meet each requirement, resubmitted, and keep it updated as the rules change.",
    ],
  },
  {
    slug: "schoolx",
    name: "SchoolX",
    headline: "Designed a school management web app for admins and teachers",
    summary: "One place for school admins and class teachers to run teachers, students, classes and grades.",
    intro:
      "How I designed SchoolX: a school management web app that gives administrators and class teachers one place to run teachers, students, classes and grades.",
    years: "2023",
    roles: ["Product Designer"],
    tags: ["EdTech", "Web App"],
    cover: { src: "/projects/uiux/schoolx-hero2.jpg", w: 1920, h: 1200, alt: "SchoolX teacher dashboard" },
    tint: "#F6EEE6",
    links: [
      {
        label: "View Figma prototype",
        href: "https://www.figma.com/proto/4ig0D1w6zUJpXKC6rloGTB/SchoolX-Project-UIUX-DESIGN?node-id=6-2432&t=H4SilzHN45r5MMy3-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=6%3A2432",
      },
    ],
    meta: [
      { label: "Deliverables", items: ["Product design", "Interactive Figma prototype"] },
      { label: "Timeline", items: ["2023 (1 month, 2 weeks)"] },
      { label: "What I did", items: ["Research", "UX & UI design", "Prototyping"] },
    ],
    challenge:
      "I was hired by the founder to design a school management system for schools in Nigeria. Admins juggled teacher records, subjects and student data across disconnected tools, and new admins couldn't learn the system without a manual onboarding session.",
    solution:
      "I designed a web app with two connected interfaces, one for school admins and one for class teachers, built around the actions they take most and a “Things to do” checklist that teaches the system by doing.",
    result: "Delivered as an interactive Figma prototype for client review and handoff.",
    sections: [
      {
        title: "Research",
        lead: "Most school management tools are built for large schools with big budgets.",
        lists: [
          { heading: "Admins", items: ["Teacher records, subjects and student data live in separate tools", "New admins need training before they can do anything"] },
          { heading: "Teachers", items: ["No single place to see a class and each student", "Grading and feedback happen on paper or in spreadsheets"] },
          { heading: "The market", items: ["Tools built for large private schools", "Clunky and overbuilt for small and mid-sized schools"] },
        ],
      },
      {
        title: "Learn by doing",
        lead: "Designed backward from the admin's first week, not the system's full feature set.",
        body: [
          "If a first-time admin couldn't manage a teacher record or assign a subject in their first few minutes, the design had failed. That led to the “Things to do” checklist: new users learn the system by completing real tasks, not reading documentation.",
        ],
        images: [
          { src: "/projects/uiux/schoolx/dashboard.jpg", w: 1440, h: 820, alt: "Dashboard", caption: "Dashboard: the week's schedule and notifications, with the “Things to do” checklist." },
          { src: "/projects/uiux/schoolx/onboarding.jpg", w: 1600, h: 1085, alt: "Onboarding", caption: "New schools set up their account step by step." },
          { src: "/projects/uiux/schoolx/students.jpg", w: 1440, h: 818, alt: "Class list", caption: "Class list: every student with their average, role and status." },
          { src: "/projects/uiux/schoolx/student-profile.jpg", w: 1440, h: 818, alt: "Student profile", caption: "Student profile and ID card in one view." },
          { src: "/projects/uiux/schoolx/assessments.jpg", w: 1440, h: 818, alt: "Assessments", caption: "Term grade reports and assessment results." },
          { src: "/projects/uiux/schoolx/no-class.jpg", w: 1440, h: 818, alt: "Empty state", caption: "Empty states explain what will appear, and why it's empty." },
        ],
      },
    ],
    learned: [
      "Listening to how users actually work, and documenting their workflow when there was no existing software to learn from, went a long way.",
    ],
  },
  {
    slug: "classroomio",
    name: "Classroomio",
    headline: "Redesigned the course-creator dashboard for an open-source LMS",
    summary: "Rebuilt around a clear module and lesson hierarchy so creators can build courses without losing track of structure.",
    intro:
      "How I redesigned the course-creator dashboard for Classroomio, an open-source learning platform, so creators can build and manage courses without losing track of structure.",
    years: "2023",
    roles: ["Product Designer"],
    tags: ["EdTech", "Dashboard"],
    cover: { src: "/projects/uiux/classroomio-hero.jpg", w: 1920, h: 1200, alt: "Classroomio course editor" },
    tint: "#E7EEF6",
    links: [{ label: "View on Figma", href: "https://www.figma.com/design/wYJ1yA6QDmFvU9bKr6j92F/Classroomio-Dashboard-LMS-COURSE?node-id=4-18&p=f&t=vISAnBaQBlAI5ZFG-0" }],
    meta: [
      { label: "Deliverables", items: ["Dashboard redesign", "UI screens"] },
      { label: "Timeline", items: ["2 days"] },
      { label: "What I did", items: ["UX audit", "Information architecture", "UI design"] },
    ],
    challenge:
      "A design challenge on X for Classroomio: design a dashboard where course creators can manage modules, lessons and content types without losing track of structure as a course grows.",
    solution:
      "I rebuilt the course-creator dashboard around a clear module and lesson hierarchy and the tasks creators repeat most, without touching the underlying features.",
    result: "Placed joint 1st runner-up in the challenge.",
    sections: [
      {
        title: "Where creators got lost",
        lists: [
          { heading: "Structure", items: ["Modules and lessons read as a flat list", "Hard to see where a lesson sits in the course"] },
          { heading: "Flow", items: ["Common tasks buried in a visually flat layout", "Adding content took more steps than it should"] },
          { heading: "Comparison", items: ["Teachable and Thinkific offer polished creator dashboards", "Classroomio needed the same clarity"] },
        ],
      },
      {
        title: "Hierarchy first",
        lead: "How far can clarity alone go, without adding features?",
        images: [
          { src: "/projects/uiux/classroomio/screen-1.jpg", w: 1600, h: 1024, alt: "Starting a lesson", caption: "A new lesson opens ready to write, with the module structure always visible." },
          { src: "/projects/uiux/classroomio/screen-3.jpg", w: 1600, h: 1285, alt: "Formatting", caption: "A rich-text toolbar for headings, lists, links and code." },
          { src: "/projects/uiux/classroomio/screen-4.jpg", w: 1600, h: 1137, alt: "AI writing help", caption: "An Ask AI option inside the editor to help draft lesson content." },
        ],
      },
    ],
    learned: [
      "Combining human thinking with AI can help course creators produce well-detailed courses that are easy to understand.",
    ],
  },
];

export type SmallProject = {
  name: string;
  year: string;
  blurb: string;
  stack: "UI/UX" | "WordPress" | "Next.js" | "Chrome Extension" | "Product Design";
  image?: string;
  icon?: string;
  category?: string;
  /** Live site, or the Behance/Figma page. Leave out when the site is down. */
  href?: string;
};

export const selectedWork: SmallProject[] = [
  { name: "Kaba", year: "2026", stack: "Next.js", image: "/projects/uiux/kaba-card.jpg", href: "https://kaba-rental.vercel.app/", blurb: "Helps Lagosians find verified homes from licensed agents, with every fee shown upfront." },
  { name: "Xenrad", year: "2025", stack: "UI/UX", image: "/projects/uiux/xenrad-card.jpg", blurb: "A dark-mode diagnostic interface for reviewing high-resolution CT scans." },
  { name: "Citizen Monitor", year: "2026", stack: "UI/UX", image: "/projects/uiux/citizen-monitor-mobile-app.jpg", blurb: "Offline-first mobile app for election observers to report results and incidents in real time." },
  { name: "FUNDiT.com.ng", year: "2025", stack: "UI/UX", image: "/projects/wordpress/fundit-site-mockup.jpg", href: "https://fundit.com.ng/", blurb: "The FUNDiT Finance website, built to drive loan applications and investor partnerships." },
  { name: "Egghub", year: "2025", stack: "UI/UX", image: "/projects/uiux/egghub/egghub-mockup.jpg", href: "https://www.behance.net/gallery/238097225/Egghub-Egg-Subscription-Delivery-Platform", blurb: "A subscription store with weekly or monthly plans, delivery tracking and pausing." },
  { name: "Harmony ABA Centers", year: "2026", stack: "WordPress", image: "/projects/wordpress/harmony-card.jpg", href: "https://www.harmonyabacenters.com/", blurb: "A parent-friendly site with insurance verification and patient intake flows." },
  { name: "RCCG The Citadel", year: "2026", stack: "Next.js", image: "/projects/nextjs/citadel-card.jpg", href: "https://www.rccgthecitadelchurch.co.uk/", blurb: "Weekly teachings, sermons, events, volunteer sign-up and prayer requests." },
  { name: "Mimo Forms", year: "2026", stack: "Next.js", image: "/projects/nextjs/mimoforms-card.jpg", href: "https://mimoforms.com/", blurb: "A homepage built to turn visitors into sign-ups: features, use cases, pricing and FAQ." },
  { name: "BloodSample360", year: "2023", stack: "WordPress", image: "/projects/wordpress/bloodsample360-card.jpg", href: "https://bloodsample360.com/", blurb: "Redesigned booking so patients and clinics can schedule home blood draws." },
  { name: "Cordlo Invoicing", year: "2025", stack: "WordPress", image: "/projects/side/cordlo-card.jpg", href: "https://cordlo.com/", blurb: "Multi-currency quote-to-cash with automated reminders and clean PDFs." },
  { name: "CrimeRecord", year: "2025", stack: "UI/UX", image: "/projects/uiux/crimerecord.png", href: "https://www.behance.net/gallery/224822473/Dashboard-for-State-Security-Service-(SSS)-in-Nigeria", blurb: "A dashboard to visualise crime reports and search records and warrants." },
  { name: "AHII", year: "2023", stack: "UI/UX", image: "/projects/uiux/ahii.png", href: "https://www.behance.net/gallery/189014151/AHII-A-public-health-membership-platform", blurb: "An accessible journal publishing system and certified course directory." },
];

// No href on purpose (checked 30 Nov 2026, sites down): Deliberate Kids (deliberatekids.com.ng),
// Crystal Gold Care (crystalgoldcare.co.uk), Deliberate Christian (deliberatechristian.com),
// Africana Villa (africanavilla.com), Afrikamombraids (afrikamombraids.com).
export const moreWork: SmallProject[] = [
  { name: "Toybox Diversity Lab", year: "2023", stack: "WordPress", category: "Education", icon: "/projects/wordpress/qmutoyboxdiversitylab.png", href: "https://qmutoyboxdiversitylab.com/", blurb: "" },
  { name: "Sea League", year: "2026", stack: "Next.js", category: "Education · USA", icon: "/projects/favicons/sea-league.png", href: "https://beautiful-sea-league-website.vercel.app/", blurb: "" },
  { name: "Shiloh Oak", year: "2026", stack: "WordPress", category: "Healthcare · USA", icon: "/projects/favicons/shiloh-oak.png", href: "https://www.shilohoak.health/", blurb: "" },
  { name: "Radiant Waste", year: "2026", stack: "Next.js", category: "Local Services · USA", icon: "/projects/favicons/radiantrevs.png", href: "https://www.radiantrevs.com/", blurb: "" },
  { name: "Deliberate Kids", year: "2026", stack: "Next.js", category: "Media & Publishing · Nigeria", icon: "/projects/uiux/deliberate-kids-icon.svg", blurb: "" },
  { name: "Crystal Gold Care", year: "2022", stack: "WordPress", category: "Healthcare · UK", icon: "/projects/wordpress/crystalgoldcare.png", blurb: "" },
  { name: "Deliberate Christian", year: "2025", stack: "Next.js", category: "Media & Publishing", icon: "/projects/favicons/deliberate-christian-nextjs.png", blurb: "" },
  { name: "WhatsApp Exporter", year: "2025", stack: "Chrome Extension", category: "Productivity", icon: "/projects/side/whatsapp-exporter.png", blurb: "" },
  { name: "Manifest Bestie", year: "2024", stack: "Product Design", category: "Marketing & Coaching", icon: "/projects/uiux/manifest-bestie.png", href: "https://www.behance.net/gallery/210644443/Sales-funnel-Landing-page-uiux-design", blurb: "" },
  { name: "Ollie & Pheesh", year: "2024", stack: "WordPress", category: "Events · Nigeria", icon: "/projects/favicons/olliegotpheeshed.png", href: "https://olliegotpheeshed.com/", blurb: "" },
  { name: "Africana Villa", year: "2024", stack: "WordPress", category: "Ecommerce & Retail · USA", icon: "/projects/wordpress/africanavilla.png", blurb: "" },
  { name: "Rayspark Solar", year: "2024", stack: "Next.js", category: "Renewable Energy · Nigeria", icon: "/projects/favicons/rayspark-website.png", href: "https://www.rayspark.com.ng/", blurb: "" },
  { name: "Alpine", year: "2023", stack: "Product Design", category: "Government Relations · USA", icon: "/projects/uiux/alpine-website.png", href: "https://www.figma.com/proto/VlScUC2onGAyVrWa8RqLhW/Alpine-Group-Website?node-id=1-2&t=Ea6si2UQScu78i4e-1", blurb: "" },
  { name: "Afrikamombraids", year: "2023", stack: "WordPress", category: "Ecommerce & Retail", icon: "/projects/wordpress/afrikamombraids.png", blurb: "" },
  { name: "Sahara", year: "2022", stack: "Product Design", category: "Food & Logistics", icon: "/projects/uiux/sahara.png", href: "https://www.behance.net/gallery/149606319/Sahara-Multi-vendor-resturant-and-logitic-company", blurb: "" },
  { name: "Liam Health", year: "2022", stack: "WordPress", category: "Healthcare", icon: "/projects/favicons/liamhealth.png", href: "https://liamhealth.com/", blurb: "" },
];

/** Button text for a project's outside link */
export function linkLabel(href: string) {
  if (href.includes("behance.net")) return "View on Behance";
  if (href.includes("figma.com")) return "View on Figma";
  return "Visit live site";
}

export const behance = "https://www.behance.net/ajetomoifeoluw";

// ───────── Best work ─────────
// The top 10, shown in the home-page marquee and at the top of /work.
// Case studies link to their page; the rest jump to their card on /work.

export type Showcase = {
  id: string;
  name: string;
  image: string;
  tint: string;
  tag: string;
  year: string;
  blurb: string;
  /** Set when the project has a full case study */
  caseStudy?: string;
  /** Live site or Behance page, for projects without a case study */
  href?: string;
};

function fromCase(slug: string, tag: string): Showcase {
  const c = caseStudies.find((p) => p.slug === slug)!;
  return { id: slug, name: c.name, image: c.cover.src, tint: c.tint, tag, year: c.years, blurb: c.headline, caseStudy: slug };
}
function fromSmall(name: string, tag: string, tint: string): Showcase {
  const s = selectedWork.find((p) => p.name === name)!;
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return { id, name: s.name, image: s.image!, tint, tag, year: s.year, blurb: s.blurb, href: s.href };
}

export const bestWork: Showcase[] = [
  fromCase("digiit-fundit", "Fintech · Product design"),
  fromSmall("Kaba", "Proptech · Next.js", "#EAF0F7"),
  fromSmall("Xenrad", "Healthtech · UI/UX", "#E6E6EC"),
  fromSmall("Egghub", "E-commerce · UI/UX", "#F7ECE6"),
  fromCase("buildstudio-ng", "Dev tools · Built with AI"),
  fromSmall("FUNDiT.com.ng", "Fintech · Website", "#E7ECF7"),
  fromSmall("Citizen Monitor", "Civic tech · Mobile app", "#E6F0EE"),
  fromSmall("Harmony ABA Centers", "Healthcare · WordPress", "#EAF3F7"),
  fromSmall("Mimo Forms", "SaaS · Next.js", "#EEF0FA"),
  fromCase("schoolx", "EdTech · Web app"),
];

const bestNames = new Set(bestWork.map((p) => p.name));
/** Case studies that aren't already in the top 10 */
export const otherCaseStudies = caseStudies.filter((c) => !bestNames.has(c.name));
/** Selected work that isn't already in the top 10 */
export const otherSelectedWork = selectedWork.filter((p) => !bestNames.has(p.name));
