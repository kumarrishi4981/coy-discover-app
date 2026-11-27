'use client';

import React from 'react';
import { Compass, RotateCcw, Heart, Sparkles, CheckCircle2 } from 'lucide-react';

interface EmptyStateProps {
  onReset: () => void;
  isResetting: boolean;
  onGoToMatches: () => void;
  matchesCount: number;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  onReset,
  isResetting,
  onGoToMatches,
  matchesCount,
}) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
      <div className="relative mb-6">
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-pink-500/20 to-purple-500/20 flex items-center justify-center border border-pink-500/30">
          <Compass className="w-12 h-12 text-pink-400 animate-spin" style={{ animationDuration: '12s' }} />
        </div>
        <span className="absolute bottom-0 right-0 p-1.5 rounded-full bg-emerald-500 text-white shadow-lg">
          <CheckCircle2 className="w-4 h-4" />
        </span>
      </div>

      <h3 className="text-xl font-extrabold text-white mb-2">You&apos;re All Caught Up!</h3>
      <p className="text-xs text-neutral-400 max-w-xs mb-6 leading-relaxed">
        You&apos;ve swiped through all available profiles in your area. As per Coy&apos;s privacy model, swiped profiles never appear again.
      </p>

      {matchesCount > 0 && (
        <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-pink-500/20 max-w-xs w-full flex items-center justify-between">
          <div className="text-left">
            <p className="text-xs font-semibold text-white">Mutual Matches Found</p>
            <p className="text-[11px] text-pink-400">You have {matchesCount} mutual crush{matchesCount > 1 ? 'es' : ''}!</p>
          </div>
          <button
            onClick={onGoToMatches}
            className="px-3 py-1.5 rounded-xl bg-pink-500 text-white text-xs font-semibold hover:bg-pink-600 transition-colors shadow-md"
          >
            View
          </button>
        </div>
      )}

      <div className="flex flex-col gap-3 w-full max-w-xs">
        <button
          onClick={onReset}
          disabled={isResetting}
          className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#FF3366] to-[#E62E5C] text-white font-semibold text-xs shadow-lg shadow-pink-500/25 hover:opacity-95 active:scale-98 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <RotateCcw className={`w-4 h-4 ${isResetting ? 'animate-spin' : ''}`} />
          <span>{isResetting ? 'Resetting Feed...' : 'Reset Demo Feed (30+ Profiles)'}</span>
        </button>

        <p className="text-[10px] text-neutral-500">
          Resetting restores all mock profiles and mutual match triggers for demo evaluation.
        </p>
      </div>
    </div>
  );
};
