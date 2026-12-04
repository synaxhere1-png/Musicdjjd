import React, { useState, useEffect } from 'react';
import { Search, Play, Heart, Download, Loader2, Sparkles, X, Clock, Flame, Disc } from 'lucide-react';
import { Track } from '../types';
import { searchTracks } from '../services/api';

interface SearchViewProps {
  onPlayTrack: (track: Track, queue: Track[]) => void;
  onToggleLike: (track: Track) => void;
  isLiked: (track: Track) => boolean;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const QUICK_TAGS = [
  "Tum Hi Ho",
  "Arijit Singh",
  "Romantic Hits",
  "Lofi Beats",
  "Pritam",
  "Jab We Met",
  "Cocktail",
  "Bollywood 2026",
  "Tauba Tauba",
  "Heeriye"
];

export const SearchView: React.FC<SearchViewProps> = ({
  onPlayTrack,
  onToggleLike,
  isLiked,
  searchQuery,
  setSearchQuery
}) => {
  const [results, setResults] = useState<Track[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<'All' | 'Songs' | 'Artists' | 'Albums'>('All');

  useEffect(() => {
    const saved = localStorage.getItem('synaxify_search_history');
    if (saved) {
      try {
        setSearchHistory(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
    if (searchQuery.trim()) {
      handleSearch(searchQuery);
    }
  }, []);

  const handleSearch = async (queryToSearch: string) => {
    const clean = queryToSearch.trim();
    if (!clean) return;
    setIsLoading(true);
    setSearched(true);

    const updatedHistory = [clean, ...searchHistory.filter(h => h !== clean)].slice(0, 6);
    setSearchHistory(updatedHistory);
    localStorage.setItem('synaxify_search_history', JSON.stringify(updatedHistory));

    try {
      const data = await searchTracks(clean);
      setResults(data.results);
    } catch (err) {
      console.error("Search error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(searchQuery);
  };

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('synaxify_search_history');
  };

  const filteredResults = results.filter(t => {
    if (activeCategory === 'Songs') return true;
    if (activeCategory === 'Artists') return t.artists.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeCategory === 'Albums') return t.album.toLowerCase().includes(searchQuery.toLowerCase());
    return true;
  });

  return (
    <div className="flex-1 overflow-y-auto bg-gradient-to-b from-[#121212] via-black to-[#121212] p-4 md:p-6 text-white custom-scrollbar pb-36">
      <div className="max-w-4xl mx-auto mb-8">
        <h2 className="text-2xl font-black tracking-tight text-white mb-4">Search & Download Songs</h2>
        
        {/* Search Bar */}
        <form onSubmit={onSubmit} className="relative flex items-center gap-2">
          <div className="relative flex-1">
            <div className="relative flex items-center bg-zinc-900 rounded-xl border border-zinc-800 px-3.5 py-3 shadow-lg">
              <Search className="w-4 h-4 text-emerald-400 mr-2.5 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="What do you want to listen to?"
                className="w-full bg-transparent text-white placeholder-zinc-500 text-xs sm:text-sm focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="p-1 rounded-full text-zinc-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
          <button
            type="submit"
            className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs transition-all shadow-md flex items-center gap-1.5 shrink-0"
          >
            <span>Search</span>
          </button>
        </form>

        {/* Quick Search Tags */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-zinc-400 mr-1.5 font-medium">Quick tags:</span>
          {QUICK_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => {
                setSearchQuery(tag);
                handleSearch(tag);
              }}
              className="px-3 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[11px] text-zinc-300 font-medium transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Recent Search History Chips */}
        {searchHistory.length > 0 && !searched && (
          <div className="mt-4 p-3 rounded-xl bg-zinc-900/40 border border-zinc-800/60">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold text-zinc-400">Recent Searches</span>
              <button
                onClick={clearHistory}
                className="text-[10px] text-zinc-500 hover:text-emerald-400 transition-colors"
              >
                Clear
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {searchHistory.map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setSearchQuery(item);
                    handleSearch(item);
                  }}
                  className="px-2.5 py-1 rounded-md bg-zinc-800 text-[11px] text-zinc-300 hover:bg-zinc-700 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Results Section */}
      <div className="max-w-4xl mx-auto">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 text-zinc-500 gap-3">
            <Loader2 className="w-6 h-6 animate-spin text-emerald-500" />
            <p className="text-xs font-medium">Searching tracks...</p>
          </div>
        ) : searched && results.length === 0 ? (
          <div className="text-center py-16 text-zinc-500 bg-zinc-900/30 rounded-2xl border border-zinc-800">
            <p className="text-sm font-bold text-white">No tracks found</p>
            <p className="text-xs mt-1 text-zinc-400">Try searching for another song or artist</p>
          </div>
        ) : results.length > 0 ? (
          <div>
            <div className="flex items-center gap-2 mb-4 border-b border-zinc-800/80 pb-3">
              {(['All', 'Songs', 'Artists', 'Albums'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                    activeCategory === cat
                      ? 'bg-emerald-500 text-black'
                      : 'bg-zinc-900 text-zinc-400 hover:text-white'
                  }`}
                >
                  {cat} ({results.length})
                </button>
              ))}
            </div>

            <div className="space-y-2">
              {filteredResults.map((track, idx) => {
                const liked = isLiked(track);
                return (
                  <div
                    key={track.id + idx}
                    onClick={() => onPlayTrack(track, filteredResults)}
                    className="group flex items-center justify-between p-2.5 rounded-xl bg-zinc-900/40 hover:bg-zinc-800/70 cursor-pointer transition-all border border-zinc-800/50"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative w-11 h-11 rounded-lg overflow-hidden shrink-0 bg-zinc-800">
                        <img
                          src={track.thumbnail}
                          alt={track.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <Play className="w-4 h-4 fill-white text-white" />
                        </div>
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white truncate group-hover:text-emerald-400 transition-colors">
                          {track.title}
                        </h4>
                        <p className="text-[11px] text-zinc-400 truncate mt-0.5">{track.artists} · {track.album}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="text-[11px] text-zinc-500 font-mono hidden sm:block">{track.duration}</span>
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleLike(track);
                        }}
                        className={`p-1.5 rounded-full transition-colors ${liked ? 'text-emerald-500' : 'text-zinc-500 hover:text-white'}`}
                      >
                        <Heart className={`w-4 h-4 ${liked ? 'fill-emerald-500 text-emerald-500' : ''}`} />
                      </button>

                      <a
                        href={track.download_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[11px] font-semibold flex items-center gap-1 transition-colors"
                        title="Download"
                      >
                        <Download className="w-3 h-3" />
                        <span className="hidden sm:inline">Download</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="text-center py-20 text-zinc-500">
            <p className="text-sm font-semibold text-white">Discover Songs</p>
            <p className="text-xs mt-1 text-zinc-400">Type any search or tag above to explore music.</p>
          </div>
        )}
      </div>
    </div>
  );
};
