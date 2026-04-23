import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, LayoutGrid } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'AI Synthetic Genesis', artist: 'AutoMuzik v1', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Deep Learning Drive', artist: 'Neural Network 09', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'Gradient Descent', artist: 'Algorithm Beats', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(err => {
          console.error("Autoplay failed:", err);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="w-full max-w-md bg-zinc-900/80 backdrop-blur-md border border-cyan-500/50 rounded-2xl p-4 shadow-[0_0_20px_rgba(34,211,238,0.15)] mt-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-cyan-400 font-bold uppercase tracking-widest text-sm flex items-center gap-2">
          <LayoutGrid size={16} /> Data Stream
        </h2>
        {isPlaying && (
          <div className="flex gap-1">
            <div className="w-1 h-3 bg-cyan-400 animate-pulse delay-75"></div>
            <div className="w-1 h-3 bg-cyan-400 animate-pulse delay-150"></div>
            <div className="w-1 h-3 bg-cyan-400 animate-pulse delay-300"></div>
          </div>
        )}
      </div>

      <div className="mb-4">
        <p className="text-fuchsia-400 font-bold truncate text-glow-fuchsia text-lg">{currentTrack.title}</p>
        <p className="text-zinc-400 text-xs tracking-wider uppercase mt-1">{currentTrack.artist}</p>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={prevTrack}
            className="p-2 text-cyan-500 hover:text-cyan-300 transition-colors"
          >
            <SkipBack size={24} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="p-3 bg-cyan-500/10 border-2 border-cyan-400 text-cyan-400 rounded-full hover:bg-cyan-400 hover:text-zinc-900 transition-all box-glow-cyan"
          >
            {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
          </button>
          
          <button 
            onClick={nextTrack}
            className="p-2 text-cyan-500 hover:text-cyan-300 transition-colors"
          >
            <SkipForward size={24} />
          </button>
        </div>
        
        <div className="text-zinc-500">
          <Volume2 size={20} />
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onEnded={nextTrack}
        preload="auto"
      />
    </div>
  );
}
