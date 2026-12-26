import { useState } from 'react';

export function usePasswordVisibility() {
  const [visible, setVisible] = useState(false);

  const toggleVisible = () => setVisible((v) => !v);

  return { visible, toggleVisible };
}
