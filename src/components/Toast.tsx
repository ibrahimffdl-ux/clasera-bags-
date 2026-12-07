/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext.tsx';

export const Toast: React.FC = () => {
  const { toastMessage } = useStore();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
    >
      <div className="bg-[#1C1C1C] text-[#F8F5F0] border border-[#C8A96A] px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs font-medium animate-fadeIn">
        <Sparkles className="w-4 h-4 text-[#C8A96A] shrink-0" />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
};
