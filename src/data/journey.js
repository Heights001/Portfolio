// Milestones for the Journey timeline, oldest first.
// Dates come from Daniel and from git history.

export const journey = [
  {
    date: "2023",
    title: "Started the Codetrain software engineering programme",
    text: "HTML, CSS and JavaScript. My first layouts, forms and small interfaces.",
  },
  {
    date: "2024",
    title: "Moved on to React",
    text: "Small React projects (forms, a shopping cart, a calculator) to get comfortable with components and state.",
  },
  {
    date: "Jan 2026",
    title: "First full-stack app: True Trace",
    text: "An AI-image checker built in the Codetrain bootcamp, with a Firebase backend and a third-party detection API.",
  },
  {
    date: "Mar – Jun 2026",
    title: "Python and APIs: RoundUp",
    text: "A susu savings app that I rebuilt with FastAPI, PostgreSQL and Redis. My first serious backend.",
  },
  {
    date: "Jul 2026",
    title: "Codetrain AI Accelerator",
    text: "Started Boafo AI (Culture Currency), going from prompt engineering to RAG to agents. Also started SYSTRAFMG and TrueWipe on the side.",
  },
  {
    date: "Sep 2026",
    title: "Joined the OnRecord team",
    text: "Group 13 with Dickson Kamasah and Lawrence Adagbon, working on financial records for small businesses and then farmers.",
  },
  {
    date: "Oct 2026",
    title: "GSE Digital AI Startup Accelerator",
    text: "Boafo AI was selected for the accelerator, which focused on startup development and applying AI to real problems.",
  },
  {
    date: "Oct – Nov 2026",
    title: "First client site",
    text: "Jesuisjemimaa, a portfolio and catalogue for the artist Jemima Gaisie.",
  },
  {
    date: "Nov 2026",
    title: "MEST Africa AI for SMEs Workshop",
    text: "Earned a participation certificate. Practical uses of AI for small businesses.",
  },
  {
    date: "11 Nov 2026",
    title: "OnRecord at Demo Day",
    text: "Our team presented OnRecord at the Codetrain AI Accelerator Demo Day. I gave the live product demo.",
  },
];

// Employment. org and details stay null until Daniel provides them; the page
// shows only what is confirmed.
export const experience = [
  {
    title: "Dispatch Rider & Office Assistant",
    org: null, // to be confirmed by Daniel
    date: "2022 – present",
    note: "Since 2024, driving has become a larger part of the role.",
    details: null, // responsibilities to be confirmed by Daniel
  },
];

export const education = [
  { title: "Certificate in Software Engineering", org: "Codetrain", date: "2026" },
  { title: "Certificate of Participation, AI for SMEs Workshop", org: "MEST Africa", date: "2026" },
  { title: "WASSCE, Business", org: "Bawjiase Senior High School", date: "2013 – 2016" },
];

export const skills = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Python", "HTML", "CSS", "Shell"] },
  { group: "Frontend", items: ["React", "Vite", "Tailwind CSS", "Astro", "Next.js", "TanStack Query", "React Router", "PWAs", "React Native (Expo)"] },
  { group: "Backend", items: ["FastAPI", "Pydantic", "SQLModel / SQLAlchemy", "Node.js", "Express", "Celery", "REST APIs", "Authentication"] },
  { group: "Data", items: ["PostgreSQL", "SQLite", "Redis", "Alembic", "Firebase", "ChromaDB"] },
  { group: "AI", items: ["RAG", "Embeddings", "Tool calling and agents", "Prompt engineering", "Evals", "Gemini", "OpenRouter", "Ollama"] },
  { group: "Tools and deployment", items: ["Git and GitHub", "GitHub Actions", "Docker", "Vercel", "Render", "Railway", "Cloudflare Pages", "Claude Code"] },
];
