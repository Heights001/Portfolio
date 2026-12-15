import profile from "../assets/portrait-640.jpg";
import SocialIcons from "../components/SocialIcons";
import { links } from "../data/links";

function PersonalInfo() {
  return (
    <section id="personal" className="pt-32 pb-20 sm:pt-40 sm:pb-24 bg-stone-50 border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-6 flex flex-col-reverse md:flex-row md:items-center gap-12">
        <div className="flex-1">
          <p className="inline-flex items-center gap-2 text-sm font-medium text-emerald-800">
            <span className="w-2 h-2 rounded-full bg-emerald-600" aria-hidden="true"></span>
            Open to entry-level software engineering roles
          </p>

          <h1 className="mt-5 text-4xl sm:text-5xl font-semibold tracking-tight text-gray-900">
            Daniel Okoh Yeboah
          </h1>
          <p className="mt-3 text-xl text-gray-700">Software Engineer · AI &amp; Product Development</p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
            I build web apps and AI features, from the first idea to something people can use. Recently: an
            assistant for Ghanaian culture and travel built with RAG and agents, a team product for farmers
            preparing for financing, and a few tools of my own.
          </p>
          <p className="mt-3 text-gray-500">Accra, Ghana</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="rounded-md bg-gray-900 px-5 py-3 font-semibold text-white hover:bg-gray-700"
            >
              See my work
            </a>
            <a
              href={links.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-gray-300 bg-white px-5 py-3 font-semibold text-gray-900 hover:border-gray-900"
            >
              View CV
            </a>
            <SocialIcons className="ml-1" linkClassName="text-gray-500 hover:text-gray-900" />
          </div>
        </div>

        <img
          src={profile}
          alt="Portrait of Daniel Okoh Yeboah"
          width="256"
          height="256"
          className="w-40 h-40 md:w-64 md:h-64 rounded-full object-cover ring-1 ring-gray-200 shadow-sm"
        />
      </div>
    </section>
  );
}

export default PersonalInfo;
