import {
  Search,
  Bell,
  User,
  ChevronDown,
  LogOut,
} from 'lucide-react';
import { useNavbar } from '../hooks/useNavbar.ts';

interface NavbarProps {
  /* Shown instead of the user's role, for example in the employee view. */
  viewLabel?: string;
}

function Navbar({ viewLabel }: NavbarProps) {
  const { name, roleLabel, isDropdownOpen, setIsDropdownOpen, handleLogout } = useNavbar(viewLabel);

  return (
    <nav className="relative z-30 flex h-[68px] shrink-0 items-center justify-between gap-4 px-4 sm:px-8 lg:px-10">
      {/* Search Bar */}
      <div className="relative w-full max-w-md">
        <Search
          size={18}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
        />

        <input
          type="text"
          placeholder="Search anything..."
          className="w-full rounded-xl border border-transparent bg-white/70 py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-muted outline-none transition focus:border-leaf focus:bg-white focus:ring-3 focus:ring-mint/25"
        />
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3 lg:gap-4">
        {/* Notification Bell */}
        <button
          type="button"
          className="relative flex h-10 w-10 items-center justify-center rounded-lg text-body transition hover:bg-white/70 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf"
          aria-label="Notifications"
        >
          <Bell size={20} strokeWidth={1.9} />

          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        {/* Subtle vertical divider */}
        <div className="hidden h-7 w-px bg-ink/10 sm:block" />

        {/* User Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf"
            aria-expanded={isDropdownOpen}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-leaf">
              <User size={19} strokeWidth={2} />
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold leading-tight text-ink">
                {name}
              </p>
              <p className="text-xs text-body">
                {roleLabel}
              </p>
            </div>

            <ChevronDown
              size={16}
              className={`text-body transition-transform duration-200 ${
                isDropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute right-0 top-full z-50 mt-2 w-56 panel p-1.5 shadow-lg shadow-pine/10">
              <div className="mb-1 border-b border-line px-3 py-2.5">
                <p className="text-sm font-semibold text-ink">
                  {name}
                </p>
                <p className="text-xs text-body">
                  {roleLabel}
                </p>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
              >
                <LogOut size={17} strokeWidth={1.9} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
