import { Outlet } from 'react-router-dom';
import Sidebar from '@/domain/admin-portal/roots/components/sidebar.tsx';
import Navbar from '@/domain/admin-portal/roots/components/Navbar.tsx';

function AdminLayout() {
  return (
    <div
      className="flex min-h-screen bg-[#F6F8FB] text-[#1E2A3F]"
      style={{
        fontFamily:
          "'Plus Jakarta Sans', 'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
      }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#1E2A3F] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Sidebar />

      <div className="min-w-0 flex-1">
        <Navbar />

        <main
          id="main-content"
          className="mx-auto w-full max-w-[1440px] p-5 sm:p-8 lg:px-10 lg:py-9"
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;