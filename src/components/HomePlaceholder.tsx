'use client';

import React from 'react';
import { Compass, Sparkles } from 'lucide-react';

interface HomePlaceholderProps {
  onGoToDiscover: () => void;
}

export const HomePlaceholder: React.FC<HomePlaceholderProps> = ({ onGoToDiscover }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-3xl bg-[#1A1D24] border border-[#272B36] flex items-center justify-center mb-4 text-neutral-400">
        <Sparkles className="w-8 h-8 text-neutral-500" />
      </div>

      <h3 className="text-lg font-bold text-white mb-2">Home Tab (Placeholder)</h3>
      <p className="text-xs text-neutral-400 max-w-xs mb-6 leading-relaxed">
        As specified in the Coy assignment guidelines, the Home tab remains blank while all core swipe &amp; match discovery logic lives in the &ldquo;Discover&rdquo; tab.
      </p>

      <button
        onClick={onGoToDiscover}
        className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#FF3366] to-[#E62E5C] text-white text-xs font-semibold shadow-lg shadow-pink-500/25 flex items-center gap-2 hover:opacity-95 transition-all"
      >
        <Compass className="w-4 h-4" />
        <span>Open Discover Tab</span>
      </button>
    </div>
  );
};
