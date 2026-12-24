import { Link } from 'react-router-dom';
import useAuth from '@/hooks/useAuth';
import Brand from './Brand';
import PrimaryCta from './PrimaryCta';

const LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#security', label: 'Data separation' },
  { href: '#start', label: 'Getting started' },
  { href: '#questions', label: 'Questions' },
];

const linkClass =
  'inline-flex min-h-11 items-center rounded text-sm font-medium text-slate-300 hover:text-white ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

const LandingHeader = () => {
  const { isAuthenticated } = useAuth();

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#141D2E]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" aria-label="KithHR home">
          <Brand />
        </Link>

        <nav aria-label="Page sections" className="hidden gap-8 lg:flex">
          {LINKS.map(({ href, label }) => (
            <a key={href} href={href} className={linkClass}>
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 sm:gap-6">
          {!isAuthenticated && (
            <Link to="/login" className={linkClass}>
              Sign in
            </Link>
          )}
          <PrimaryCta compact />
        </div>
      </div>
    </header>
  );
};

export default LandingHeader;
