import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Building2,
  CalendarCheck,
  CalendarDays,
  BarChart3,
  Settings,
  LogOut,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { canOpenPage, getRoleLabel } from '@/config/access.ts';
import useAuth from '@/hooks/useAuth.ts';
import { useSidebar } from '../hooks/useSidebar.ts';
import AccountMenu from './AccountMenu.tsx';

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

export interface NavGroup {
  title?: string;
  items: NavItem[];
}

const adminNavGroups: NavGroup[] = [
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
      { label: 'Roles and access', to: '/admin/roles', icon: ShieldCheck },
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
      <rect x="21" y="0" width="7" height="28" rx="2.2" fill="#2FD39A" />
    </svg>
  );
}

interface SidebarProps {
  navGroups?: NavGroup[];
  roleLabel?: string;
}

function Sidebar({ navGroups, roleLabel: viewLabel }: SidebarProps) {
  const { handleSignOut } = useSidebar();
  const { user } = useAuth();
  const roleLabel = viewLabel ?? getRoleLabel(user);
  const name = user?.name || roleLabel;
  const visibleGroups =
    navGroups ??
    adminNavGroups
      .map((group) => ({ ...group, items: group.items.filter(({ to }) => canOpenPage(user, to)) }))
      .filter((group) => group.items.length > 0);

  return (
    <aside
      aria-label="Primary"
      className="relative z-40 flex w-[72px] shrink-0 flex-col text-slate-300 lg:w-64"
    >
      {/* Brand Header */}
      <div className="flex h-[72px] items-center justify-center gap-3 px-4 lg:justify-start lg:px-6">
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
      <nav className="sidebar-scroll flex-1 overflow-y-auto px-3 py-3">
        {visibleGroups.map((group, index) => (
          <div key={group.title ?? index} className={index === 0 ? '' : 'mt-6'}>
            {group.title && (
              <p className="mb-1.5 hidden px-3 text-xs font-medium text-slate-400 lg:block">
                {group.title}
              </p>
            )}

            {/* Divider stands in for group label on collapsed icon rail */}
            {index !== 0 && <div className="mx-3 mb-3 h-px bg-white/10 lg:hidden" />}

            <ul className="space-y-1">
              {group.items.map(({ label, to, icon: Icon, end }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    title={label}
                    className={({ isActive }) =>
                      `group flex items-center justify-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-mint lg:justify-start ${
                        isActive
                          ? 'bg-mint font-semibold text-ink'
                          : 'text-slate-300 hover:bg-white/[0.07] hover:text-white'
                      }`
                    }
                  >
                    <Icon size={19} aria-hidden="true" className="shrink-0" />
                    <span className="sr-only lg:not-sr-only">{label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Account & Sign Out */}
      <div className="p-3">
        <div className="flex items-center justify-center gap-1 rounded-xl lg:justify-start lg:bg-white/[0.04] lg:pr-2">
          <AccountMenu name={name} roleLabel={roleLabel} />

          <button
            type="button"
            onClick={handleSignOut}
            title="Sign out"
            aria-label="Sign out"
            className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint lg:flex"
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
          className="mx-auto mt-2 flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint lg:hidden"
        >
          <LogOut size={17} />
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
