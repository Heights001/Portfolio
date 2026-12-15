import Section from "../components/Section";
import { education, experience, skills } from "../data/journey";

function Row({ title, org, date, children }) {
  return (
    <li className="py-4 border-b border-gray-200 last:border-b-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h4 className="font-semibold text-gray-900">{title}</h4>
        <span className="text-sm text-gray-500">{date}</span>
      </div>
      {org && <p className="text-gray-700">{org}</p>}
      {children}
    </li>
  );
}

function Background() {
  return (
    <Section id="background" eyebrow="Background" title="Experience, education and skills">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Work experience</h3>
          <ul className="mt-2">
            {experience.map((e) => (
              <Row key={e.title} title={e.title} org={e.org} date={e.date}>
                {e.note && <p className="mt-1 text-gray-600">{e.note}</p>}
                {e.details && <p className="mt-1 text-gray-600">{e.details}</p>}
              </Row>
            ))}
          </ul>

          <h3 className="mt-10 text-sm font-semibold uppercase tracking-wider text-gray-500">Education and training</h3>
          <ul className="mt-2">
            {education.map((e) => (
              <Row key={e.title} title={e.title} org={e.org} date={e.date} />
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Skills</h3>
          <p className="mt-2 text-sm text-gray-500">Only tools I've used in the projects above.</p>
          <dl className="mt-4 space-y-5">
            {skills.map((s) => (
              <div key={s.group}>
                <dt className="font-semibold text-gray-900">{s.group}</dt>
                <dd className="mt-1 leading-relaxed text-gray-600">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

export default Background;
