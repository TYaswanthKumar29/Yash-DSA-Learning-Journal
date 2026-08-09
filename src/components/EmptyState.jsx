import { Link } from 'react-router-dom';

export default function EmptyState({
  emoji = '📚',
  title,
  message,
  actionLabel,
  actionTo,
}) {
  return (
    <div className="flex flex-col items-center rounded-xl2 border border-dashed border-line bg-surface px-6 py-16 text-center">
      <span className="text-4xl">{emoji}</span>
      <h3 className="mt-4 font-display text-lg font-semibold text-ink">{title}</h3>
      {message && <p className="mt-2 max-w-sm text-sm text-muted">{message}</p>}
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="mt-6 rounded-xl bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white shadow-soft transition-colors hover:bg-indigo-600"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
