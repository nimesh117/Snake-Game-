import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';

export default function App() {
  return (
    <div className="bg-[#050505] text-zinc-100 font-sans min-h-screen w-full overflow-x-hidden flex flex-col p-6 items-center">
      
      <div className="w-full max-w-5xl flex flex-col min-h-full flex-1">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:justify-between md:items-end mb-8 border-b border-zinc-800 pb-4 w-full gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 italic">
              SYNTH_SERPENT v1.0
            </h1>
            <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest mt-1">Neon Audio-Reactive Simulation</p>
          </div>
        </header>

        {/* Main Content Grid */}
        <main className="flex-1 flex flex-col items-center justify-center w-full min-h-0">
          <SnakeGame />
        </main>

        {/* Music Player Chrome */}
        <MusicPlayer />
      </div>
      
    </div>
  );
}

