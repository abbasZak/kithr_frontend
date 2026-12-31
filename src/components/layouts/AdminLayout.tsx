import Sidebar from '@/domain/admin-portal/roots/components/sidebar.tsx';
import Navbar from '@/domain/admin-portal/roots/components/Navbar.tsx';
import AppShell from './AppShell.tsx';

function AdminLayout() {
  return <AppShell sidebar={<Sidebar />} navbar={<Navbar />} widthClass="max-w-[1440px]" />;
}

export default AdminLayout;
