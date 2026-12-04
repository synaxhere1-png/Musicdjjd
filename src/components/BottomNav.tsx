import React from 'react';
import { Home, Search, Library, PlusSquare } from 'lucide-react';

interface BottomNavProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  onCreatePlaylist: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentView,
  setCurrentView,
  onCreatePlaylist
}) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-black/95 backdrop-blur-xl border-t border-zinc-900/80 px-6 py-2.5 flex items-center justify-around text-zinc-400 select-none">
      <button
        onClick={() => setCurrentView('home')}
        className={`flex flex-col items-center gap-1 transition-colors ${
          currentView === 'home' ? 'text-white font-bold' : 'hover:text-white'
        }`}
      >
        <Home className="w-5 h-5" />
        <span className="text-[10px]">Home</span>
      </button>

      <button
        onClick={() => setCurrentView('search')}
        className={`flex flex-col items-center gap-1 transition-colors ${
          currentView === 'search' ? 'text-white font-bold' : 'hover:text-white'
        }`}
      >
        <Search className="w-5 h-5" />
        <span className="text-[10px]">Search</span>
      </button>

      <button
        onClick={() => setCurrentView('library')}
        className={`flex flex-col items-center gap-1 transition-colors ${
          currentView === 'library' || currentView === 'liked' ? 'text-white font-bold' : 'hover:text-white'
        }`}
      >
        <Library className="w-5 h-5" />
        <span className="text-[10px]">Your Library</span>
      </button>

      <button
        onClick={onCreatePlaylist}
        className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white transition-colors"
      >
        <PlusSquare className="w-5 h-5" />
        <span className="text-[10px]">Create</span>
      </button>
    </nav>
  );
};
