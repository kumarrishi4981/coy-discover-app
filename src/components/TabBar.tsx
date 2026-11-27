'use client';

import React from 'react';
import { Home, Compass, MessageCircleHeart } from 'lucide-react';

export type TabType = 'home' | 'discover' | 'matches';

interface TabBarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  matchesCount: number;
}

export const TabBar: React.FC<TabBarProps> = ({ activeTab, setActiveTab, matchesCount }) => {
  return (
    <nav className="h-16 border-t border-[#1E222D] bg-[#101217]/95 backdrop-blur-lg flex items-center justify-around px-4 sticky bottom-0 z-30">
      {/* Placeholder Home tab as requested */}
      <button
        onClick={() => setActiveTab('home')}
        className={`flex flex-col items-center gap-1 transition-colors ${
          activeTab === 'home' ? 'text-white' : 'text-neutral-500 hover:text-neutral-300'
        }`}
      >
        <div className={`p-1 rounded-xl transition-all ${activeTab === 'home' ? 'text-[#FF3366]' : ''}`}>
          <Home className="w-5 h-5" />
        </div>
        <span className="text-[11px] font-medium tracking-tight">Home</span>
      </button>

      {/* Discover Tab (Core functionality) */}
      <button
        onClick={() => setActiveTab('discover')}
        className={`flex flex-col items-center gap-1 transition-colors relative ${
          activeTab === 'discover' ? 'text-[#FF3366]' : 'text-neutral-500 hover:text-neutral-300'
        }`}
      >
        <div className={`p-1 rounded-xl transition-all ${activeTab === 'discover' ? 'text-[#FF3366]' : ''}`}>
          <Compass className="w-5 h-5" />
        </div>
        <span className="text-[11px] font-medium tracking-tight">Discover</span>
        {activeTab === 'discover' && (
          <span className="absolute -bottom-1 w-1 h-1 rounded-full bg-[#FF3366]" />
        )}
      </button>

      {/* Matches Tab (Mutual matches only) */}
      <button
        onClick={() => setActiveTab('matches')}
        className={`flex flex-col items-center gap-1 transition-colors relative ${
          activeTab === 'matches' ? 'text-[#FF3366]' : 'text-neutral-500 hover:text-neutral-300'
        }`}
      >
        <div className="relative p-1 rounded-xl">
          <MessageCircleHeart className="w-5 h-5" />
          {matchesCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-gradient-to-r from-[#FF3366] to-[#7928CA] text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
              {matchesCount}
            </span>
          )}
        </div>
        <span className="text-[11px] font-medium tracking-tight">Matches</span>
        {activeTab === 'matches' && (
          <span className="absolute -bottom-1 w-1 h-1 rounded-full bg-[#FF3366]" />
        )}
      </button>
    </nav>
  );
};
