import React, { useState, useEffect, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopNav } from './components/TopNav';
import { BottomNav } from './components/BottomNav';
import { PlayerBar } from './components/PlayerBar';
import { HomeView } from './components/HomeView';
import { SearchView } from './components/SearchView';
import { LibraryView } from './components/LibraryView';
import { PlaylistDetailView } from './components/PlaylistDetailView';
import { FullscreenPlayerModal } from './components/FullscreenPlayerModal';
import { QueueModal } from './components/QueueModal';
import { Track, Playlist } from './types';
import { searchTracks } from './services/api';

const DEFAULT_PLAYLISTS: Playlist[] = [
  {
    id: 'pl_1',
    title: 'Party & Club Anthems',
    description: 'High energy party tracks by Badshah, Honey Singh, Diljit Dosanjh.',
    thumbnail: 'https://c.saavncdn.com/215/Shershaah-Hindi-2021-20210815161610-500x500.jpg',
    tracks: []
  },
  {
    id: 'pl_2',
    title: 'Bollywood Love Ballads',
    description: 'Soulful romantic songs including Tum Hi Ho, Channa Mereya, Kesariya.',
    thumbnail: 'https://c.saavncdn.com/430/Aashiqui-2-Hindi-2013-500x500.jpg',
    tracks: []
  }
];

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [tracks, setTracks] = useState<Track[]>([]);
  const [playlists, setPlaylists] = useState<Playlist[]>(DEFAULT_PLAYLISTS);
  const [likedTracks, setLikedTracks] = useState<Track[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  
  // Player state
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [queue, setQueue] = useState<Track[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(0.8);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [isRepeat, setIsRepeat] = useState<boolean>(false);

  // Central Audio Ref
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Modals state
  const [showFullscreen, setShowFullscreen] = useState<boolean>(false);
  const [showQueue, setShowQueue] = useState<boolean>(false);
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);

  // Initial load
  useEffect(() => {
    async function loadInitialData() {
      try {
        const data = await searchTracks("");
        if (data && data.results) {
          setTracks(data.results);
          const updated = DEFAULT_PLAYLISTS.map((pl, idx) => ({
            ...pl,
            tracks: data.results.slice(idx * 3, idx * 3 + 4)
          }));
          setPlaylists(updated);
          if (data.results.length > 0) {
            setCurrentTrack(data.results[0]);
            setQueue(data.results);
          }
        }
      } catch (err) {
        console.error("Failed to load initial tracks:", err);
      }
    }
    loadInitialData();

    const savedLiked = localStorage.getItem('synaxify_liked');
    if (savedLiked) {
      try {
        setLikedTracks(JSON.parse(savedLiked));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Save liked to localStorage
  useEffect(() => {
    localStorage.setItem('synaxify_liked', JSON.stringify(likedTracks));
  }, [likedTracks]);

  // Handle audio play/pause and track change
  useEffect(() => {
    if (audioRef.current && currentTrack) {
      if (isPlaying) {
        audioRef.current.play().catch(err => console.log("Auto-play prevented:", err));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const handlePlayTrack = (track: Track, newQueue?: Track[]) => {
    setCurrentTrack(track);
    setIsPlaying(true);
    if (newQueue) {
      setQueue(newQueue);
      const idx = newQueue.findIndex(t => t.id === track.id);
      setCurrentIndex(idx !== -1 ? idx : 0);
    }
  };

  const handleTogglePlay = () => {
    if (!currentTrack && tracks.length > 0) {
      handlePlayTrack(tracks[0], tracks);
      return;
    }
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    if (queue.length === 0) return;
    const nextIdx = isShuffle 
      ? Math.floor(Math.random() * queue.length)
      : (currentIndex + 1) % queue.length;
    setCurrentIndex(nextIdx);
    setCurrentTrack(queue[nextIdx]);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    if (queue.length === 0) return;
    const prevIdx = (currentIndex - 1 + queue.length) % queue.length;
    setCurrentIndex(prevIdx);
    setCurrentTrack(queue[prevIdx]);
    setIsPlaying(true);
  };

  const handleSeek = (time: number) => {
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const isLiked = (track: Track) => {
    return likedTracks.some(t => t.id === track.id);
  };

  const handleToggleLike = (track: Track) => {
    if (isLiked(track)) {
      setLikedTracks(likedTracks.filter(t => t.id !== track.id));
    } else {
      setLikedTracks([...likedTracks, track]);
    }
  };

  const handleCreatePlaylist = () => {
    const title = prompt("Enter new playlist name:");
    if (!title) return;
    const newPl: Playlist = {
      id: 'pl_' + Date.now(),
      title,
      description: 'Custom playlist created by you',
      thumbnail: tracks[0]?.thumbnail || 'https://c.saavncdn.com/430/Aashiqui-2-Hindi-2013-500x500.jpg',
      tracks: tracks.slice(0, 3),
      isCustom: true
    };
    setPlaylists([...playlists, newPl]);
  };

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setCurrentView('search');
  };

  return (
    <div className="flex h-screen w-screen bg-black overflow-hidden font-sans select-none text-white relative">
      {/* Central Global Audio Element */}
      {currentTrack && (
        <audio
          ref={audioRef}
          src={currentTrack.download_url}
          onTimeUpdate={() => {
            if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
          }}
          onLoadedMetadata={() => {
            if (audioRef.current) setDuration(audioRef.current.duration);
          }}
          onEnded={() => {
            if (isRepeat && audioRef.current) {
              audioRef.current.currentTime = 0;
              audioRef.current.play();
            } else {
              handleNext();
            }
          }}
        />
      )}

      {/* Sidebar Overlay Drawer */}
      {isSidebarOpen && (
        <Sidebar
          currentView={currentView}
          setCurrentView={(v) => {
            setSelectedPlaylist(null);
            setCurrentView(v);
          }}
          playlists={playlists}
          onCreatePlaylist={handleCreatePlaylist}
          onSelectPlaylist={(pl) => {
            setSelectedPlaylist(pl);
            setCurrentView('playlist');
          }}
          onClose={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Container */}
      <div className="flex-1 flex flex-col h-screen min-w-0 bg-[#121212] w-full relative pb-32">
        <TopNav
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          currentView={currentView}
          setCurrentView={setCurrentView}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onPlayTrack={handlePlayTrack}
        />

        {/* View Router */}
        <div className="flex-1 flex flex-col min-h-0 relative">
          {selectedPlaylist && currentView === 'playlist' ? (
            <PlaylistDetailView
              playlist={selectedPlaylist}
              onBack={() => {
                setSelectedPlaylist(null);
                setCurrentView('home');
              }}
              onPlayTrack={handlePlayTrack}
              onToggleLike={handleToggleLike}
              isLiked={isLiked}
            />
          ) : currentView === 'home' ? (
            <HomeView
              tracks={tracks}
              onPlayTrack={handlePlayTrack}
              onToggleLike={handleToggleLike}
              isLiked={isLiked}
              onSelectPlaylist={(pl) => {
                setSelectedPlaylist(pl);
                setCurrentView('playlist');
              }}
              playlists={playlists}
            />
          ) : currentView === 'search' ? (
            <SearchView
              onPlayTrack={handlePlayTrack}
              onToggleLike={handleToggleLike}
              isLiked={isLiked}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          ) : currentView === 'library' || currentView === 'liked' ? (
            <LibraryView
              likedTracks={likedTracks}
              playlists={playlists}
              onPlayTrack={handlePlayTrack}
              onToggleLike={handleToggleLike}
              isLiked={isLiked}
              onCreatePlaylist={handleCreatePlaylist}
              onSelectPlaylist={(pl) => {
                setSelectedPlaylist(pl);
                setCurrentView('playlist');
              }}
            />
          ) : (
            <HomeView
              tracks={tracks}
              onPlayTrack={handlePlayTrack}
              onToggleLike={handleToggleLike}
              isLiked={isLiked}
              onSelectPlaylist={(pl) => {
                setSelectedPlaylist(pl);
                setCurrentView('playlist');
              }}
              playlists={playlists}
            />
          )}
        </div>

        {/* Bottom Stack: Player Bar sits above Bottom Nav */}
        <div className="fixed bottom-14 left-0 right-0 z-30">
          <PlayerBar
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            onTogglePlay={handleTogglePlay}
            onNext={handleNext}
            onPrev={handlePrev}
            isLiked={isLiked}
            onToggleLike={handleToggleLike}
            onOpenFullscreen={() => setShowFullscreen(true)}
            onOpenQueue={() => setShowQueue(!showQueue)}
            queueLength={queue.length}
          />
        </div>

        {/* Spotify Mobile Bottom Navigation Bar at absolute bottom */}
        <BottomNav
          currentView={currentView}
          setCurrentView={setCurrentView}
          onCreatePlaylist={handleCreatePlaylist}
        />
      </div>

      {/* Fullscreen Player Modal */}
      {showFullscreen && currentTrack && (
        <FullscreenPlayerModal
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          onSeek={handleSeek}
          onTogglePlay={handleTogglePlay}
          onNext={handleNext}
          onPrev={handlePrev}
          onClose={() => setShowFullscreen(false)}
          isLiked={isLiked}
          onToggleLike={handleToggleLike}
          onOpenQueue={() => setShowQueue(!showQueue)}
          isShuffle={isShuffle}
          onToggleShuffle={() => setIsShuffle(!isShuffle)}
          isRepeat={isRepeat}
          onToggleRepeat={() => setIsRepeat(!isRepeat)}
        />
      )}

      {/* Queue Drawer */}
      {showQueue && (
        <QueueModal
          queue={queue}
          currentIndex={currentIndex}
          onClose={() => setShowQueue(false)}
          onSelectTrack={(idx) => {
            setCurrentIndex(idx);
            setCurrentTrack(queue[idx]);
            setIsPlaying(true);
          }}
        />
      )}
    </div>
  );
};
