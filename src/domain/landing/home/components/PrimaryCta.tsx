import { Link } from 'react-router-dom';
import useAuth from '@/hooks/useAuth';

/* Visitors are sent to sign-up; people already signed in go to their portal. */
const PrimaryCta = ({ compact = false }: { compact?: boolean }) => {
  const { user, isAuthenticated } = useAuth();
  const signedIn = isAuthenticated && user;
  const portal = user?.role === 'employee' ? '/employee/dashboard' : '/admin/dashboard';

  return (
    <Link
      to={signedIn ? portal : '/registration'}
      className={
        'inline-flex min-h-11 items-center justify-center rounded-xl bg-[#2FD39A] font-bold text-[#141D2E] ' +
        'transition-colors hover:bg-[#5BE3B4] focus-visible:outline-2 focus-visible:outline-offset-4 ' +
        `focus-visible:outline-white ${compact ? 'px-4 text-sm' : 'px-6 py-3.5 text-base'}`
      }
    >
      {signedIn ? 'Go to dashboard' : compact ? 'Get started' : 'Create your organization'}
    </Link>
  );
};

export default PrimaryCta;
