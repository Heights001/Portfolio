function TechList({ items, limit }) {
  const shown = limit ? items.slice(0, limit) : items;
  const hidden = items.length - shown.length;
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {shown.map((t) => (
        <li key={t} className="rounded-md bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">
          {t}
        </li>
      ))}
      {hidden > 0 && (
        <li className="px-1 py-1 text-xs text-gray-500">+{hidden} more</li>
      )}
    </ul>
  );
}

export default TechList;
