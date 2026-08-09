const TONES = {
  indigo: 'bg-indigo-50 text-indigo-600',
  violet: 'bg-violet-50 text-violet-600',
  amber: 'bg-amber-50 text-amber-500',
  teal: 'bg-teal-50 text-teal-600',
};

export default function StatCard({ emoji, label, value, tone = 'indigo', sub }) {
  return (
    <div className="rounded-xl2 border border-line bg-surface p-5 shadow-soft transition-transform hover:-translate-y-0.5">
      <div className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-lg ${TONES[tone]}`}>
        <span aria-hidden="true">{emoji}</span>
      </div>
      <p className="mt-4 font-display text-2xl font-semibold text-ink">{value}</p>
      <p className="mt-0.5 text-sm text-muted">{label}</p>
      {sub && <p className="mt-1 text-xs text-muted/80">{sub}</p>}
    </div>
  );
}
