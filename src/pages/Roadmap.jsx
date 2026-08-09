import { useEffect, useMemo, useState } from 'react';
import Header from '../components/Header';
import RoadmapSection from '../components/RoadmapSection';
import { ROADMAP, ALL_TOPICS, STATUS } from '../data/roadmap';
import { getRoadmapProgress, setTopicStatus } from '../utils/storage';

export default function Roadmap() {
  const [progress, setProgress] = useState(() => getRoadmapProgress());

  const completedTotal = useMemo(
    () => Object.values(progress).filter((s) => s === STATUS.COMPLETED).length,
    [progress]
  );

  useEffect(() => {
    // keep in sync if another tab / the Add Learning page updates progress
    const onFocus = () => setProgress(getRoadmapProgress());
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, []);

  function handleToggleStatus(topicId, nextStatus) {
    const updated = setTopicStatus(topicId, nextStatus);
    setProgress({ ...updated });
  }

  const pct = Math.round((completedTotal / ALL_TOPICS.length) * 100);

  return (
    <div>
      <Header title="Striver A2Z Roadmap" subtitle="Tap a node to cycle its status" />

      <div className="mb-6 rounded-xl2 border border-line bg-surface p-5 shadow-soft">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-ink">Overall progress</span>
          <span className="text-muted">
            {completedTotal} / {ALL_TOPICS.length} topics
          </span>
        </div>
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-indigo-50">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {ROADMAP.map((section, i) => (
          <RoadmapSection
            key={`${section.title}-${i}`}
            section={section}
            progress={progress}
            onToggleStatus={handleToggleStatus}
          />
        ))}
      </div>
    </div>
  );
}
