'use client';

import React from 'react';
import { X, Heart, Undo2, Flame } from 'lucide-react';

interface ActionButtonsProps {
  onSwipe: (direction: 'left' | 'right') => void;
  disabled: boolean;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({ onSwipe, disabled }) => {
  return (
    <div className="flex items-center justify-center gap-6 py-4 px-6 z-20">
      {/* Pass / Nope Button */}
      <button
        onClick={() => onSwipe('left')}
        disabled={disabled}
        aria-label="Pass"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#1A1D24] border border-[#272B36] text-rose-500 shadow-xl shadow-rose-950/20 hover:scale-105 active:scale-95 hover:bg-rose-500/10 hover:border-rose-500/40 transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none"
      >
        <X className="w-7 h-7 stroke-[2.5] transition-transform group-hover:rotate-90 duration-200" />
        <span className="sr-only">Pass</span>
      </button>

      {/* Like Button */}
      <button
        onClick={() => onSwipe('right')}
        disabled={disabled}
        aria-label="Like / Crush"
        className="group relative flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-[#FF3366] to-[#E62E5C] text-white shadow-xl shadow-pink-500/30 hover:scale-110 active:scale-95 transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none"
      >
        <Heart className="w-8 h-8 fill-white stroke-white transition-transform group-hover:scale-110 duration-200" />
        <span className="sr-only">Like</span>
      </button>
    </div>
  );
};
