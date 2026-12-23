import Section from "../components/Section";
import demopic from "../assets/IMG_1274.jpg";

function About() {
  return (
    <Section id="about" eyebrow="About" title="How I got here">
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-gray-700">
        <p>
          I started learning to code in 2023 at Codetrain, with HTML, CSS and JavaScript. By 2025 I was building
          small React apps, and in January 2026 I shipped my first full-stack project, True Trace, which checks
          whether an image is AI-generated or Real
        </p>
        <p>
          I have explored Python and APIs. I built RoundUp, a digital susu (savings) automation app, It was my first serious backend. Them in
          July 2026 I joined Codetrain's AI Accelerator and built Boafo AI: a prompted chatbot into "Culture Currency" one layer at a time,
          then retrieval, then an agent that can use tools. Boafo was later selected for the GSE Digital AI Startup Accelerator program.
          
          <img
                    src={demopic}
                    alt="Onrecord Demo Day, 11 Nov 2026"
                    width="256"
                    height="256"
                    className="mt-10 w-60 h-70 md:w-84 md:h-84 object-cover ring-1 ring-gray-200 shadow-sm"
                  />
        </p>
        <p>
          I've also learned to build with and for other people: OnRecord, a team product where I gave the live demo at  both the AI accelerator and GIZ Demo Day, and a portfolio site for an artist. Right now I'm working on SYSTRAFMG, a network privacy tool for my own Macbook, and looking for an entry-level software engineering role where I can keep growing.
        </p>
        <p>
          Lately i found myself diving into the practical side of adapting Large Language Models (LLM). My focus is on building systems that capture individual style, reasoning patterns, personality and knowledge so that AI can serve as a coherent personal proxy or an intelligent collaborator rather than a generic assistant. I am interested in turning theoretical understanding into working systems.
        </p>



      </div>

    
         
    </Section>
  );
}

export default About;
