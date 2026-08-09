import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import Header from '../components/Header';
import LearningCard from '../components/LearningCard';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';
import { FILTER_SECTIONS } from '../data/roadmap';
import { getEntries, deleteEntry } from '../utils/storage';

export default function MyLearning() {
  const navigate = useNavigate();
  const [entries, setEntries] = useState(() => getEntries());
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [pendingDelete, setPendingDelete] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries
      .filter((e) => (filter === 'all' ? true : (e.sectionKey || 'other') === filter))
      .filter((e) => {
        if (!q) return true;
        return (
          e.topic?.toLowerCase().includes(q) ||
          e.learned?.toLowerCase().includes(q) ||
          e.concepts?.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  }, [entries, query, filter]);

  function handleEdit(entry) {
    navigate(`/add?id=${entry.id}`);
  }

  function confirmDelete() {
    if (!pendingDelete) return;
    const remaining = deleteEntry(pendingDelete.id);
    setEntries(remaining);
    setPendingDelete(null);
  }

  return (
    <div>
      <Header title="My Learning" subtitle="Everything you've recorded so far" />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topic, notes, or concepts…"
            className="w-full rounded-xl border border-line bg-surface py-2.5 pl-10 pr-3.5 text-sm text-ink outline-none transition-colors focus:border-indigo-400"
          />
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {FILTER_SECTIONS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              filter === f.key
                ? 'bg-indigo-500 text-white shadow-soft'
                : 'bg-surface text-ink/70 border border-line hover:bg-indigo-50'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {entries.length === 0 ? (
        <EmptyState
          title="No learning entries yet."
          message="Complete your first DSA topic and record what you learned!"
          actionLabel="Add Your First Learning"
          actionTo="/add"
        />
      ) : filtered.length === 0 ? (
        <EmptyState emoji="🔎" title="No matches" message="Try a different search term or filter." />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((entry) => (
            <LearningCard
              key={entry.id}
              entry={entry}
              onEdit={handleEdit}
              onDelete={setPendingDelete}
            />
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete this entry?"
        message={`This will permanently remove your notes on "${pendingDelete?.topic}".`}
        confirmLabel="Delete"
        danger
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
