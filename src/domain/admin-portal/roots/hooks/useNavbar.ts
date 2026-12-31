import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getRoleLabel } from '@/config/access.ts';
import useAuth from '@/hooks/useAuth.ts';

export function useNavbar(viewLabel?: string) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const navigate = useNavigate();
  const { user, logOut } = useAuth();

  const handleLogout = () => {
    logOut();
    navigate('/login', { replace: true });
  };

  const roleLabel = viewLabel ?? getRoleLabel(user);

  return {
    name: user?.name || roleLabel,
    roleLabel,
    isDropdownOpen,
    setIsDropdownOpen,
    handleLogout,
  };
}
