/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { ClaseraLogo } from './PaisleyMotif.tsx';

export const PageLoader: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#6D1F2A] transition-opacity duration-300"
      style={{ animation: 'fadeOut 0.3s ease-out 0.9s forwards' }}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center animate-pulse">
        <ClaseraLogo inverted size="lg" />
        <p className="mt-4 text-xs tracking-[0.25em] uppercase text-[#C8A96A] font-light">
          Where Traditional Meets Elegance
        </p>
        <div className="mt-6 w-32 h-[1px] bg-gradient-to-r from-transparent via-[#C8A96A] to-transparent" />
      </div>
      <style>{`
        @keyframes fadeOut {
          to {
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
          }
        }
      `}</style>
    </div>
  );
};
