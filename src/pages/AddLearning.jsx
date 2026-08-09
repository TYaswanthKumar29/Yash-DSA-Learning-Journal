import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import { ROADMAP, ALL_TOPICS, TOPIC_BY_ID, STATUS } from '../data/roadmap';
import {
  saveEntry,
  updateEntry,
  getEntryById,
  todayISO,
  setTopicStatus,
} from '../utils/storage';

const EMPTY_FORM = {
  topicId: '',
  date: todayISO(),
  learned: '',
  concepts: '',
  markCompleted: true,
};

export default function AddLearning() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('id');
  const presetTopicId = searchParams.get('topicId');

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const isEditing = Boolean(editId);

  useEffect(() => {
    if (editId) {
      const entry = getEntryById(editId);
      if (entry) {
        setForm({
          topicId: entry.topicId || '',
          date: entry.date,
          learned: entry.learned,
          concepts: entry.concepts || '',
          markCompleted: Boolean(entry.completed),
        });
      }
    } else if (presetTopicId) {
      setForm((f) => ({ ...f, topicId: presetTopicId }));
    }
  }, [editId, presetTopicId]);

  const selectedTopic = useMemo(() => TOPIC_BY_ID[form.topicId], [form.topicId]);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validate() {
    const next = {};
    if (!form.topicId) next.topicId = 'Pick a topic.';
    if (!form.date) next.date = 'Pick a date.';
    if (!form.learned.trim()) next.learned = "Write what you learned - don't leave this blank.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const topic = TOPIC_BY_ID[form.topicId];
    const payload = {
      topicId: form.topicId,
      topic: topic?.name || 'Untitled Topic',
      sectionKey: topic?.sectionKey || 'other',
      date: form.date,
      learned: form.learned.trim(),
      concepts: form.concepts.trim(),
      completed: form.markCompleted,
    };

    if (isEditing) {
      updateEntry(editId, payload);
    } else {
      saveEntry(payload);
    }

    if (form.markCompleted && form.topicId) {
      setTopicStatus(form.topicId, STATUS.COMPLETED);
    }

    setSuccess(true);
    setForm(EMPTY_FORM);
    setTimeout(() => {
      navigate('/learning');
    }, 900);
  }

  return (
    <div>
      <Header
        title={isEditing ? 'Edit Learning' : 'Add Learning'}
        subtitle="Whenever you finish a topic, capture it here in under a minute."
      />

      {success && (
        <div className="mb-5 rounded-xl border border-teal-100 bg-teal-50 px-4 py-3 text-sm font-medium text-teal-600">
          ✅ Saved! Redirecting to your learning history…
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="max-w-2xl rounded-xl2 border border-line bg-surface p-6 shadow-soft"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="topic" className="mb-1.5 block text-sm font-medium text-ink">
              Topic
            </label>
            <select
              id="topic"
              value={form.topicId}
              onChange={(e) => update('topicId', e.target.value)}
              className={`w-full rounded-xl border bg-canvas px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-indigo-400 ${
                errors.topicId ? 'border-red-300' : 'border-line'
              }`}
            >
              <option value="">Select a topic…</option>
              {ROADMAP.map((section, i) => (
                <optgroup key={`${section.title}-${i}`} label={section.title}>
                  {section.items.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            {errors.topicId && <p className="mt-1 text-xs text-red-500">{errors.topicId}</p>}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="date" className="mb-1.5 block text-sm font-medium text-ink">
              Date
            </label>
            <input
              id="date"
              type="date"
              value={form.date}
              onChange={(e) => update('date', e.target.value)}
              className={`w-full rounded-xl border bg-canvas px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-indigo-400 sm:w-52 ${
                errors.date ? 'border-red-300' : 'border-line'
              }`}
            />
            {errors.date && <p className="mt-1 text-xs text-red-500">{errors.date}</p>}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="learned" className="mb-1.5 block text-sm font-medium text-ink">
              What I Learned
            </label>
            <textarea
              id="learned"
              rows={6}
              value={form.learned}
              onChange={(e) => update('learned', e.target.value)}
              placeholder="Write what you learned today..."
              className={`w-full resize-none rounded-xl border bg-canvas px-3.5 py-3 text-sm leading-relaxed text-ink outline-none transition-colors focus:border-indigo-400 ${
                errors.learned ? 'border-red-300' : 'border-line'
              }`}
            />
            {errors.learned && <p className="mt-1 text-xs text-red-500">{errors.learned}</p>}
            <p className="mt-1.5 text-xs text-muted">
              e.g. "I learned Big-O notation, O(1), O(n), O(n²), and how nested loops affect
              time complexity."
            </p>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="concepts" className="mb-1.5 block text-sm font-medium text-ink">
              Important Concepts <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="concepts"
              type="text"
              value={form.concepts}
              onChange={(e) => update('concepts', e.target.value)}
              placeholder="Big-O, O(n), nested loops"
              className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm font-mono text-ink outline-none transition-colors focus:border-indigo-400"
            />
          </div>

          <label className="flex items-center gap-2.5 sm:col-span-2">
            <input
              type="checkbox"
              checked={form.markCompleted}
              onChange={(e) => update('markCompleted', e.target.checked)}
              className="h-4 w-4 rounded border-line text-indigo-500 focus:ring-indigo-400"
            />
            <span className="text-sm text-ink/80">
              Mark{' '}
              <span className="font-medium text-ink">
                {selectedTopic ? selectedTopic.name : 'this topic'}
              </span>{' '}
              as completed on the roadmap
            </span>
          </label>
        </div>

        <div className="mt-7 flex items-center gap-3">
          <button
            type="submit"
            className="rounded-xl bg-indigo-500 px-6 py-2.5 text-sm font-medium text-white shadow-soft transition-colors hover:bg-indigo-600"
          >
            💾 Save Learning
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rounded-xl px-5 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-canvas"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
