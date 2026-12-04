import React, { useState } from 'react';
import { Play, Flame, Sparkles, Music } from 'lucide-react';
import { Track, Playlist } from '../types';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  tracks: Track[];
  onPlayTrack: (track: Track, queue: Track[]) => void;
  onToggleLike: (track: Track) => void;
  isLiked: (track: Track) => boolean;
  onSelectPlaylist: (playlist: Playlist) => void;
  playlists: Playlist[];
}

export const HomeView: React.FC<HomeViewProps> = ({
  tracks,
  onPlayTrack,
  playlists
}) => {
  const [activeTab, setActiveTab] = useState<'All' | 'Music' | 'Party' | 'Romantic'>('All');
  const topHits = tracks.slice(0, 6);

  const filteredTracks = tracks.filter(t => {
    if (activeTab === 'Party') return t.title.toLowerCase().includes('party') || t.artists.toLowerCase().includes('badshah') || t.artists.toLowerCase().includes('honey');
    if (activeTab === 'Romantic') return t.title.toLowerCase().includes('tum') || t.title.toLowerCase().includes('channa') || t.title.toLowerCase().includes('kesariya');
    return true;
  });

  return (
    <div className="flex-1 overflow-y-auto bg-gradient-to-b from-emerald-950/20 via-[#121212] to-[#121212] p-4 md:p-6 text-white custom-scrollbar pb-36">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600/20 via-zinc-900 to-black p-5 md:p-6 mb-6 border border-emerald-500/20 shadow-xl">
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white mb-1">Good evening, Music Lover</h1>
            <p className="text-xs text-zinc-400 font-medium">Explore crystal-clear audio streams & instant downloads.</p>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 bg-black/60 px-3 py-1.5 rounded-full border border-zinc-800 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-emerald-400 font-semibold text-[11px]">HD Ready</span>
          </div>
        </div>
      </div>

      {/* Top Filter Pills */}
      <div className="flex items-center gap-2 mb-5 overflow-x-auto pb-1 custom-scrollbar">
        {(['All', 'Music', 'Party', 'Romantic'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === tab 
                ? 'bg-[#1ed760] text-black shadow-md' 
                : 'bg-zinc-800/80 text-zinc-300 hover:bg-zinc-700 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Quick Access Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
        {topHits.slice(0, 4).map((track) => (
          <div
            key={track.id}
            onClick={() => onPlayTrack(track, tracks)}
            className="group relative flex items-center bg-zinc-900/60 hover:bg-zinc-800/80 rounded-xl overflow-hidden cursor-pointer transition-all border border-zinc-800/60 hover:border-emerald-500/40 shadow-md"
          >
            <div className="relative w-12 h-12 shrink-0 bg-zinc-800">
              <SafeImage
                src={track.thumbnail}
                alt={track.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
            </div>
            <div className="flex-1 px-3 min-w-0">
              <p className="text-xs font-bold text-white truncate group-hover:text-emerald-400 transition-colors">{track.title}</p>
              <p className="text-[11px] text-zinc-400 truncate mt-0.5">{track.artists}</p>
            </div>
            <div className="pr-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-8 h-8 rounded-full bg-[#1ed760] text-black flex items-center justify-center shadow">
                <Play className="w-3.5 h-3.5 fill-black ml-0.5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Party & Love Hits Mix */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold tracking-tight flex items-center gap-2">
            <Flame className="w-5 h-5 text-emerald-500" />
            <span>Party & Love Hits Mix</span>
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredTracks.map((track) => (
            <div
              key={track.id}
              onClick={() => onPlayTrack(track, filteredTracks)}
              className="group bg-zinc-900/50 hover:bg-zinc-800/80 p-3 rounded-xl cursor-pointer transition-all border border-zinc-800/50 hover:border-emerald-500/30 shadow-lg"
            >
              <div className="relative aspect-square mb-3 rounded-lg overflow-hidden bg-zinc-800 shadow-md">
                <SafeImage
                  src={track.thumbnail}
                  alt={track.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute bottom-2.5 right-2.5 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="w-10 h-10 rounded-full bg-[#1ed760] text-black flex items-center justify-center shadow-xl hover:scale-105">
                    <Play className="w-4 h-4 fill-black ml-0.5" />
                  </div>
                </div>
              </div>
              <h4 className="font-bold text-xs text-white truncate mb-0.5">{track.title}</h4>
              <p className="text-[11px] text-zinc-400 truncate">{track.artists}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
