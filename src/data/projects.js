// Project content for the home page cards and the /projects/:slug case studies.
//
// Every statement here comes from the project's own repo (README, STATUS, NOTES,
// DEMO_DAY, PROVENANCE) or from Daniel directly. Fields set to null are unknown:
// the page leaves them out rather than guessing. Fill them in, don't invent them.
//
// status.tone: "live" | "progress" | "prototype" | "neutral"

import cultureCurrencyHome from "../assets/projects/culture-currency-home.jpg";
import onrecordOverview from "../assets/projects/onrecord-overview.jpg";
import onrecordReport from "../assets/projects/onrecord-report.jpg";
import jesuisjemimaaHome from "../assets/projects/jesuisjemimaa-home.jpg";

export const projects = [
  {
    slug: "culture-currency",
    title: "Boafo AI",
    aka: "Culture Currency",
    tagline: "An AI assistant for Ghanaian culture, heritage and travel",
    period: "July 2026 – present",
    status: { label: "Live", tone: "live" },
    featured: true,
    team: null,
    role: "Solo project. Built in the Codetrain AI Accelerator, and selected for the GSE Digital AI Startup Accelerator in October 2026.",
    summary:
      "A chatbot that answers questions about Ghana from a curated knowledge library and shows the sources it used. I built it in layers over eight milestones: a prompted chatbot first, then retrieval (RAG), then an agent that can use tools.",
    problem:
      "A general chatbot answers questions about Ghanaian culture and history from whatever it picked up in training, and you can't check where an answer came from. Boafo answers from a library of written sources and cites them.",
    users:
      "People curious about Ghana: visitors planning a trip, and anyone asking about its history, festivals, food and language. Guests can try the chat; signed-in users keep their conversations.",
    built: [
      "Chat with a defined persona and safety boundaries that remembers the conversation.",
      "Answers grounded in a markdown knowledge library through semantic search, with the sources shown.",
      "Tools it decides to call by itself: currency conversion, a simulated investment-growth projection, and looking up what it knows.",
      "A plan-and-execute agent that chains tools for multi-step questions and shows its full trace.",
      "Streaming replies, suggested follow-up questions, a grounding indicator and thumbs-up/down feedback.",
      "Accounts, per-user conversations, rate-limited sign-in, and a developer dashboard for admins.",
    ],
    architecture: [
      "Ports and adapters: the app talks to the language model, the embedding model and the vector store only through interfaces it owns. Each has a real adapter (Gemini or OpenRouter, fastembed, ChromaDB) and a fake one, so the tests run with no network or API keys.",
      "Every reply is assembled from named parts (behaviour skills, retrieved chunks, tool calls) and recorded in a manifest. The developer dashboard and a side-by-side comparison of the four levels just read that record.",
      "A retrieval eval set measured with Hit@k and MRR, used to check changes to chunking and embeddings.",
      "FastAPI backend on Render with PostgreSQL on Neon and Alembic migrations; React and TypeScript frontend on Vercel.",
    ],
    decisions: [
      "Built each layer from parts instead of pulling in an agent framework, so I understood every step.",
      "Moved from SQLite to PostgreSQL and Alembic after finding that Render wipes its disk on every redeploy, which was deleting conversations.",
      "Switched the main model path to OpenRouter with a fallback model in October 2026. Because of the ports, that touched nothing above the adapter.",
      "Money in the simulated portfolio feature uses exact decimals end to end.",
    ],
    challenges: [
      "After the first deploy, a cold review of the repo found production running with debug tracebacks on, and a local frontend that silently talked to production. Both came from defaults pointing the wrong way.",
      "The site wasn't usable on my phone. Measuring every page at five widths showed only the header overflowed, and also found that direct links to any page except Home returned 404.",
      "Suggested follow-up questions came out addressed to the visitor instead of written in the visitor's voice. I changed how the conversation is passed to the model and checked it on the real model: 3 of 12 bad suggestions before, 0 of 12 after.",
    ],
    learned: [
      "The intelligence is the model's. The engineering is the system around it: swappable providers, modular behaviour, retrieval for current facts, tools, and enough logging to see what happened.",
      "Deployment isn't the finish line. It's where defaults, configuration and assumptions meet the real world.",
    ],
    next: null,
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Python", "FastAPI", "SQLModel", "PostgreSQL (Neon)", "Alembic", "ChromaDB", "fastembed", "Gemini", "OpenRouter", "Render", "Vercel"],
    links: { live: "https://culture-currency.vercel.app", repo: null },
    images: [
      { src: cultureCurrencyHome, alt: "Boafo AI home page: an 'Ask anything about Ghana's heritage' search box beside a sample answer about kente colours with its source shown", caption: "The live home page, with a sample answer and its source." },
    ],
    repoNote: "Private repo. Happy to walk through the code.",
  },
  {
    slug: "onrecord",
    title: "OnRecord",
    aka: null,
    tagline: "Helping farmers present their financial records when they apply for financing",
    period: "September – November 2026",
    status: { label: "Demo Day prototype", tone: "prototype" },
    featured: true,
    team: "Group 13: Dickson Kamasah (lead), Lawrence Adagbon and me",
    role: "Team member on a product led by Dickson Kamasah. The parts listed under \"My contributions\" are mine; the rest of the product is the team's work.",
    contributions: [
      "Built the public landing page.",
      "Implemented the password reset and change-password flows.",
      "Integrated the agricultural workspace into the product.",
      "Worked on the printable financial reports.",
      "Built the standalone agricultural financing edition used at Demo Day.",
      "Gave the live product demonstration at the Codetrain AI Accelerator Demo Day on 11 November 2026, walking the audience through what the application does. The main pitch was a separate role.",
    ],
    summary:
      "A team product for agricultural businesses preparing to ask for financing. It turns recorded sales and costs into a clear financial story, shows where supporting evidence is missing, and produces a pack the farmer can take to a lender.",
    problem:
      "Many farmers in Ghana have real sales and productive seasons but struggle to present formal financial records when they apply for financing, so their applications get rejected.",
    users:
      "Agricultural businesses (crops, poultry, fish, cocoa and mixed farms) getting ready for a financing conversation.",
    built: [
      "Record, edit and remove sales and expenses in cedis, organised by enterprise and by season or batch.",
      "Compare receipts, costs and recorded surplus, month by month.",
      "Show which figures are self-reported and which are backed by documents, and which attachments are missing.",
      "Save a funding brief: amount, purpose, when it's needed and how repayment would work.",
      "A preparation checklist based on the saved records, and a printable discussion pack (PDF) plus a CSV export.",
    ],
    architecture: [
      "Next.js and React frontend; FastAPI, SQLAlchemy and PostgreSQL backend with Celery and Redis for background work.",
      "Money is stored as whole pesewas, so there are no rounding errors, and every financial change is written to an audit log.",
      "Two versions: the team version processes uploaded documents with Docling. The standalone Demo Day edition produces its financial insights with rules-based logic, and labels them that way. It has no AI reasoning engine.",
    ],
    decisions: [
      "The product never suggests a loan amount. The funding request is the owner's own declaration and is shown as one.",
      "Surplus is labelled as receipts minus recorded costs, not as audited profit.",
      "A rule carried over from the credit-readiness concept that came before OnRecord: software may read, classify and explain, but never invents a financial figure.",
    ],
    challenges: null,
    learned: null,
    next: null,
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query", "FastAPI", "SQLAlchemy", "PostgreSQL", "Celery", "Redis", "Docling"],
    links: { live: null, repo: "https://github.com/Bruh-Codes/Onrecord" },
    images: [
      { src: onrecordOverview, alt: "OnRecord financial overview for a fictional tomato farm, showing recorded receipts, expenditures, operating surplus and records without evidence", caption: "Demo Day edition: the financial overview, using a fictional farm." },
      { src: onrecordReport, alt: "OnRecord financing discussion pack showing an owner-declared funding brief, recorded totals and a source-and-completeness table", caption: "The printable discussion pack. The funding request is labelled as the owner's, not a recommendation." },
    ],
    repoNote: "Team repo (led by Dickson Kamasah). My Demo Day edition is in a private repo.",
  },
  {
    slug: "systrafmg",
    title: "SYSTRAFMG",
    aka: null,
    tagline: "A network privacy tool for my Mac",
    period: "July 2026 – present",
    status: { label: "Active development", tone: "progress" },
    featured: true,
    team: null,
    role: "Solo project.",
    summary:
      "Shows what my Mac does on the network (which apps connect where, and how much data they move), blocks tracker and ad domains, and sends DNS lookups over an encrypted connection. Everything stays on the machine. Leak and anonymity checks are planned, not built.",
    problem:
      "Seeing which apps on a Mac talk to which servers, and blocking trackers for every app, without that network history leaving the machine.",
    users: "Me, for now. It's a personal tool for my own Mac.",
    built: [
      "A record of which apps connected where and how much data moved. Never packet contents.",
      "A local DNS resolver that blocks tracker and ad domains for every app using the system resolver, and forwards lookups over encrypted DNS.",
      "A dashboard where I can allow or block a domain and see the effect.",
      "A short daily summary in plain language, written by a model that runs on the Mac through Ollama.",
    ],
    architecture: [
      "The DNS resolver runs as a normal user, using sockets handed over by launchd. A separate root watchdog puts the Mac's original DNS settings back the moment the resolver stops answering.",
      "Before protection goes live, a restore trial points DNS at the tool and back, to prove the way out works first.",
      "After a reboot, crash or network change, protection resumes by itself only once the resolver is healthy, with a growing wait between attempts so a failing resolver can't keep flipping DNS.",
      "Python with asyncio and FastAPI, SQLite for history, and a React dashboard.",
    ],
    decisions: [
      "Every step that changes system DNS is a command I run myself, and there's a single command to undo everything.",
      "No HTTPS inspection: it would mean installing a root certificate, which is a risk in a security tool.",
    ],
    challenges: [
      "The first live run failed safely: the privileged helper treated macOS's \"no access list\" answer as a refusal and rejected every clean system folder. My offline checks had only used a fake in-memory list. I fixed it with tests against real files.",
    ],
    learned: null,
    next: [
      "Public IP and DNS leak checks, and proxy and anonymity checks. Lab work so far, not verified against real traffic.",
      "Evidence from ordinary days: reboots, sleep and wake, network changes and resource use over time.",
    ],
    stack: ["Python", "asyncio", "FastAPI", "SQLite", "React", "TypeScript", "Tailwind CSS", "Shell", "launchd", "Ollama"],
    links: { live: null, repo: null },
    repoNote: "Private repo. Happy to walk through the code.",
  },
  {
    slug: "jesuisjemimaa",
    title: "Jesuisjemimaa",
    aka: null,
    tagline: "Portfolio and catalogue for the artist Jemima Gaisie",
    period: "October – November 2026",
    status: { label: "Client review", tone: "progress" },
    featured: true,
    team: null,
    role: "Client project. I designed and built the site from the artist's portfolio document.",
    summary:
      "A website for a visual artist: her work with her own statements, a catalogue for enquiries, her exhibitions and her story. Built from a portfolio document she supplied.",
    problem:
      "The artist needed one place to show her work, exhibitions and story, and to take enquiries about pieces.",
    users: "Collectors, galleries and anyone who comes across her work.",
    built: [
      "A home page that introduces her, her themes and a featured piece.",
      "A Work page presenting each piece with her statement, plus a page per work with previous and next navigation.",
      "A Shop page with a medium filter. Enquiry only: no cart or payments.",
      "Exhibitions grouped by year, an About page with her milestones, and contact by email, phone, WhatsApp and Instagram.",
    ],
    architecture: [
      "A static Astro site with TypeScript and Tailwind CSS, deployed to Cloudflare Pages on every push.",
      "All artwork and exhibition details live in one content file, so adding a piece doesn't touch the layouts.",
      "Redirects keep older links working after the Stories pages were merged into Work.",
    ],
    decisions: [
      "Enquiry-only shop, because availability and ordering arrangements weren't confirmed.",
      "Kept off search engines until the artist signs off.",
      "Checked every page at four screen widths, with the keyboard only and with JavaScript turned off.",
    ],
    challenges: null,
    learned: null,
    next: null,
    stack: ["Astro", "TypeScript", "Tailwind CSS", "Cloudflare Pages"],
    links: { live: null, repo: null },
    repoNote: "Not linked yet: the site is waiting for the artist's sign-off.",
    images: [
      { src: jesuisjemimaaHome, alt: "Jesuisjemimaa home page welcoming visitors, with a photo of the artist seated beside one of her framed works", caption: "The home page." },
    ],
  },

  // Other projects: shown as compact cards, no case-study page.
  {
    slug: "true-trace",
    title: "True Trace",
    tagline: "Checks whether an image is likely AI-generated",
    period: "January – March 2026, extended October 2026",
    status: { label: "Live", tone: "live" },
    featured: false,
    summary:
      "My first full-stack app, built in the Codetrain bootcamp. It checks images with the Sightengine API. In October I added video and link checks, sign-in with a daily scan limit, a Chrome/Edge right-click extension, an installable app with Android sharing, and a Telegram bot.",
    stack: ["React", "Vite", "Tailwind CSS", "Firebase", "Node.js", "Express", "Sightengine API"],
    links: { live: "https://true-trace-app.vercel.app", repo: null },
  },
  {
    slug: "roundup",
    title: "RoundUp",
    tagline: "Spare-change savings based on susu",
    period: "March – June 2026",
    status: { label: "Built, not launched", tone: "progress" },
    featured: false,
    summary:
      "Rounds each purchase up and saves the difference toward goals or a susu group, with an AI savings advisor. Started in March as an Express prototype and an Expo app; rebuilt in June with FastAPI, PostgreSQL and Redis. Mobile money (Hubtel, Paystack) is integrated but not live.",
    stack: ["React", "Vite", "FastAPI", "PostgreSQL", "Redis", "Celery", "Hubtel", "Paystack"],
    links: { live: null, repo: null },
  },
  {
    slug: "truewipe",
    title: "TrueWipe",
    tagline: "Finds files that deleted Mac apps leave behind",
    period: "July – November 2026",
    status: { label: "Working", tone: "neutral" },
    featured: false,
    summary:
      "A command-line tool and a desktop app that find leftover app files with Spotlight and Library scans, group them by type with the total size, preview before deleting, and move them to the Trash instead of removing them.",
    stack: ["Python", "Tkinter", "AppleScript"],
    links: { live: null, repo: null },
  },
  {
    slug: "blue-orbit",
    title: "Blue Orbit",
    tagline: "A simulated shipping-concierge platform",
    period: "November 2026 – present",
    status: { label: "Simulation · in progress", tone: "progress" },
    featured: false,
    summary:
      "A product exploration, not a real shipping company: quotes, a shipment lifecycle, a step-by-step simulation, tamper-evident custody records, support messaging and an operations console. The app refuses to start unless it's in simulation mode.",
    stack: ["FastAPI", "PostgreSQL", "React", "TypeScript", "Docker"],
    links: { live: null, repo: null },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
export const getProject = (slug) => projects.find((p) => p.slug === slug && p.featured);
