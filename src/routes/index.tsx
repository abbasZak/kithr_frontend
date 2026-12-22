import AdminRoutes from './admin.routes';
import EmployeeRoutes from './employee.routes';
import PublicRoutes from './public.routes';

const AppRoutes = () => {
  return (
    <>
      <PublicRoutes />
      <AdminRoutes />
      <EmployeeRoutes />
    </>
  );
};

export default AppRoutes;