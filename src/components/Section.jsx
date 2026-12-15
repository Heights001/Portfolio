// Consistent spacing and heading for every home-page section.
function Section({ id, eyebrow, title, intro, children, className = "" }) {
  return (
    <section id={id} className={`py-20 sm:py-24 ${className}`} aria-labelledby={`${id}-title`}>
      <div className="max-w-5xl mx-auto px-6">
        {eyebrow && (
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">{eyebrow}</p>
        )}
        <h2 id={`${id}-title`} className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-2xl text-lg text-gray-600">{intro}</p>}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

export default Section;
