const skills = [
  {
    title: "React & React Native",
    icon: "logo-react",
    description:
      "I build production-grade SPAs and cross-platform mobile apps with React and React Native, using hooks, context, and component-driven architecture to ship scalable UIs."
  },
  {
    title: "TypeScript",
    icon: "code-slash",
    description:
      "I write type-safe, maintainable code across frontend and backend with TypeScript — interfaces, generics, and strict configs to catch bugs before they reach production."
  },
  {
    title: "Python, FastAPI & Pydantic",
    icon: "logo-python",
    description:
      "I build high-performance REST APIs and async backends with FastAPI — background tasks, WebSockets, Pydantic validation, and auto-generated OpenAPI docs."
  },
  {
    title: "Node.js & Express",
    icon: "logo-nodejs",
    description:
      "I build RESTful APIs and middleware pipelines with Node.js and Express — routing, authentication, error handling, and integration with third-party services."
  },
  {
    title: "AI/ML & LLM Integration",
    icon: "hardware-chip",
    description:
      "I build RAG pipelines with vector stores (ChromaDB), tool-calling and plan-and-execute agents, and provider-agnostic LLM integrations (Gemini via Google AI Studio, OpenRouter)."
  },
  {
    title: "Databases & Data Modeling",
    icon: "analytics",
    description:
      "I design schemas and migrations for PostgreSQL (SQLModel, Alembic) and SQLite, use Redis for caching and sessions, work with MongoDB, and use Firebase Auth and Firestore for fast prototyping."
  },
  {
    title: "Tailwind CSS & NativeWind",
    icon: "logo-css3",
    description:
      "I build responsive, design-system-driven UIs with Tailwind CSS on web and NativeWind on mobile — utility-first styling with dark mode and custom themes."
  },
  {
    title: "Networking & Systems",
    icon: "globe",
    description:
      "I build low-level network tools — asyncio DNS resolvers, connection collectors, and launchd daemons — with process attribution, SQLite telemetry, and WebSocket live feeds."
  },
  {
    title: "Docker, Cloud & CI/CD",
    icon: "cloud-upload",
    description:
      "I containerize services with Docker and deploy with Vercel, Railway, Render, and GitHub Actions — preview deploys, nightly cron jobs, and automated pipelines."
  },
  {
    title: "Async Architecture & WebSockets",
    icon: "pulse",
    description:
      "I design concurrent systems with Python asyncio and Node.js event loops — background workers, real-time WebSocket streams, and SQLite WAL for non-blocking I/O."
  }
];

function Experiences() {
  return (
    <section id="experience" className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center">
        <div className="h-12 w-2 bg-green-500"></div>
        <h2 className="font-bold text-2xl sm:text-4xl ml-5">
          What I Do
        </h2>
      </div>

      <p className="mt-5 text-lg text-gray-700 max-w-3xl">
        I build secure, responsive, and scalable applications across the stack, from React and React Native front ends to FastAPI and Node.js back ends, with a focus on practical AI: RAG, agents, and LLM-powered features. I'm looking to bring this experience into an engineering team and keep growing.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
        {skills.map(skill => (
          <div key={skill.title}>
            <ion-icon
              name={skill.icon}
              class="text-white bg-green-500 w-8 h-8 rounded-md"
            ></ion-icon>

            <h3 className="font-bold text-xl mt-2 mb-2">
              {skill.title}
            </h3>

            <p className="text-gray-600 leading-relaxed">
              {skill.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experiences;
