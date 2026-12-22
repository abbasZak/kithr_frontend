import { Routes, Route } from 'react-router-dom';

import HomePage from '@/domain/landing/home/page/HomePage';
import LoginPage from '@/domain/landing/auth/login/LoginPage';

const PublicRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
    </Routes>
  );
};

export default PublicRoutes;