import { useState } from 'react';

export function useNavbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleLogout = () => {
    // Add logout functionality here later
    console.log('Logout clicked');
  };

  return {
    isDropdownOpen,
    setIsDropdownOpen,
    handleLogout,
  };
}
