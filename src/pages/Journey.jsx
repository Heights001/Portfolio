import Section from "../components/Section";
import { journey } from "../data/journey";

function Journey() {
  return (
    <Section id="journey" eyebrow="Journey" title="Milestones so far">
      <ol className="relative max-w-2xl border-l border-gray-200">
        {journey.map((m) => (
          <li key={m.date + m.title} className="ml-6 pb-10 last:pb-0">
            <span
              className="absolute -left-[5px] mt-2 h-2.5 w-2.5 rounded-full bg-emerald-700 ring-4 ring-white"
              aria-hidden="true"
            ></span>
            <p className="text-sm font-medium text-emerald-800">{m.date}</p>
            <h3 className="mt-1 text-lg font-semibold text-gray-900">{m.title}</h3>
            <p className="mt-1 leading-relaxed text-gray-600">{m.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export default Journey;
