'use client';

import React, { useState } from 'react';
import { MatchItem } from '../types';
import { MessageCircle, Heart, Sparkles, MapPin, GraduationCap, ArrowLeft, Shield } from 'lucide-react';

interface MatchesViewProps {
  matches: MatchItem[];
  loading: boolean;
  onBackToDiscover: () => void;
}

export const MatchesView: React.FC<MatchesViewProps> = ({ matches, loading, onBackToDiscover }) => {
  const [selectedMatch, setSelectedMatch] = useState<MatchItem | null>(null);
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState<Record<string, string[]>>({});

  const handleSendMessage = (matchId: string) => {
    if (!chatMessage.trim()) return;
    setMessages((prev) => ({
      ...prev,
      [matchId]: [...(prev[matchId] || []), chatMessage.trim()],
    }));
    setChatMessage('');
  };

  return (
    <div className="flex-1 flex flex-col p-4 overflow-y-auto">
      {/* View Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <button
            onClick={onBackToDiscover}
            className="p-1.5 rounded-full bg-[#1A1D24] text-neutral-400 hover:text-white border border-[#272B36]"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              Mutual Matches
              <span className="text-xs px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-400 border border-pink-500/20 font-semibold">
                {matches.length}
              </span>
            </h2>
            <p className="text-[11px] text-neutral-400">
              Only people who also crushed on you
            </p>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-pink-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : matches.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-[#16181F] rounded-3xl border border-[#272B36]">
          <div className="w-16 h-16 rounded-full bg-pink-500/10 flex items-center justify-center mb-4 border border-pink-500/20">
            <Heart className="w-8 h-8 text-pink-500" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">No Matches Yet</h3>
          <p className="text-xs text-neutral-400 mb-6 max-w-xs leading-relaxed">
            Keep swiping on the Discover feed! When someone you like has also liked you, they will appear here instantly.
          </p>
          <button
            onClick={onBackToDiscover}
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#FF3366] to-[#E62E5C] text-white text-xs font-semibold shadow-lg shadow-pink-500/20"
          >
            Back to Discover
          </button>
        </div>
      ) : selectedMatch ? (
        /* Chat view with selected match */
        <div className="flex-1 flex flex-col bg-[#16181F] rounded-3xl border border-[#272B36] overflow-hidden">
          <div className="p-3 border-b border-[#272B36] flex items-center gap-3 bg-[#1A1D24]">
            <button
              onClick={() => setSelectedMatch(null)}
              className="p-1 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selectedMatch.profile.photos[0]}
              alt={selectedMatch.profile.name}
              className="w-9 h-9 rounded-full object-cover border border-pink-500/40"
            />
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold text-white truncate">
                {selectedMatch.profile.name}, {selectedMatch.profile.age}
              </h4>
              <p className="text-[10px] text-pink-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Mutual Match
              </p>
            </div>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            <div className="text-center py-4">
              <span className="text-[10px] text-neutral-500 bg-black/40 px-3 py-1 rounded-full border border-white/5">
                You and {selectedMatch.profile.name.split(' ')[0]} matched on Coy
              </span>
            </div>

            {/* Simulated Icebreaker Prompt */}
            <div className="bg-[#1F232D] p-3 rounded-2xl border border-white/5 text-xs text-neutral-300">
              <p className="font-medium text-pink-400 text-[11px] mb-1">Mutual Interest Icebreaker:</p>
              <p className="italic text-neutral-400">&ldquo;Ask about their favorite spot in {selectedMatch.profile.city} or their interests in {selectedMatch.profile.interests.slice(0, 2).join(', ')}!&rdquo;</p>
            </div>

            {(messages[selectedMatch.id] || []).map((msg, idx) => (
              <div key={idx} className="flex justify-end">
                <div className="bg-gradient-to-r from-[#FF3366] to-[#E62E5C] text-white text-xs px-3.5 py-2 rounded-2xl rounded-br-sm max-w-[80%] shadow-md">
                  {msg}
                </div>
              </div>
            ))}
          </div>

          {/* Chat input */}
          <div className="p-3 border-t border-[#272B36] flex gap-2 bg-[#12141A]">
            <input
              type="text"
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(selectedMatch.id)}
              placeholder={`Message ${selectedMatch.profile.name.split(' ')[0]}...`}
              className="flex-1 bg-[#1A1D24] text-xs text-white placeholder-neutral-500 px-3.5 py-2 rounded-xl border border-[#272B36] focus:outline-none focus:border-pink-500"
            />
            <button
              onClick={() => handleSendMessage(selectedMatch.id)}
              className="px-3 py-2 rounded-xl bg-pink-500 hover:bg-pink-600 text-white text-xs font-semibold shadow-md transition-colors"
            >
              Send
            </button>
          </div>
        </div>
      ) : (
        /* Matches Grid / List */
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            {matches.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedMatch(item)}
                className="group bg-[#16181F] border border-[#272B36] rounded-2xl overflow-hidden hover:border-pink-500/40 transition-all cursor-pointer shadow-lg hover:shadow-pink-500/10 flex flex-col"
              >
                <div className="relative h-40 w-full bg-[#12141A]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.profile.photos[0]}
                    alt={item.profile.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute top-2 right-2 bg-pink-500/80 backdrop-blur-sm p-1 rounded-full">
                    <Heart className="w-3 h-3 fill-white text-white" />
                  </div>
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-xs font-bold text-white drop-shadow truncate">
                      {item.profile.name}, {item.profile.age}
                    </p>
                  </div>
                </div>

                <div className="p-2.5 flex flex-col gap-1">
                  <div className="flex items-center gap-1 text-[10px] text-neutral-400 truncate">
                    <GraduationCap className="w-3 h-3 text-pink-400 shrink-0" />
                    <span className="truncate">{item.profile.college}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-neutral-400 truncate">
                    <MapPin className="w-3 h-3 text-rose-400 shrink-0" />
                    <span>{item.profile.city}</span>
                  </div>
                  <button className="mt-1 w-full py-1.5 rounded-xl bg-[#20242F] group-hover:bg-pink-500 group-hover:text-white text-neutral-300 text-[11px] font-medium transition-colors flex items-center justify-center gap-1">
                    <MessageCircle className="w-3 h-3" />
                    <span>Chat</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
