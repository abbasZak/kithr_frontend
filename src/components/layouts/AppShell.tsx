import type { ReactNode } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

interface AppShellProps {
  sidebar: ReactNode;
  navbar: ReactNode;
  /* Widest the page content can get. */
  widthClass: string;
}

/* A dark frame holding the sidebar, with the page as a rounded canvas inside it. */
function AppShell({ sidebar, navbar, widthClass }: AppShellProps) {
  const { pathname } = useLocation();

  return (
    <div className="flex h-dvh overflow-hidden bg-ink font-sans text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>

      {sidebar}

      <div className="canvas my-2 mr-2 flex min-w-0 flex-1 flex-col overflow-hidden rounded-3xl">
        {navbar}

        {/* A new key for each page, so it opens scrolled to the top */}
        <main
          key={pathname}
          id="main-content"
          tabIndex={-1}
          className="min-h-0 flex-1 overflow-y-auto outline-none"
        >
          <div className={`animate-rise mx-auto w-full px-4 pb-10 pt-5 sm:px-8 lg:px-10 ${widthClass}`}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default AppShell;
