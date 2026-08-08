'use client';

import { useEffect, useState } from 'react';

export function FooterRevealWrapper({ children }: { children: React.ReactNode }) {
  const [vh, setVh] = useState(0);

  useEffect(() => {
    const update = () => setVh(window.innerHeight);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return (
    <div
      className="relative z-10 bg-[#F8FAFC]"
      style={{ marginBottom: vh }}
    >
      {children}
    </div>
  );
}
