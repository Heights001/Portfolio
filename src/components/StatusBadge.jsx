const tones = {
  live: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  progress: "bg-amber-50 text-amber-800 ring-amber-200",
  prototype: "bg-sky-50 text-sky-800 ring-sky-200",
  neutral: "bg-gray-100 text-gray-700 ring-gray-200",
};

function StatusBadge({ status }) {
  if (!status) return null;
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
        tones[status.tone] ?? tones.neutral
      }`}
    >
      {status.label}
    </span>
  );
}

export default StatusBadge;
