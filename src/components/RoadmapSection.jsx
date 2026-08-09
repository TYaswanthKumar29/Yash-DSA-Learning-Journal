import { STATUS, STATUS_META } from '../data/roadmap';

const STATUS_ORDER = [STATUS.NOT_STARTED, STATUS.IN_PROGRESS, STATUS.COMPLETED];

const NODE_STYLES = {
  [STATUS.NOT_STARTED]: 'border-line bg-surface text-muted',
  [STATUS.IN_PROGRESS]: 'border-amber-400 bg-amber-50 text-amber-500',
  [STATUS.COMPLETED]: 'border-teal-500 bg-teal-500 text-white',
};

function cycleStatus(current) {
  const idx = STATUS_ORDER.indexOf(current);
  return STATUS_ORDER[(idx + 1) % STATUS_ORDER.length];
}

export default function RoadmapSection({ section, progress, onToggleStatus }) {
  const completedCount = section.items.filter(
    (item) => progress[item.id] === STATUS.COMPLETED
  ).length;

  return (
    <section className="rounded-xl2 border border-line bg-surface p-5 shadow-soft sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="text-xl">{section.emoji}</span>
          <h2 className="font-display text-lg font-semibold text-ink">{section.title}</h2>
        </div>
        <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-600">
          {completedCount}/{section.items.length}
        </span>
      </div>

      <ol className="relative flex flex-col gap-1 pl-1">
        <div
          className="absolute bottom-4 left-[15px] top-4 w-px border-l-2 border-dashed border-line"
          aria-hidden="true"
        />
        {section.items.map((item) => {
          const status = progress[item.id] || STATUS.NOT_STARTED;
          const meta = STATUS_META[status];
          return (
            <li key={item.id} className="relative flex items-center gap-3.5 py-2">
              <button
                type="button"
                onClick={() => onToggleStatus(item.id, cycleStatus(status))}
                title={`Mark as ${STATUS_META[cycleStatus(status)].label}`}
                className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm transition-transform hover:scale-110 ${NODE_STYLES[status]}`}
              >
                {status === STATUS.COMPLETED ? '✓' : status === STATUS.IN_PROGRESS ? '●' : ''}
              </button>
              <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                <span
                  className={`truncate text-sm ${
                    status === STATUS.COMPLETED ? 'text-ink/50 line-through' : 'text-ink'
                  }`}
                >
                  {item.name}
                </span>
                <span className="shrink-0 text-xs text-muted">{meta.emoji}</span>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
