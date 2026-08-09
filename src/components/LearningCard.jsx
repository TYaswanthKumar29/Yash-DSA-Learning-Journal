import { useNavigate } from 'react-router-dom';
import { Pencil, Trash2, CalendarDays } from 'lucide-react';

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function LearningCard({ entry, onEdit, onDelete, compact = false }) {
  const navigate = useNavigate();

  return (
    <div
      className="group cursor-pointer rounded-xl2 border border-line bg-surface p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
      onClick={() => navigate(`/learning/${entry.id}`)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-muted">
            <CalendarDays size={14} />
            <span>{formatDate(entry.date)}</span>
            {entry.completed && (
              <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-medium text-teal-600">
                ✅ Completed
              </span>
            )}
          </div>
          <h3 className="mt-1.5 truncate font-display text-base font-semibold text-ink">
            {entry.topic}
          </h3>
          {!compact && (
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/70">
              {entry.learned}
            </p>
          )}
          {!compact && entry.concepts && (
            <p className="mt-2 truncate text-xs font-mono text-violet-600">
              💡 {entry.concepts}
            </p>
          )}
        </div>

        {(onEdit || onDelete) && (
          <div
            className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100"
            onClick={(e) => e.stopPropagation()}
          >
            {onEdit && (
              <button
                onClick={() => onEdit(entry)}
                aria-label="Edit entry"
                className="rounded-lg p-2 text-muted hover:bg-indigo-50 hover:text-indigo-600"
              >
                <Pencil size={16} />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(entry)}
                aria-label="Delete entry"
                className="rounded-lg p-2 text-muted hover:bg-red-50 hover:text-red-500"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
