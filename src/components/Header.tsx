'use client';

import React from 'react';
import { Flame, RotateCcw, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  remainingCount: number;
  onReset: () => void;
  isResetting: boolean;
}

export const Header: React.FC<HeaderProps> = ({ remainingCount, onReset, isResetting }) => {
  return (
    <header className="px-4 py-3 border-b border-[#1E222D] flex items-center justify-between bg-[#101217]/90 backdrop-blur-md sticky top-0 z-30">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#FF3366] to-[#7928CA] flex items-center justify-center shadow-lg shadow-pink-500/20">
          <Flame className="w-5 h-5 text-white fill-white" />
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-white to-neutral-400 bg-clip-text text-transparent">
              coy
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-pink-500/10 text-pink-400 border border-pink-500/20">
              Discover
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 bg-[#1A1D24] px-2.5 py-1 rounded-full border border-[#272B36] text-xs text-neutral-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-[11px] font-medium">Zero-Leak</span>
        </div>

        <button
          onClick={onReset}
          disabled={isResetting}
          title="Reset Seed Demo"
          className="p-1.5 rounded-full bg-[#1A1D24] text-neutral-400 hover:text-white hover:bg-[#252A36] border border-[#272B36] transition-all disabled:opacity-50"
        >
          <RotateCcw className={`w-4 h-4 ${isResetting ? 'animate-spin' : ''}`} />
        </button>
      </div>
    </header>
  );
};
