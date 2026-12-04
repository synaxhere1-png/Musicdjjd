import React from 'react';
import { Play, Pause, Heart, Plus, MonitorSpeaker, Disc } from 'lucide-react';
import { Track } from '../types';
import { SafeImage } from './SafeImage';

interface PlayerBarProps {
  currentTrack: Track | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  isLiked: (track: Track) => boolean;
  onToggleLike: (track: Track) => void;
  onOpenFullscreen: () => void;
  onOpenQueue: () => void;
  queueLength: number;
}

export const PlayerBar: React.FC<PlayerBarProps> = ({
  currentTrack,
  isPlaying,
  onTogglePlay,
  isLiked,
  onToggleLike,
  onOpenFullscreen
}) => {
  if (!currentTrack) {
    return (
      <div className="h-16 bg-[#282828] mx-2 mb-1 rounded-xl px-4 flex items-center justify-between text-zinc-400 select-none shadow-2xl border border-zinc-700/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-zinc-800 rounded-md flex items-center justify-center">
            <Disc className="w-5 h-5 text-zinc-600 animate-spin-slow" />
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-300">No track selected</p>
          </div>
        </div>
      </div>
    );
  }

  const liked = isLiked(currentTrack);

  return (
    <div className="h-16 bg-[#282828] mx-2 mb-1 rounded-xl px-3 flex items-center justify-between gap-3 text-white select-none shadow-2xl border border-zinc-700/50">
      {/* Track Meta (Clicking opens fullscreen player) */}
      <div 
        className="flex items-center gap-3 min-w-0 flex-1 cursor-pointer group"
        onClick={onOpenFullscreen}
      >
        <div className="relative w-11 h-11 rounded-md overflow-hidden bg-zinc-800 shrink-0 shadow-md">
          <SafeImage
            src={currentTrack.thumbnail}
            alt={currentTrack.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
          />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="text-xs font-bold text-white truncate group-hover:text-emerald-400 transition-colors">
            {currentTrack.title}
          </h4>
          <p className="text-[11px] text-zinc-400 truncate">
            {currentTrack.artists}
          </p>
        </div>
      </div>

      {/* Right Icons matching Spotify Screenshot: Connect Device, Add/Like, Play/Pause */}
      <div className="flex items-center gap-3 shrink-0">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            alert("Connected to Synaxify HD Audio Stream");
          }}
          className="text-zinc-400 hover:text-white transition-colors hidden sm:block"
          title="Connect to a device"
        >
          <MonitorSpeaker className="w-5 h-5" />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleLike(currentTrack);
          }}
          className={`transition-colors ${liked ? 'text-emerald-500' : 'text-zinc-400 hover:text-white'}`}
          title={liked ? "Saved" : "Add to playlist"}
        >
          <Plus className="w-5 h-5" />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onTogglePlay();
          }}
          className="w-9 h-9 flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-transform"
          title={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 fill-white" />
          ) : (
            <Play className="w-5 h-5 fill-white ml-0.5" />
          )}
        </button>
      </div>
    </div>
  );
};
