import React from 'react';
import { X, ListMusic, Play } from 'lucide-react';
import { Track } from '../types';

interface QueueModalProps {
  queue: Track[];
  currentIndex: number;
  onClose: () => void;
  onSelectTrack: (index: number) => void;
}

export const QueueModal: React.FC<QueueModalProps> = ({
  queue,
  currentIndex,
  onClose,
  onSelectTrack
}) => {
  return (
    <div className="fixed inset-y-0 right-0 z-50 w-96 bg-[#181818] border-l border-zinc-800 shadow-2xl flex flex-col p-6 text-white animate-slide-left select-none">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <ListMusic className="w-5 h-5 text-emerald-400" />
          <h3 className="font-bold text-lg">Playback Queue</h3>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar pr-1">
        {queue.length === 0 ? (
          <p className="text-sm text-zinc-500 text-center py-10">Queue is empty</p>
        ) : (
          queue.map((track, idx) => {
            const isCurrent = idx === currentIndex;
            return (
              <div
                key={track.id + idx}
                onClick={() => onSelectTrack(idx)}
                className={`flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition-colors ${
                  isCurrent ? 'bg-zinc-800 border border-emerald-500/40' : 'hover:bg-zinc-800/60'
                }`}
              >
                <img
                  src={track.thumbnail}
                  alt={track.title}
                  className="w-10 h-10 rounded object-cover bg-zinc-800"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0 flex-1">
                  <p className={`text-sm font-semibold truncate ${isCurrent ? 'text-emerald-400' : 'text-white'}`}>
                    {track.title}
                  </p>
                  <p className="text-xs text-zinc-400 truncate">{track.artists}</p>
                </div>
                {isCurrent && (
                  <Play className="w-4 h-4 fill-emerald-400 text-emerald-400 shrink-0" />
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
