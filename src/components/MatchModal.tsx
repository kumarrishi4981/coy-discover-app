'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, MessageCircle, X, ShieldCheck } from 'lucide-react';
import { Profile } from '../types';

interface MatchModalProps {
  matchedProfile: Omit<Profile, 'hasLikedCurrentUser'> | null;
  onClose: () => void;
  onGoToMatches: () => void;
}

export const MatchModal: React.FC<MatchModalProps> = ({
  matchedProfile,
  onClose,
  onGoToMatches,
}) => {
  useEffect(() => {
    if (matchedProfile) {
      // Fire festive confetti
      const end = Date.now() + 1.2 * 1000;
      const colors = ['#FF3366', '#7928CA', '#FFFFFF', '#FF6584'];

      (function frame() {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: colors,
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: colors,
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      })();
    }
  }, [matchedProfile]);

  if (!matchedProfile) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="w-full max-w-sm rounded-3xl bg-gradient-to-b from-[#1E222D] to-[#12141A] p-6 text-center border border-pink-500/30 shadow-2xl relative overflow-hidden"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-neutral-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Glowing badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-500/30 text-pink-400 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Mutual Match Unlocked</span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight mb-1 bg-gradient-to-r from-[#FF3366] via-pink-400 to-[#9B51E0] bg-clip-text text-transparent">
            It&apos;s a Match!
          </h2>

          <p className="text-xs text-neutral-400 mb-6 max-w-[260px] mx-auto leading-relaxed">
            You and <span className="font-semibold text-white">{matchedProfile.name}</span> have both liked each other.
          </p>

          {/* Overlapping Avatars */}
          <div className="relative flex justify-center items-center h-28 mb-6">
            {/* Current user avatar placeholder */}
            <div className="w-20 h-20 rounded-full border-4 border-[#12141A] shadow-xl overflow-hidden -mr-4 z-10 bg-neutral-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80"
                alt="You"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Heart Badge in the middle */}
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#FF3366] to-[#7928CA] flex items-center justify-center z-30 shadow-lg -mx-2.5">
              <Heart className="w-4 h-4 fill-white text-white" />
            </div>

            {/* Matched User avatar */}
            <div className="w-20 h-20 rounded-full border-4 border-[#12141A] shadow-xl overflow-hidden -ml-4 z-10 bg-neutral-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={matchedProfile.photos[0]}
                alt={matchedProfile.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Privacy statement footer */}
          <div className="flex items-center justify-center gap-1.5 text-[11px] text-neutral-400 bg-black/40 py-2 px-3 rounded-xl mb-6 border border-white/5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Coy Promise: Secrets are never revealed unless mutual.</span>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col gap-2.5">
            <button
              onClick={() => {
                onClose();
                onGoToMatches();
              }}
              className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#FF3366] to-[#E62E5C] text-white font-semibold text-sm shadow-lg shadow-pink-500/25 hover:opacity-95 active:scale-98 transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Say Hello to {matchedProfile.name.split(' ')[0]}</span>
            </button>

            <button
              onClick={onClose}
              className="w-full py-2.5 px-4 rounded-2xl bg-white/5 hover:bg-white/10 text-neutral-300 font-medium text-xs transition-colors"
            >
              Keep Swiping
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
