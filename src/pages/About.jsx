import Section from "../components/Section";

function About() {
  return (
    <Section id="about" eyebrow="About" title="How I got here">
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-gray-700">
        <p>
          I started learning to code in 2024 at Codetrain, with HTML, CSS and JavaScript. By 2025 I was building
          small React apps, and in January 2026 I shipped my first full-stack project, True Trace, which checks
          whether an image is AI-generated.
        </p>
        <p>
          From there I moved into Python and APIs. RoundUp, a susu savings app, was my first serious backend. In
          July 2026 I joined Codetrain's AI Accelerator and built Boafo AI one layer at a time: a prompted chatbot,
          then retrieval, then an agent that can use tools. Boafo was later selected for the GSE Digital AI Startup
          Accelerator.
        </p>
        <p>
          I've also learned to build with and for other people: OnRecord, a team product where I gave the live demo
          at Demo Day, and a portfolio site for an artist. Right now I'm working on SYSTRAFMG, a network privacy tool
          for my own Mac, and looking for an entry-level software engineering role where I can keep growing.
        </p>
      </div>
    </Section>
  );
}

export default About;
