import { useNavigate } from 'react-router-dom';

export function useSidebar() {
  const navigate = useNavigate();

  // Matches the token the registration flow stores.
  // Replace with your existing logout handler if you have one.
  const handleSignOut = () => {
    sessionStorage.removeItem('authToken');
    navigate('/login', { replace: true });
  };

  return {
    handleSignOut,
  };
}
