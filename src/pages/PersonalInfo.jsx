import profile from "../assets/portrait-640.jpg";
import SocialIcons from "../components/SocialIcons";
import { links } from "../data/links";

function PersonalInfo() {
  return (
    <section id="personal" className="pt-28 pb-12 px-6 max-w-7xl mx-auto">
      <div className="bg-gray-100 rounded-lg shadow-md p-8 md:p-12 flex flex-col-reverse md:flex-row items-center gap-10">
        <div className="flex-1 text-center md:text-left">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-green-700 bg-green-50 border border-green-200 rounded-full px-3 py-1">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            Open to entry-level Software Engineer roles
          </span>

          <h1 className="mt-5 font-bold text-4xl sm:text-5xl tracking-tight text-gray-800">
            Daniel Okoh Yeboah
          </h1>

          <h2 className="text-xl sm:text-2xl text-green-700 font-semibold mt-3">
            Full-Stack &amp; AI Application Engineer
          </h2>

          <p className="mt-5 text-lg text-gray-700 max-w-2xl">
            I design, build, and ship web and mobile products end to end — from
            fintech savings apps to AI assistants grounded with RAG and agentic
            workflows. Recently completed the Codetrain AI Accelerator
            Program, and my project from it, Culture Currency, was selected for
            the GSE Digital AI Startup Accelerator.
          </p>

          <p className="mt-3 text-gray-500">Accra, Ghana</p>

          <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
            <a
              href={links.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800 text-white rounded-md px-6 py-3 font-semibold hover:bg-gray-900"
            >
              View CV
            </a>
            <a
              href="#contact"
              className="border-2 border-gray-800 text-gray-800 rounded-md px-6 py-3 font-semibold hover:bg-gray-800 hover:text-white"
            >
              Get in touch
            </a>
          </div>

          <SocialIcons
            className="mt-8 justify-center md:justify-start"
            linkClassName="text-gray-600 hover:text-green-700"
          />
        </div>

        <img
          src={profile}
          alt="Portrait of Daniel Okoh Yeboah"
          width="256"
          height="256"
          className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover ring-4 ring-green-400 shadow-lg"
        />
      </div>
    </section>
  );
}

export default PersonalInfo;
