import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Search, Bell, User, Sparkles, Music2, Play, X } from 'lucide-react';
import { Track } from '../types';
import { searchTracks } from '../services/api';

interface TopNavProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
  currentView: string;
  setCurrentView: (view: string) => void;
  onToggleSidebar: () => void;
  onPlayTrack?: (track: Track, queue: Track[]) => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
  currentView,
  setCurrentView,
  onToggleSidebar,
  onPlayTrack
}) => {
  const [suggestions, setSuggestions] = useState<Track[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchSuggestions() {
      if (searchQuery.trim().length > 1) {
        try {
          const data = await searchTracks(searchQuery);
          setSuggestions(data.results.slice(0, 5));
          setShowDropdown(true);
        } catch (e) {
          console.error(e);
        }
      } else {
        setSuggestions([]);
        setShowDropdown(false);
      }
    }
    const timer = setTimeout(fetchSuggestions, 250);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-45 flex items-center justify-between px-6 py-4 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-zinc-900/80 shadow-lg">
      <div className="flex items-center gap-4">
        {/* Website Logo & Name */}
        <div 
          onClick={() => setCurrentView('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-black font-black shadow-[0_0_20px_rgba(16,185,129,0.4)] group-hover:scale-105 transition-transform shrink-0">
            <Music2 className="w-5 h-5 text-black animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-black tracking-tight text-base leading-tight flex items-center gap-1.5">
              Synaxify <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono">MUSIC</span>
            </span>
            <span className="text-[10px] text-zinc-400 font-medium tracking-wide">SynaxBotz Engine</span>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 ml-2">
          <button 
            onClick={() => window.history.back()}
            className="w-8 h-8 rounded-full bg-zinc-900 text-zinc-400 hover:text-white flex items-center justify-center transition-colors border border-zinc-800"
            title="Go back"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={() => window.history.forward()}
            className="w-8 h-8 rounded-full bg-zinc-900 text-zinc-400 hover:text-white flex items-center justify-center transition-colors border border-zinc-800"
            title="Go forward"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Global Live Autocomplete Search Bar */}
        <div ref={searchRef} className="relative w-64 md:w-96">
          <form onSubmit={(e) => {
            e.preventDefault();
            setShowDropdown(false);
            setCurrentView('search');
            onSearchSubmit(e);
          }}>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => {
                if (searchQuery.trim().length > 1) setShowDropdown(true);
              }}
              placeholder="Search songs, artists, albums..."
              className="w-full bg-zinc-900/90 text-white placeholder-zinc-500 text-xs sm:text-sm pl-11 pr-8 py-2.5 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500 border border-zinc-800/80 focus:border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.1)] transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>

          {/* Live Autocomplete Dropdown */}
          {showDropdown && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-zinc-950/95 backdrop-blur-2xl border border-emerald-500/30 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] overflow-hidden z-50 animate-fade-in">
              <div className="p-2 border-b border-zinc-900 flex items-center justify-between text-[11px] text-zinc-400 px-3">
                <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                  <Sparkles className="w-3.5 h-3.5" /> SynaxBotz Live Instant Search
                </span>
                <span>{suggestions.length} results</span>
              </div>
              <div className="max-h-72 overflow-y-auto custom-scrollbar p-1">
                {suggestions.map((track) => (
                  <div
                    key={track.id}
                    onClick={() => {
                      setShowDropdown(false);
                      setCurrentView('search');
                      if (onPlayTrack) onPlayTrack(track, suggestions);
                    }}
                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-900 cursor-pointer transition-colors group"
                  >
                    <img
                      src={track.thumbnail}
                      alt={track.title}
                      className="w-10 h-10 rounded-lg object-cover bg-zinc-800"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-white truncate group-hover:text-emerald-400 transition-colors">
                        {track.title}
                      </p>
                      <p className="text-[11px] text-zinc-400 truncate">{track.artists}</p>
                    </div>
                    <div className="w-7 h-7 rounded-full bg-emerald-500 text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-3.5 h-3.5 fill-black ml-0.5" />
                    </div>
                  </div>
                ))}
              </div>
              <div 
                onClick={() => {
                  setShowDropdown(false);
                  setCurrentView('search');
                }}
                className="p-2.5 text-center bg-zinc-900/60 hover:bg-zinc-900 text-xs font-bold text-emerald-400 cursor-pointer border-t border-zinc-900 transition-colors"
              >
                View all results for "{searchQuery}"
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-emerald-500/20 text-xs text-zinc-300 font-medium shadow-[0_0_15px_rgba(16,185,129,0.1)]">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-spin-slow" />
          <span>Synced High Fidelity 320kbps</span>
        </div>

        <button 
          className="w-9 h-9 rounded-full bg-zinc-900 text-zinc-300 hover:text-white flex items-center justify-center hover:bg-zinc-800 transition-colors border border-zinc-800"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
        </button>

        {/* Profile Avatar on Right toggles Sidebar menu */}
        <div 
          onClick={onToggleSidebar}
          className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-black font-bold shadow-[0_0_15px_rgba(16,185,129,0.4)] cursor-pointer hover:scale-105 transition-transform" 
          title="Click to open menu & playlists"
        >
          <User className="w-4 h-4" />
        </div>
      </div>
    </header>
  );
};
