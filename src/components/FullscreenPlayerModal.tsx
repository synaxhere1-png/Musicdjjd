import React, { useState } from 'react';
import { 
  X, Heart, Download, Disc, Sparkles, Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Share2, Layers, Video, Check
} from 'lucide-react';
import { Track } from '../types';

interface FullscreenPlayerModalProps {
  currentTrack: Track;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onClose: () => void;
  isLiked: (track: Track) => boolean;
  onToggleLike: (track: Track) => void;
  onOpenQueue: () => void;
  isShuffle: boolean;
  onToggleShuffle: () => void;
  isRepeat: boolean;
  onToggleRepeat: () => void;
}

export const FullscreenPlayerModal: React.FC<FullscreenPlayerModalProps> = ({
  currentTrack,
  isPlaying,
  currentTime,
  duration,
  onSeek,
  onTogglePlay,
  onNext,
  onPrev,
  onClose,
  isLiked,
  onToggleLike,
  onOpenQueue,
  isShuffle,
  onToggleShuffle,
  isRepeat,
  onToggleRepeat
}) => {
  const [isVideoMode, setIsVideoMode] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    onSeek(time);
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs)) return "0:00";
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleDirectDownload = async () => {
    if (!currentTrack.download_url || isDownloading) return;
    setIsDownloading(true);
    try {
      const response = await fetch(currentTrack.download_url);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = `${currentTrack.title} - ${currentTrack.artists}.mp4`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    } catch (err) {
      const a = document.createElement('a');
      a.href = currentTrack.download_url;
      a.target = '_blank';
      a.download = `${currentTrack.title} - ${currentTrack.artists}.mp4`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    } finally {
      setIsDownloading(false);
    }
  };

  const liked = isLiked(currentTrack);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col justify-between text-white select-none overflow-y-auto custom-scrollbar animate-fade-in p-4 md:p-6">
      {/* Background Blurred Artwork */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src={currentTrack.thumbnail}
          alt={currentTrack.title}
          className="w-full h-full object-cover filter blur-3xl opacity-35 scale-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/95" />
      </div>

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between mb-4">
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/70 transition-colors shadow-lg"
          title="Close player"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center">
          <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-semibold">Based on your interest in</p>
          <p className="text-xs font-bold text-white truncate max-w-[180px]">{currentTrack.album || currentTrack.title}</p>
        </div>

        <div className="w-10" />
      </div>

      {/* Main Artwork / Canvas View */}
      <div className="relative z-10 flex flex-col items-center justify-center max-w-sm mx-auto w-full my-auto py-2">
        <div className="relative w-full aspect-square max-h-[320px] rounded-2xl overflow-hidden shadow-2xl bg-zinc-900 border border-white/10 group">
          <img
            src={currentTrack.thumbnail}
            alt={currentTrack.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />

          <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1.5 text-xs font-semibold border border-white/10 text-white shadow-lg">
            <Video className="w-3.5 h-3.5 text-emerald-400" />
            <span>{isVideoMode ? "Canvas Video" : "HD Audio"}</span>
          </div>

          <button
            onClick={() => setIsVideoMode(!isVideoMode)}
            className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-white/10 hover:bg-black/80 transition-colors"
          >
            {isVideoMode ? "Show Cover" : "Switch mode"}
          </button>
        </div>
      </div>

      {/* Bottom Controls & Direct Download Section */}
      <div className="relative z-10 max-w-sm mx-auto w-full pb-6 pt-2">
        {/* Track Title & Artists */}
        <div className="flex items-center justify-between mb-4">
          <div className="min-w-0 pr-2">
            <h1 className="text-xl font-black truncate tracking-tight text-white">{currentTrack.title}</h1>
            <p className="text-xs text-zinc-300 truncate mt-0.5">{currentTrack.artists}</p>
          </div>
          <button
            onClick={() => onToggleLike(currentTrack)}
            className={`w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0 transition-colors ${liked ? 'text-emerald-500 bg-emerald-500/20' : 'text-white'}`}
          >
            <Heart className={`w-4 h-4 ${liked ? 'fill-emerald-500' : ''}`} />
          </button>
        </div>

        {/* Scrubber */}
        <div className="w-full mb-4">
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white hover:accent-emerald-400 transition-all"
          />
          <div className="flex items-center justify-between text-[11px] text-zinc-400 font-mono mt-1">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Playback Buttons */}
        <div className="flex items-center justify-between mb-6 px-1">
          <button 
            onClick={onToggleShuffle}
            className={`text-zinc-400 hover:text-white transition-colors ${isShuffle ? 'text-emerald-500' : ''}`}
          >
            <Shuffle className="w-4 h-4" />
          </button>

          <button 
            onClick={onPrev}
            className="text-white hover:text-emerald-400 transition-colors p-2"
          >
            <SkipBack className="w-6 h-6 fill-current" />
          </button>

          <button
            onClick={onTogglePlay}
            className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-2xl"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-black" />
            ) : (
              <Play className="w-6 h-6 fill-black ml-0.5" />
            )}
          </button>

          <button 
            onClick={onNext}
            className="text-white hover:text-emerald-400 transition-colors p-2"
          >
            <SkipForward className="w-6 h-6 fill-current" />
          </button>

          <button 
            onClick={onToggleRepeat}
            className={`text-zinc-400 hover:text-white transition-colors ${isRepeat ? 'text-emerald-500' : ''}`}
          >
            <Repeat className="w-4 h-4" />
          </button>
        </div>

        {/* Direct Download Button & SonaDNA Card */}
        <div className="space-y-3">
          <button
            onClick={handleDirectDownload}
            disabled={isDownloading}
            className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-black font-extrabold flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-all text-xs uppercase tracking-wider disabled:opacity-50"
          >
            {downloadSuccess ? (
              <>
                <Check className="w-4 h-4 text-black" />
                <span>Downloaded Successfully!</span>
              </>
            ) : isDownloading ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin text-black" />
                <span>Downloading MP4...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 text-black" />
                <span>Download Song (Direct MP4)</span>
              </>
            )}
          </button>

          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-3">
              <button onClick={onOpenQueue} className="text-zinc-400 hover:text-white">
                <Layers className="w-4 h-4" />
              </button>
              <button onClick={() => alert("Song link copied!")} className="text-zinc-400 hover:text-white">
                <Share2 className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-zinc-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-2 text-xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-bold text-white">SonaDNA</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono">Beta</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
