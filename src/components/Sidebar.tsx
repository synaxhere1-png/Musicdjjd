import React from 'react';
import { Home, Search, Library, PlusSquare, Heart, Disc, Send, ExternalLink, X } from 'lucide-react';
import { Playlist } from '../types';

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  playlists: Playlist[];
  onCreatePlaylist: () => void;
  onSelectPlaylist: (playlist: Playlist) => void;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  setCurrentView,
  playlists,
  onCreatePlaylist,
  onSelectPlaylist,
  onClose
}) => {
  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      <aside className="fixed inset-y-0 right-0 z-50 w-72 bg-black text-zinc-400 flex flex-col h-screen p-6 select-none shadow-2xl border-l border-zinc-900 animate-slide-left">
        {/* Brand Logo & Name */}
        <div className="flex items-center justify-between mb-8 px-2">
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
            title="Close Menu"
          >
            <X className="w-4 h-4" />
          </button>

          <div 
            onClick={() => {
              setCurrentView('home');
              onClose();
            }}
            className="flex items-center gap-2.5 cursor-pointer group text-right"
          >
            <div>
              <h1 className="text-white font-extrabold text-sm tracking-tight">
                Synaxify
              </h1>
              <p className="text-[10px] text-zinc-500 font-medium">Music Player</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-black font-bold shadow-md">
              <Disc className="w-4 h-4 animate-spin-slow" />
            </div>
          </div>
        </div>

        {/* Main Nav Links */}
        <nav className="space-y-1 font-medium text-xs mb-6">
          <button
            onClick={() => {
              setCurrentView('home');
              onClose();
            }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
              currentView === 'home' ? 'bg-zinc-800/80 text-white font-semibold' : 'hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <Home className="w-4 h-4 text-emerald-400" />
            <span>Home</span>
          </button>

          <button
            onClick={() => {
              setCurrentView('search');
              onClose();
            }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
              currentView === 'search' ? 'bg-zinc-800/80 text-white font-semibold' : 'hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>Search & Explore</span>
          </button>

          <button
            onClick={() => {
              setCurrentView('library');
              onClose();
            }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
              currentView === 'library' || currentView === 'liked' ? 'bg-zinc-800/80 text-white font-semibold' : 'hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <Library className="w-4 h-4" />
            <span>Your Library</span>
          </button>
        </nav>

        <hr className="border-zinc-800/80 my-4" />

        {/* Actions & Playlists */}
        <div className="space-y-1.5 mb-4">
          <button
            onClick={() => {
              onCreatePlaylist();
              onClose();
            }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs hover:text-white hover:bg-zinc-900/60 transition-colors"
          >
            <div className="w-5 h-5 rounded bg-zinc-700 flex items-center justify-center text-white">
              <PlusSquare className="w-3.5 h-3.5" />
            </div>
            <span>Create Playlist</span>
          </button>

          <button
            onClick={() => {
              setCurrentView('liked');
              onClose();
            }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs hover:text-white hover:bg-zinc-900/60 transition-colors"
          >
            <div className="w-5 h-5 rounded bg-gradient-to-br from-indigo-500 to-emerald-400 flex items-center justify-center text-white shadow-sm">
              <Heart className="w-3 h-3 fill-white" />
            </div>
            <span>Liked Songs</span>
          </button>
        </div>

        {/* Playlist scrollable list */}
        <div className="flex-1 overflow-y-auto space-y-1 pr-1 custom-scrollbar text-xs">
          <p className="px-3 py-1 text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">Playlists</p>
          {playlists.map((pl) => (
            <button
              key={pl.id}
              onClick={() => {
                onSelectPlaylist(pl);
                onClose();
              }}
              className="w-full text-left px-3 py-1.5 rounded hover:bg-zinc-900/60 hover:text-white truncate transition-colors text-xs"
            >
              {pl.title}
            </button>
          ))}
        </div>

        {/* Developer API Badge */}
        <div className="mt-auto pt-3 border-t border-zinc-900">
          <a
            href="https://t.me/SynaxBotz"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800/80 flex items-center gap-2.5 hover:border-emerald-500/50 group transition-all"
          >
            <div className="w-7 h-7 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
              <Send className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white truncate flex items-center gap-1">
                SynaxBotz API <ExternalLink className="w-3 h-3 text-zinc-500" />
              </p>
              <p className="text-[10px] text-zinc-400 truncate">Owner: synaxbaby</p>
            </div>
          </a>
        </div>
      </aside>
    </>
  );
};
