import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import TechList from "../components/TechList";
import { featuredProjects, getProject } from "../data/projects";

const SITE = "Daniel Okoh Yeboah";

function ListSection({ title, items }) {
  if (!items || items.length === 0) return null;
  return (
    <section className="mt-12">
      <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
      <ul className="mt-4 space-y-3 list-disc pl-5 marker:text-gray-400">
        {items.map((item) => (
          <li key={item} className="leading-relaxed text-gray-700">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function TextSection({ title, text }) {
  if (!text) return null;
  return (
    <section className="mt-12">
      <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
      <p className="mt-4 leading-relaxed text-gray-700">{text}</p>
    </section>
  );
}

function Figure({ image }) {
  return (
    <figure className="mt-10">
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        className="w-full rounded-xl border border-gray-200 shadow-sm"
      />
      {image.caption && <figcaption className="mt-3 text-sm text-gray-500">{image.caption}</figcaption>}
    </figure>
  );
}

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

function NotFound() {
  useEffect(() => {
    document.title = `Project not found | ${SITE}`;
  }, []);
  return (
    <main className="max-w-3xl mx-auto px-6 pt-36 pb-24">
      <h1 className="text-3xl font-semibold text-gray-900">That project doesn't exist</h1>
      <p className="mt-4 text-gray-600">
        It may have been renamed. <Link to="/#work" className="underline underline-offset-4">See all projects</Link>.
      </p>
    </main>
  );
}

function ProjectPage() {
  const { slug } = useParams();
  const project = getProject(slug);

  useEffect(() => {
    if (!project) return;
    document.title = `${project.title}: ${project.tagline} | ${SITE}`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", project.summary);
  }, [project]);

  if (!project) return <NotFound />;

  const index = featuredProjects.indexOf(project);
  const next = featuredProjects[(index + 1) % featuredProjects.length];
  const [firstImage, ...moreImages] = project.images ?? [];

  return (
    <main className="pt-28 pb-24">
      <article className="max-w-3xl mx-auto px-6">
        <Link to="/#work" className="text-sm font-medium text-gray-600 hover:text-gray-900">
          ← All projects
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-gray-500">
            <StatusBadge status={project.status} />
            <span>{project.period}</span>
            <span aria-hidden="true">·</span>
            <span>{project.team ? "Team project" : "Solo"}</span>
          </div>
          <h1 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-tight text-gray-900">
            {project.title}
            {project.aka && <span className="block mt-2 text-xl font-normal text-gray-500">also called {project.aka}</span>}
          </h1>
          <p className="mt-4 text-xl text-gray-700">{project.tagline}</p>
          <p className="mt-6 text-lg leading-relaxed text-gray-600">{project.summary}</p>
        </header>

        <dl className="mt-10 grid gap-6 rounded-xl border border-gray-200 bg-stone-50 p-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <dt className="text-sm font-semibold uppercase tracking-wider text-gray-500">My role</dt>
            <dd className="mt-1 text-gray-800">{project.role}</dd>
          </div>
          {project.team && (
            <div className="sm:col-span-2">
              <dt className="text-sm font-semibold uppercase tracking-wider text-gray-500">Team</dt>
              <dd className="mt-1 text-gray-800">{project.team}</dd>
            </div>
          )}
          <div className="sm:col-span-2">
            <dt className="text-sm font-semibold uppercase tracking-wider text-gray-500">Stack</dt>
            <dd className="mt-2">
              <TechList items={project.stack} />
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-sm font-semibold uppercase tracking-wider text-gray-500">Links</dt>
            <dd className="mt-1 flex flex-wrap gap-x-6 gap-y-2 text-gray-800">
              {project.links.live && <ExternalLink href={project.links.live}>Live site</ExternalLink>}
              {project.links.repo && <ExternalLink href={project.links.repo}>Source code</ExternalLink>}
              {project.repoNote && <span className="text-gray-600">{project.repoNote}</span>}
            </dd>
          </div>
        </dl>

        {firstImage && <Figure image={firstImage} />}

        <TextSection title="The problem" text={project.problem} />
        <TextSection title="Who it's for" text={project.users} />
        <ListSection title="My contributions" items={project.contributions} />
        <ListSection title="What it does" items={project.built} />
        {moreImages.map((image) => (
          <Figure key={image.src} image={image} />
        ))}
        <ListSection title="How it's built" items={project.architecture} />
        <ListSection title="Decisions" items={project.decisions} />
        <ListSection title="Challenges" items={project.challenges} />
        <ListSection title="What I learned" items={project.learned} />
        <ListSection title="Next" items={project.next} />

        <nav className="mt-20 flex flex-wrap justify-between gap-4 border-t border-gray-200 pt-8" aria-label="More projects">
          <Link to="/#work" className="text-gray-600 hover:text-gray-900">
            ← All projects
          </Link>
          {next !== project && (
            <Link to={`/projects/${next.slug}`} className="font-medium text-gray-900 hover:underline underline-offset-4">
              Next: {next.title} →
            </Link>
          )}
        </nav>
      </article>
    </main>
  );
}

export default ProjectPage;
