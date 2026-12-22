import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Building2,
  CalendarCheck,
  CalendarDays,
  BarChart3,
  Settings,
  LogOut,
  ChevronRight,
  type LucideIcon,
} from 'lucide-react';

/*
  ─────────────────────────────────────────────
  EDIT ME: navigation items
  Only /admin/dashboard, /admin/attendance, and /admin/departments
  are confirmed routes; point the others at your real routes as needed.
  ─────────────────────────────────────────────
*/
interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  end?: boolean;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard, end: true },
    ],
  },
  {
    title: 'People',
    items: [
      { label: 'Employees', to: '/admin/employees', icon: Users },
      { label: 'Departments', to: '/admin/departments', icon: Building2 },
    ],
  },
  {
    title: 'Time & Leave',
    items: [
      { label: 'Attendance', to: '/admin/attendance', icon: CalendarCheck },
      { label: 'Leave requests', to: '/admin/leave', icon: CalendarDays },
    ],
  },
  {
    title: 'Workspace',
    items: [
      { label: 'Reports', to: '/admin/reports', icon: BarChart3 },
      { label: 'Settings', to: '/admin/settings', icon: Settings },
    ],
  },
];

/*
  KithHR mark: three rising bars, the tallest in brand emerald green.
  Swap this component for an <img> once you have a transparent SVG/PNG export.
*/
function LogoMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <rect x="0" y="15" width="7" height="13" rx="2.2" fill="#C9D3E3" fillOpacity="0.5" />
      <rect x="10.5" y="8" width="7" height="20" rx="2.2" fill="#C9D3E3" fillOpacity="0.85" />
      <rect x="21" y="0" width="7" height="28" rx="2.2" fill="#0F9D6B" />
    </svg>
  );
}

function Sidebar() {
  const navigate = useNavigate();

  // Matches the token the registration flow stores.
  // Replace with your existing logout handler if you have one.
  const handleSignOut = () => {
    sessionStorage.removeItem('authToken');
    navigate('/login', { replace: true });
  };

  return (
    <aside
      aria-label="Primary"
      className="sticky top-0 flex h-screen w-[72px] shrink-0 self-start flex-col bg-[#141D2E] text-slate-300 lg:w-64"
    >
      {/* Brand Header */}
      <div className="flex h-[72px] items-center justify-center gap-3 border-b border-white/[0.06] px-4 lg:justify-start lg:px-6">
        <LogoMark className="h-8 w-8 shrink-0" />
        <div className="hidden min-w-0 lg:block">
          <p className="text-[1.15rem] font-extrabold leading-tight tracking-tight text-white">
            Kith<span className="font-medium text-slate-300">HR</span>
          </p>
          <p className="text-[11px] font-medium text-slate-400">
            Human Resources
          </p>
        </div>
      </div>

      {/* Navigation */}
      {/* Navigation */}
<nav className="sidebar-scroll flex-1 overflow-y-auto px-3 py-4 lg:px-4">
  {navGroups.map((group, index) => (
    <div key={group.title} className={index === 0 ? '' : 'mt-5'}>
            <p className="mb-2 hidden px-3 text-[10px] font-bold uppercase tracking-[1.4px] text-slate-500 lg:block">
              {group.title}
            </p>

            {/* Divider stands in for group label on collapsed icon rail */}
            {index !== 0 && (
              <div className="mx-3 mb-3 h-px bg-white/[0.06] lg:hidden" />
            )}

            <ul className="space-y-1">
              {group.items.map(({ label, to, icon: Icon, end }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    title={label}
                    className={({ isActive }) =>
                      `group relative flex items-center justify-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D6B]/60 lg:justify-start ${
                        isActive
                          ? 'bg-white/[0.08] text-white shadow-sm'
                          : 'text-slate-400 hover:bg-white/[0.05] hover:text-slate-100'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {/* Active left-edge emerald bar */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-3 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-[#0F9D6B] transition-opacity lg:-left-4 ${
                            isActive ? 'opacity-100' : 'opacity-0'
                          }`}
                        />

                        <Icon
                          size={19}
                          strokeWidth={isActive ? 2.2 : 1.9}
                          className={`shrink-0 transition-colors ${
                            isActive
                              ? 'text-[#2FD39A]'
                              : 'text-slate-500 group-hover:text-slate-300'
                          }`}
                        />

                        <span className="sr-only flex-1 lg:not-sr-only">
                          {label}
                        </span>

                        <ChevronRight
                          size={15}
                          className={`hidden shrink-0 transition-all lg:block ${
                            isActive
                              ? 'translate-x-0 text-[#2FD39A] opacity-90'
                              : '-translate-x-1 text-slate-500 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Account & Sign Out */}
      <div className="border-t border-white/[0.06] p-3 lg:p-4">
        <div className="flex items-center justify-center gap-3 rounded-xl p-2 lg:justify-start lg:bg-white/[0.04]">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0F9D6B] text-sm font-bold text-white"
          >
            A
          </span>

          <div className="hidden min-w-0 flex-1 lg:block">
            <p className="truncate text-sm font-semibold text-white">
              Admin User
            </p>
            <p className="truncate text-xs text-slate-400">
              Organization admin
            </p>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            title="Sign out"
            aria-label="Sign out"
            className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D6B]/60 lg:flex"
          >
            <LogOut size={17} />
          </button>
        </div>

        {/* Sign out button on collapsed icon rail */}
        <button
          type="button"
          onClick={handleSignOut}
          title="Sign out"
          aria-label="Sign out"
          className="mx-auto mt-2 flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D6B]/60 lg:hidden"
        >
          <LogOut size={17} />
        </button>

        <p className="mt-4 hidden text-center text-[10px] text-slate-500 lg:block">
          KithHR Management System
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;