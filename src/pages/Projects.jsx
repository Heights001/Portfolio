import { Link } from "react-router-dom";
import Section from "../components/Section";
import StatusBadge from "../components/StatusBadge";
import TechList from "../components/TechList";
import { featuredProjects, otherProjects } from "../data/projects";

function ExternalLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="font-medium text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:decoration-emerald-800"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function FeaturedCard({ project, wide }) {
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white ${wide ? "md:col-span-2" : ""}`}
    >
      {project.images?.[0] && (
        <img
          src={project.images[0].src}
          alt=""
          loading="lazy"
          className={`w-full border-b border-gray-200 object-cover object-top ${wide ? "aspect-[5/2]" : "aspect-[16/10]"}`}
        />
      )}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-gray-500">
        <StatusBadge status={project.status} />
        <span>{project.period}</span>
        <span aria-hidden="true">·</span>
        <span>{project.team ? "Team project" : "Solo"}</span>
      </div>

      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-gray-900">
        {project.title}
        {project.aka && <span className="ml-2 text-base font-normal text-gray-500">({project.aka})</span>}
      </h3>
      <p className="mt-1 text-gray-700">{project.tagline}</p>
      <p className={`mt-4 leading-relaxed text-gray-600 ${wide ? "max-w-3xl" : ""}`}>{project.summary}</p>

      <div className="mt-6">
        <TechList items={project.stack} limit={wide ? 10 : 6} />
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-8">
        <Link
          to={`/projects/${project.slug}`}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700"
        >
          Read the case study<span className="sr-only">: {project.title}</span>
        </Link>
        {project.links.live && <ExternalLink href={project.links.live}>Live site</ExternalLink>}
      </div>
      </div>
    </article>
  );
}

function OtherCard({ project }) {
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-gray-500">
        <StatusBadge status={project.status} />
        <span>{project.period}</span>
      </div>
      <h3 className="mt-3 text-lg font-semibold text-gray-900">{project.title}</h3>
      <p className="text-gray-700">{project.tagline}</p>
      <p className="mt-3 text-sm leading-relaxed text-gray-600">{project.summary}</p>
      <div className="mt-4">
        <TechList items={project.stack} limit={5} />
      </div>
      {project.links.live && (
        <div className="mt-4 text-sm">
          <ExternalLink href={project.links.live}>Live site</ExternalLink>
        </div>
      )}
    </article>
  );
}

function Projects() {
  return (
    <Section
      id="work"
      eyebrow="Work"
      title="Selected projects"
      intro="What each project does, what state it's in, and what my part was. Most repos are private; I'm happy to walk through the code."
      className="bg-stone-50 border-y border-gray-200"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {featuredProjects.map((p, i) => {
          // The first card spans the row; so does the last one if it would otherwise sit alone.
          const last = i === featuredProjects.length - 1;
          const wide = i === 0 || (last && (featuredProjects.length - 1) % 2 === 1);
          return <FeaturedCard key={p.slug} project={p} wide={wide} />;
        })}
      </div>

      <h3 className="mt-20 text-xl font-semibold text-gray-900">Other projects</h3>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {otherProjects.map((p) => (
          <OtherCard key={p.slug} project={p} />
        ))}
      </div>
    </Section>
  );
}

export default Projects;
