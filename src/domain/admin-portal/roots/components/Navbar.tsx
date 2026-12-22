import { useState } from 'react';
import {
  Search,
  Bell,
  User,
  ChevronDown,
  LogOut,
} from 'lucide-react';

function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleLogout = () => {
    // Add logout functionality here later
    console.log('Logout clicked');
  };

  return (
    <nav className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white px-4 lg:px-8">
      {/* Search Bar */}
      <div className="relative w-full max-w-md">
        <Search
          size={18}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]"
        />

        <input
          type="text"
          placeholder="Search anything..."
          className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-2.5 pl-10 pr-4 text-sm text-[#141D2E] placeholder:text-[#94A3B8] outline-none transition focus:border-[#0F9D6B] focus:bg-white focus:ring-2 focus:ring-[#0F9D6B]/15"
        />
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3 lg:gap-4">
        {/* Notification Bell */}
        <button
          type="button"
          className="relative flex h-10 w-10 items-center justify-center rounded-lg text-[#64748B] transition hover:bg-[#F1F5F9] hover:text-[#141D2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D6B]/60"
          aria-label="Notifications"
        >
          <Bell size={20} strokeWidth={1.9} />

          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        {/* Subtle vertical divider */}
        <div className="hidden h-7 w-px bg-[#E2E8F0] sm:block" />

        {/* User Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D6B]/60"
            aria-expanded={isDropdownOpen}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#0F9D6B] ring-1 ring-[#0F9D6B]/15">
              <User size={19} strokeWidth={2} />
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold leading-tight text-[#141D2E]">
                Admin User
              </p>
              <p className="text-xs text-[#64748B]">
                Administrator
              </p>
            </div>

            <ChevronDown
              size={16}
              className={`text-[#64748B] transition-transform duration-200 ${
                isDropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute right-0 top-full z-50 mt-2 w-56 rounded-xl border border-[#E2E8F0] bg-white p-1.5 shadow-lg shadow-[#141D2E]/5">
              <div className="mb-1 border-b border-[#E2E8F0] px-3 py-2.5">
                <p className="text-sm font-semibold text-[#141D2E]">
                  Admin User
                </p>
                <p className="text-xs text-[#64748B]">
                  Administrator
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