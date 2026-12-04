import React from 'react';
import { Heart, Play, Download, PlusSquare, Music } from 'lucide-react';
import { Track, Playlist } from '../types';

interface LibraryViewProps {
  likedTracks: Track[];
  playlists: Playlist[];
  onPlayTrack: (track: Track, queue: Track[]) => void;
  onToggleLike: (track: Track) => void;
  isLiked: (track: Track) => boolean;
  onCreatePlaylist: () => void;
  onSelectPlaylist: (playlist: Playlist) => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  likedTracks,
  playlists,
  onPlayTrack,
  onToggleLike,
  isLiked,
  onCreatePlaylist,
  onSelectPlaylist
}) => {
  return (
    <div className="flex-1 overflow-y-auto bg-[#121212] p-8 text-white custom-scrollbar pb-32">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-black tracking-tight">Your Library</h2>
        <button
          onClick={onCreatePlaylist}
          className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs flex items-center gap-2 transition-colors border border-zinc-700"
        >
          <PlusSquare className="w-4 h-4 text-emerald-400" />
          <span>New Playlist</span>
        </button>
      </div>

      {/* Liked Songs Special Card */}
      <div
        onClick={() => {
          if (likedTracks.length > 0) {
            onPlayTrack(likedTracks[0], likedTracks);
          }
        }}
        className="group relative bg-gradient-to-br from-indigo-950 via-zinc-900 to-zinc-900 p-6 rounded-2xl border border-zinc-800 cursor-pointer mb-10 overflow-hidden shadow-xl hover:border-emerald-500/50 transition-all"
      >
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-400 flex items-center justify-center text-white shadow-2xl shrink-0 group-hover:scale-105 transition-transform">
            <Heart className="w-10 h-10 fill-white" />
          </div>
          <div>
            <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">Playlist</p>
            <h3 className="text-2xl font-black text-white mb-2">Liked Songs</h3>
            <p className="text-sm text-zinc-400">{likedTracks.length} saved tracks</p>
          </div>
        </div>
        {likedTracks.length > 0 && (
          <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-12 h-12 rounded-full bg-emerald-500 text-black flex items-center justify-center shadow-xl hover:scale-105">
              <Play className="w-6 h-6 fill-black ml-0.5" />
            </div>
          </div>
        )}
      </div>

      {/* Custom & Curated Playlists */}
      <div className="mb-10">
        <h3 className="text-xl font-bold mb-6">Playlists ({playlists.length})</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {playlists.map((pl) => (
            <div
              key={pl.id}
              onClick={() => onSelectPlaylist(pl)}
              className="group bg-zinc-900/60 hover:bg-zinc-800/80 p-4 rounded-xl cursor-pointer transition-all border border-zinc-800/60 hover:border-zinc-700"
            >
              <div className="relative aspect-square mb-4 rounded-lg overflow-hidden bg-zinc-800 shadow-xl">
                <img
                  src={pl.thumbnail}
                  alt={pl.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="font-bold text-sm text-white truncate mb-1">{pl.title}</h4>
              <p className="text-xs text-zinc-400">{pl.tracks.length} tracks</p>
            </div>
          ))}
        </div>
      </div>

      {/* Liked Songs List */}
      <div>
        <h3 className="text-xl font-bold mb-6">Liked Songs ({likedTracks.length})</h3>
        {likedTracks.length === 0 ? (
          <div className="text-center py-16 text-zinc-500 bg-zinc-900/30 rounded-xl border border-zinc-800/60">
            <Heart className="w-10 h-10 mx-auto mb-3 opacity-30 text-emerald-500" />
            <p className="text-sm font-semibold text-white">No liked songs yet</p>
            <p className="text-xs mt-1 text-zinc-400">Click the heart icon on any song to save it to your library.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {likedTracks.map((track, idx) => (
              <div
                key={track.id + idx}
                onClick={() => onPlayTrack(track, likedTracks)}
                className="group flex items-center justify-between p-3 rounded-lg bg-zinc-900/40 hover:bg-zinc-800/80 cursor-pointer transition-all border border-zinc-800/50"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="text-sm font-mono text-zinc-500 w-6 text-center">{idx + 1}</span>
                  <img
                    src={track.thumbnail}
                    alt={track.title}
                    className="w-12 h-12 rounded object-cover bg-zinc-800"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-white truncate group-hover:text-emerald-400 transition-colors">
                      {track.title}
                    </h4>
                    <p className="text-xs text-zinc-400 truncate">{track.artists} · {track.album}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <span className="text-xs text-zinc-500 font-mono hidden md:block">{track.duration}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleLike(track);
                    }}
                    className="text-emerald-500 hover:text-white transition-colors"
                  >
                    <Heart className="w-5 h-5 fill-emerald-500" />
                  </button>
                  <a
                    href={track.download_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-zinc-500 hover:text-emerald-400 transition-colors p-1"
                    title="Download Song"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
