'use client';

import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { MapPin, GraduationCap, Sparkles, Heart, X, ChevronRight, ChevronLeft } from 'lucide-react';
import { Profile } from '../types';

interface SwipeCardProps {
  profile: Profile;
  onSwipe: (direction: 'left' | 'right') => void;
  isFrontCard: boolean;
}

export const SwipeCard: React.FC<SwipeCardProps> = ({ profile, onSwipe, isFrontCard }) => {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [showFullBio, setShowFullBio] = useState(false);

  // Motion values for smooth drag
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-18, 18]);

  // Opacities for LIKE and NOPE badges based on drag distance
  const likeOpacity = useTransform(x, [20, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-20, -100], [0, 1]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 100;
    const velocity = info.velocity.x;

    if (info.offset.x > threshold || velocity > 500) {
      onSwipe('right');
    } else if (info.offset.x < -threshold || velocity < -500) {
      onSwipe('left');
    }
  };

  const nextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (photoIndex < profile.photos.length - 1) {
      setPhotoIndex((prev) => prev + 1);
    }
  };

  const prevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (photoIndex > 0) {
      setPhotoIndex((prev) => prev - 1);
    }
  };

  return (
    <motion.div
      style={{
        x: isFrontCard ? x : 0,
        rotate: isFrontCard ? rotate : 0,
        zIndex: isFrontCard ? 10 : 0,
      }}
      drag={isFrontCard ? 'x' : false}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.9}
      onDragEnd={isFrontCard ? handleDragEnd : undefined}
      animate={
        isFrontCard
          ? { scale: 1, y: 0, opacity: 1 }
          : { scale: 0.95, y: 14, opacity: 0.6 }
      }
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className="absolute top-0 left-0 w-full h-[540px] rounded-3xl overflow-hidden shadow-2xl border border-[#272B36] bg-[#16181F] cursor-grab active:cursor-grabbing select-none"
    >
      {/* Background Photo */}
      <div className="relative w-full h-full bg-[#12141A]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={profile.photos[photoIndex] || profile.photos[0]}
          alt={profile.name}
          className="w-full h-full object-cover pointer-events-none"
          loading="eager"
        />

        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-[#0B0C10]/40 to-black/20" />

        {/* Multi-photo indicators */}
        {profile.photos.length > 1 && (
          <div className="absolute top-3 inset-x-4 flex gap-1.5 z-20">
            {profile.photos.map((_, idx) => (
              <div
                key={idx}
                className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                  idx === photoIndex ? 'bg-white shadow-sm' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        )}

        {/* Tap areas for switching photos */}
        {profile.photos.length > 1 && (
          <>
            <button
              onClick={prevPhoto}
              className="absolute left-0 top-0 bottom-36 w-1/3 z-10 opacity-0 hover:opacity-100 flex items-center justify-start pl-2 transition-opacity"
              aria-label="Previous photo"
            >
              {photoIndex > 0 && (
                <span className="p-1.5 rounded-full bg-black/40 text-white backdrop-blur-sm">
                  <ChevronLeft className="w-5 h-5" />
                </span>
              )}
            </button>
            <button
              onClick={nextPhoto}
              className="absolute right-0 top-0 bottom-36 w-1/3 z-10 opacity-0 hover:opacity-100 flex items-center justify-end pr-2 transition-opacity"
              aria-label="Next photo"
            >
              {photoIndex < profile.photos.length - 1 && (
                <span className="p-1.5 rounded-full bg-black/40 text-white backdrop-blur-sm">
                  <ChevronRight className="w-5 h-5" />
                </span>
              )}
            </button>
          </>
        )}

        {/* LIKE Stamp overlay on Drag Right */}
        <motion.div
          style={{ opacity: likeOpacity }}
          className="absolute top-8 right-6 z-30 pointer-events-none rotate-12 border-4 border-emerald-400 bg-emerald-500/20 backdrop-blur-sm text-emerald-400 font-black text-2xl tracking-widest px-4 py-1.5 rounded-xl shadow-lg"
        >
          LIKE
        </motion.div>

        {/* NOPE / PASS Stamp overlay on Drag Left */}
        <motion.div
          style={{ opacity: nopeOpacity }}
          className="absolute top-8 left-6 z-30 pointer-events-none -rotate-12 border-4 border-rose-500 bg-rose-500/20 backdrop-blur-sm text-rose-400 font-black text-2xl tracking-widest px-4 py-1.5 rounded-xl shadow-lg"
        >
          PASS
        </motion.div>

        {/* Card Content Footer */}
        <div className="absolute bottom-0 inset-x-0 p-5 z-20 flex flex-col justify-end text-white">
          {/* Name & Age */}
          <div className="flex items-baseline gap-2 mb-1">
            <h2 className="text-2xl font-bold tracking-tight text-white drop-shadow-md">
              {profile.name}
            </h2>
            <span className="text-2xl font-normal text-neutral-300">
              {profile.age}
            </span>
            <span className="ml-auto inline-flex items-center gap-1 text-[11px] font-medium bg-white/10 backdrop-blur-md px-2 py-0.5 rounded-full text-neutral-200 border border-white/10">
              <Sparkles className="w-3 h-3 text-pink-400" />
              {profile.distanceKm} km away
            </span>
          </div>

          {/* College and City */}
          <div className="flex flex-wrap items-center gap-2 mb-2.5 text-xs text-neutral-300">
            <div className="flex items-center gap-1 bg-black/30 backdrop-blur-md px-2 py-1 rounded-md border border-white/5">
              <GraduationCap className="w-3.5 h-3.5 text-pink-400 shrink-0" />
              <span className="truncate max-w-[180px]">{profile.college}</span>
            </div>
            <div className="flex items-center gap-1 bg-black/30 backdrop-blur-md px-2 py-1 rounded-md border border-white/5">
              <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              <span>{profile.city}</span>
            </div>
          </div>

          {/* Bio */}
          <p
            onClick={() => setShowFullBio(!showFullBio)}
            className={`text-xs text-neutral-200/90 leading-relaxed mb-3 transition-all ${
              showFullBio ? '' : 'line-clamp-2'
            }`}
          >
            {profile.bio}
          </p>

          {/* Interests Tags */}
          <div className="flex flex-wrap gap-1.5">
            {profile.interests.map((interest, idx) => (
              <span
                key={idx}
                className="text-[11px] font-medium bg-white/15 backdrop-blur-md text-neutral-100 px-2.5 py-0.5 rounded-full border border-white/10"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
