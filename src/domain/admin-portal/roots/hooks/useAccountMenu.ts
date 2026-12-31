import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getAdminHome } from '@/config/access.ts';
import useAuth from '@/hooks/useAuth.ts';

export function useAccountMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    if (!isOpen) return;

    const closeOutside = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);

    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isOpen]);

  const adminHome = getAdminHome(user);

  return {
    menuRef,
    isOpen,
    toggle: () => setIsOpen((current) => !current),
    // Only people with some admin access have two views to switch between
    adminHome,
    isEmployeeView: pathname.startsWith('/employee'),
  };
}
