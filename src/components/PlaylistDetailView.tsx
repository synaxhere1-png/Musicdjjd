import React from 'react';
import { Play, Heart, Download, ArrowLeft, Clock } from 'lucide-react';
import { Playlist, Track } from '../types';

interface PlaylistDetailViewProps {
  playlist: Playlist;
  onBack: () => void;
  onPlayTrack: (track: Track, queue: Track[]) => void;
  onToggleLike: (track: Track) => void;
  isLiked: (track: Track) => boolean;
}

export const PlaylistDetailView: React.FC<PlaylistDetailViewProps> = ({
  playlist,
  onBack,
  onPlayTrack,
  onToggleLike,
  isLiked
}) => {
  return (
    <div className="flex-1 overflow-y-auto bg-gradient-to-b from-zinc-800 via-[#121212] to-[#121212] text-white custom-scrollbar pb-32">
      {/* Header */}
      <div className="p-8 flex items-end gap-6 bg-gradient-to-b from-black/40 to-transparent">
        <button
          onClick={onBack}
          className="absolute top-6 left-6 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <img
          src={playlist.thumbnail}
          alt={playlist.title}
          className="w-52 h-52 rounded-xl object-cover shadow-2xl bg-zinc-800 mt-6"
          referrerPolicy="no-referrer"
        />

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">Playlist</p>
          <h1 className="text-4xl font-black tracking-tight mb-3">{playlist.title}</h1>
          <p className="text-sm text-zinc-300 max-w-xl mb-3">{playlist.description}</p>
          <p className="text-xs text-zinc-400 font-medium">
            Synaxify Curator · {playlist.tracks.length} songs
          </p>
        </div>
      </div>

      {/* Action Bar */}
      <div className="px-8 py-4 flex items-center gap-6">
        {playlist.tracks.length > 0 && (
          <button
            onClick={() => onPlayTrack(playlist.tracks[0], playlist.tracks)}
            className="w-14 h-14 rounded-full bg-emerald-500 text-black flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-transform"
          >
            <Play className="w-7 h-7 fill-black ml-0.5" />
          </button>
        )}
      </div>

      {/* Track List Table */}
      <div className="px-8">
        <div className="grid grid-cols-12 gap-4 px-4 py-2 border-b border-zinc-800 text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
          <div className="col-span-1 text-center">#</div>
          <div className="col-span-6">Title</div>
          <div className="col-span-4">Album</div>
          <div className="col-span-1 text-right flex items-center justify-end gap-1">
            <Clock className="w-3.5 h-3.5" />
          </div>
        </div>

        <div className="space-y-1">
          {playlist.tracks.map((track, idx) => {
            const liked = isLiked(track);
            return (
              <div
                key={track.id + idx}
                onClick={() => onPlayTrack(track, playlist.tracks)}
                className="grid grid-cols-12 gap-4 items-center px-4 py-3 rounded-lg hover:bg-zinc-800/60 cursor-pointer transition-colors group"
              >
                <div className="col-span-1 text-center text-sm font-mono text-zinc-500 group-hover:text-white">
                  {idx + 1}
                </div>
                
                <div className="col-span-6 flex items-center gap-3 min-w-0">
                  <img
                    src={track.thumbnail}
                    alt={track.title}
                    className="w-10 h-10 rounded object-cover bg-zinc-800"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white truncate group-hover:text-emerald-400 transition-colors">
                      {track.title}
                    </p>
                    <p className="text-xs text-zinc-400 truncate">{track.artists}</p>
                  </div>
                </div>

                <div className="col-span-4 text-xs text-zinc-400 truncate">
                  {track.album}
                </div>

                <div className="col-span-1 flex items-center justify-end gap-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleLike(track);
                    }}
                    className={`text-zinc-500 hover:text-white transition-colors ${liked ? 'text-emerald-500' : ''}`}
                  >
                    <Heart className={`w-4 h-4 ${liked ? 'fill-emerald-500 text-emerald-500' : ''}`} />
                  </button>
                  <a
                    href={track.download_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-zinc-500 hover:text-emerald-400 transition-colors"
                    title="Download Song"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                  <span className="text-xs text-zinc-500 font-mono">{track.duration}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
