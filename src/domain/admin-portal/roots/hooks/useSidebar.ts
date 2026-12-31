import { useNavigate } from 'react-router-dom';
import useAuth from '@/hooks/useAuth.ts';

export function useSidebar() {
  const navigate = useNavigate();
  const { logOut } = useAuth();

  const handleSignOut = () => {
    logOut();
    navigate('/login', { replace: true });
  };

  return {
    handleSignOut,
  };
}
