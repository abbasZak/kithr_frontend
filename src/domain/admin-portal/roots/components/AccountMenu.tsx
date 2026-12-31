import { Link } from 'react-router-dom';
import { ArrowLeftRight, ChevronsUpDown } from 'lucide-react';
import { useAccountMenu } from '../hooks/useAccountMenu.ts';

interface AccountMenuProps {
  name: string;
  roleLabel: string;
}

function AccountMenu({ name, roleLabel }: AccountMenuProps) {
  const { menuRef, isOpen, toggle, adminHome, isEmployeeView } = useAccountMenu();

  const profile = (
    <>
      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint text-sm font-bold text-ink"
      >
        {name.charAt(0).toUpperCase()}
      </span>
      <span className="hidden min-w-0 flex-1 text-left lg:block">
        <span className="block truncate text-sm font-semibold text-white">{name}</span>
        <span className="block truncate text-xs text-slate-400">{roleLabel}</span>
      </span>
    </>
  );

  if (!adminHome) {
    return <div className="flex min-w-0 flex-1 items-center justify-center gap-3 p-2">{profile}</div>;
  }

  return (
    <div ref={menuRef} className="relative min-w-0 flex-1">
      {isOpen && (
        <div
          id="account-menu"
          className="absolute bottom-full left-0 mb-2 w-56 rounded-xl border border-white/10 bg-ink-soft p-1.5 shadow-xl"
        >
          {/* The employee side asks for onboarding first if there is no record yet */}
          <Link
            to={isEmployeeView ? adminHome : '/employee/dashboard'}
            className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-mint"
          >
            <ArrowLeftRight size={17} className="text-mint" />
            {isEmployeeView ? 'Switch to admin' : 'Switch to employee'}
          </Link>
        </div>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        aria-controls="account-menu"
        aria-label={`Account: ${name}, ${roleLabel}`}
        className="flex w-full items-center justify-center gap-3 rounded-xl p-2 transition hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-mint"
      >
        {profile}
        <ChevronsUpDown size={15} className="hidden shrink-0 text-slate-400 lg:block" />
      </button>
    </div>
  );
}

export default AccountMenu;
