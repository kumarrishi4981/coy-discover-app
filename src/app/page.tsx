'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Header } from '@/components/Header';
import { TabBar, TabType } from '@/components/TabBar';
import { SwipeCard } from '@/components/SwipeCard';
import { ActionButtons } from '@/components/ActionButtons';
import { MatchModal } from '@/components/MatchModal';
import { MatchesView } from '@/components/MatchesView';
import { EmptyState } from '@/components/EmptyState';
import { HomePlaceholder } from '@/components/HomePlaceholder';
import { Profile, MatchItem, SwipeResponse } from '@/types';

export default function DiscoverPage() {
  const [activeTab, setActiveTab] = useState<TabType>('discover');
  const [feed, setFeed] = useState<Profile[]>([]);
  const [matches, setMatches] = useState<MatchItem[]>([]);
  const [loadingFeed, setLoadingFeed] = useState<boolean>(true);
  const [loadingMatches, setLoadingMatches] = useState<boolean>(false);
  const [matchedProfile, setMatchedProfile] = useState<Omit<Profile, 'hasLikedCurrentUser'> | null>(null);
  const [isResetting, setIsResetting] = useState<boolean>(false);
  const [isSwiping, setIsSwiping] = useState<boolean>(false);

  // Fetch Feed from Backend
  const loadFeed = useCallback(async () => {
    try {
      setLoadingFeed(true);
      const res = await fetch('/api/feed');
      const data = await res.json();
      if (data.success) {
        setFeed(data.profiles || []);
      }
    } catch (err) {
      console.error('Failed to load feed:', err);
    } finally {
      setLoadingFeed(false);
    }
  }, []);

  // Fetch Matches from Backend
  const loadMatches = useCallback(async () => {
    try {
      setLoadingMatches(true);
      const res = await fetch('/api/matches');
      const data = await res.json();
      if (data.success) {
        setMatches(data.matches || []);
      }
    } catch (err) {
      console.error('Failed to load matches:', err);
    } finally {
      setLoadingMatches(false);
    }
  }, []);

  useEffect(() => {
    loadFeed();
    loadMatches();
  }, [loadFeed, loadMatches]);

  // Handle Swipe Action
  const handleSwipe = async (direction: 'left' | 'right') => {
    if (feed.length === 0 || isSwiping) return;

    const currentCard = feed[0];
    setIsSwiping(true);

    // Optimistically advance card immediately for high responsiveness
    setFeed((prev) => prev.slice(1));

    try {
      const res = await fetch('/api/swipe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetUserId: currentCard.id,
          direction,
        }),
      });

      const data: SwipeResponse = await res.json();

      if (data.match && data.matchedProfile) {
        // Trigger Match Modal celebration!
        setMatchedProfile(data.matchedProfile);
        // Refresh matches
        loadMatches();
      }
    } catch (err) {
      console.error('Error recording swipe:', err);
    } finally {
      setIsSwiping(false);
    }
  };

  // Reset database for fresh demo
  const handleReset = async () => {
    try {
      setIsResetting(true);
      await fetch('/api/reset', { method: 'POST' });
      await loadFeed();
      await loadMatches();
    } catch (err) {
      console.error('Failed to reset:', err);
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between min-h-screen relative overflow-hidden bg-[#0D0E13]">
      {/* App Header */}
      <Header
        remainingCount={feed.length}
        onReset={handleReset}
        isResetting={isResetting}
      />

      {/* Main Content Area based on Active Tab */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {activeTab === 'home' && (
          <HomePlaceholder onGoToDiscover={() => setActiveTab('discover')} />
        )}

        {activeTab === 'matches' && (
          <MatchesView
            matches={matches}
            loading={loadingMatches}
            onBackToDiscover={() => setActiveTab('discover')}
          />
        )}

        {activeTab === 'discover' && (
          <div className="flex-1 flex flex-col justify-between p-4 relative">
            {loadingFeed ? (
              <div className="flex-1 flex flex-col items-center justify-center">
                <div className="w-10 h-10 border-3 border-pink-500 border-t-transparent rounded-full animate-spin mb-3" />
                <p className="text-xs text-neutral-400">Curating profiles near you...</p>
              </div>
            ) : feed.length === 0 ? (
              <EmptyState
                onReset={handleReset}
                isResetting={isResetting}
                onGoToMatches={() => setActiveTab('matches')}
                matchesCount={matches.length}
              />
            ) : (
              <div className="flex-1 flex flex-col justify-between">
                {/* Profile Card Deck */}
                <div className="relative w-full h-[540px] my-auto">
                  {/* Under card (stack effect) */}
                  {feed.length > 1 && (
                    <SwipeCard
                      key={feed[1].id}
                      profile={feed[1]}
                      onSwipe={handleSwipe}
                      isFrontCard={false}
                    />
                  )}

                  {/* Top card (interactive drag) */}
                  <SwipeCard
                    key={feed[0].id}
                    profile={feed[0]}
                    onSwipe={handleSwipe}
                    isFrontCard={true}
                  />
                </div>

                {/* Tactile Action Buttons for mobile & desktop */}
                <ActionButtons onSwipe={handleSwipe} disabled={isSwiping} />
              </div>
            )}
          </div>
        )}
      </main>

      {/* Celebration Match Modal */}
      <MatchModal
        matchedProfile={matchedProfile}
        onClose={() => setMatchedProfile(null)}
        onGoToMatches={() => {
          setMatchedProfile(null);
          setActiveTab('matches');
        }}
      />

      {/* Bottom Navigation */}
      <TabBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        matchesCount={matches.length}
      />
    </div>
  );
}
