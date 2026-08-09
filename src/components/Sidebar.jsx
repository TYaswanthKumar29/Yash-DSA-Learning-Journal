import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Map, PlusCircle, BookOpen, Settings } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/roadmap', label: 'Roadmap', icon: Map },
  { to: '/add', label: 'Add Learning', icon: PlusCircle },
  { to: '/learning', label: 'My Learning', icon: BookOpen },
  { to: '/settings', label: 'Settings', icon: Settings },
];

function NavItemDesktop({ to, label, icon: Icon, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `group flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
          isActive
            ? 'bg-indigo-500 text-white shadow-lift'
            : 'text-ink/70 hover:bg-indigo-50 hover:text-ink'
        }`
      }
    >
      <Icon size={18} strokeWidth={2.25} />
      <span>{label}</span>
    </NavLink>
  );
}

function NavItemMobile({ to, label, icon: Icon, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors ${
          isActive ? 'text-indigo-600' : 'text-muted'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
          <span>{label}</span>
        </>
      )}
    </NavLink>
  );
}

export default function Sidebar() {
  return (
    <>
      {/* Desktop rail */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:shrink-0 lg:border-r lg:border-line lg:bg-surface lg:px-4 lg:py-6">
        <div className="flex items-center gap-2.5 px-2 pb-8">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-soft">
            <span className="text-lg">🧭</span>
          </div>
          <div>
            <p className="font-display text-sm font-semibold leading-tight text-ink">
              DSA Journal
            </p>
            <p className="text-[11px] text-muted">A2Z tracker</p>
          </div>
        </div>
        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <NavItemDesktop key={item.to} {...item} />
          ))}
        </nav>
        <div className="mt-auto rounded-xl2 bg-indigo-50 p-4 text-xs text-ink/70">
          <p className="font-display font-semibold text-ink">Keep going 🔥</p>
          <p className="mt-1 leading-relaxed">
            One topic a day builds the whole sheet by the end of the journey.
          </p>
        </div>
      </aside>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-surface/95 backdrop-blur lg:hidden">
        {NAV_ITEMS.map((item) => (
          <NavItemMobile key={item.to} {...item} />
        ))}
      </nav>
    </>
  );
}
