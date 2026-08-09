import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react';
import ConfirmDialog from '../components/ConfirmDialog';
import { getEntryById, deleteEntry } from '../utils/storage';

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
}

export default function LearningDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const entry = getEntryById(id);
  const [confirmOpen, setConfirmOpen] = useState(false);

  if (!entry) {
    return (
      <div className="rounded-xl2 border border-dashed border-line bg-surface p-10 text-center">
        <p className="font-display text-lg font-semibold text-ink">Entry not found</p>
        <p className="mt-1 text-sm text-muted">It may have been deleted already.</p>
        <Link
          to="/learning"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700"
        >
          <ArrowLeft size={16} /> Back to My Learning
        </Link>
      </div>
    );
  }

  function handleDelete() {
    deleteEntry(entry.id);
    navigate('/learning');
  }

  return (
    <div className="max-w-2xl">
      <button
        onClick={() => navigate(-1)}
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="rounded-xl2 border border-line bg-surface p-6 shadow-soft sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs text-muted">{formatDate(entry.date)}</p>
            <h1 className="mt-1 font-display text-2xl font-semibold text-ink">{entry.topic}</h1>
          </div>
          {entry.completed && (
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-600">
              ✅ Completed
            </span>
          )}
        </div>

        <div className="mt-6">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-muted">
            What I Learned
          </h2>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-ink/85">
            {entry.learned}
          </p>
        </div>

        {entry.concepts && (
          <div className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-muted">
              Important Concepts
            </h2>
            <p className="mt-2 font-mono text-sm text-violet-600">{entry.concepts}</p>
          </div>
        )}

        <div className="mt-8 flex gap-3 border-t border-line pt-6">
          <button
            onClick={() => navigate(`/add?id=${entry.id}`)}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white shadow-soft transition-colors hover:bg-indigo-600"
          >
            <Pencil size={15} /> Edit
          </button>
          <button
            onClick={() => setConfirmOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-medium text-red-500 transition-colors hover:bg-red-50"
          >
            <Trash2 size={15} /> Delete
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this entry?"
        message={`This will permanently remove your notes on "${entry.topic}".`}
        confirmLabel="Delete"
        danger
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
