import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import LearningCard from '../components/LearningCard';
import EmptyState from '../components/EmptyState';
import { getEntries, getStats } from '../utils/storage';

function formatLastDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function Dashboard() {
  const entries = useMemo(() => getEntries(), []);
  const stats = useMemo(() => getStats(), []);

  const recent = useMemo(
    () =>
      [...entries]
        .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.createdAt?.localeCompare(a.createdAt || '')))
        .slice(0, 5),
    [entries]
  );

  return (
    <div>
      <Header
        title="𝙔𝙖𝙨𝙝. — DSA Learning Journal"
        subtitle="My journey through Striver's A2Z DSA Sheet"
        action={
          <Link
            to="/add"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white shadow-soft transition-colors hover:bg-indigo-600"
          >
            ➕ Add Learning
          </Link>
        }
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard emoji="📚" label="Topics Completed" value={stats.topicsCompleted} tone="indigo" />
        <StatCard emoji="📝" label="Learning Notes" value={stats.notesCount} tone="violet" />
        <StatCard
          emoji="🔥"
          label="Current Streak"
          value={`${stats.currentStreak} ${stats.currentStreak === 1 ? 'day' : 'days'}`}
          tone="amber"
          sub={`Longest: ${stats.longestStreak} ${stats.longestStreak === 1 ? 'day' : 'days'}`}
        />
        <StatCard emoji="📅" label="Last Learning Date" value={formatLastDate(stats.lastDate)} tone="teal" />
      </div>

      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-ink">Recent Learning</h2>
          {entries.length > 0 && (
            <Link to="/learning" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
              View All Learning →
            </Link>
          )}
        </div>

        {recent.length === 0 ? (
          <EmptyState
            title="No learning entries yet."
            message="Complete your first DSA topic and record what you learned!"
            actionLabel="Add Your First Learning"
            actionTo="/add"
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((entry) => (
              <LearningCard key={entry.id} entry={entry} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
