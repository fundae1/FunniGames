import { motion } from "motion/react";
import { Game } from "../types";
import { ArrowLeft, Maximize2, RefreshCw } from "lucide-react";
import { useState } from "react";

interface GamePlayerProps {
  game: Game;
  onBack: () => void;
}

export default function GamePlayer({ game, onBack }: GamePlayerProps) {
  const [key, setKey] = useState(0);

  const reloadGame = () => setKey(prev => prev + 1);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col h-full bg-black"
    >
      <div className="flex items-center justify-between p-4 bg-zinc-900 border-b border-zinc-800">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-zinc-400 hover:text-emerald-400 transition-colors font-medium"
        >
          <ArrowLeft size={20} />
          <span>Back to Hub</span>
        </button>
        
        <h2 className="text-lg font-bold text-zinc-100 absolute left-1/2 -translate-x-1/2 hidden md:block">
          {game.title}
        </h2>

        <div className="flex items-center gap-4">
          <button 
            onClick={reloadGame}
            className="p-2 text-zinc-400 hover:text-emerald-400 transition-colors"
            title="Reload Game"
          >
            <RefreshCw size={20} />
          </button>
          <button 
            className="p-2 text-zinc-400 hover:text-emerald-400 transition-colors"
            title="Fullscreen"
            onClick={() => {
              const iframe = document.getElementById('game-iframe');
              if (iframe?.requestFullscreen) {
                iframe.requestFullscreen();
              }
            }}
          >
            <Maximize2 size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 relative bg-zinc-950 flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-5xl aspect-video bg-zinc-900 rounded-2xl overflow-hidden shadow-2xl shadow-emerald-500/10 border border-zinc-800">
          <iframe
            key={key}
            id="game-iframe"
            src={game.url}
            className="w-full h-full border-none"
            allowFullScreen
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
      
      <div className="p-4 bg-zinc-900 border-t border-zinc-800 text-center text-xs text-zinc-500">
        Playing <span className="text-emerald-500 font-bold">{game.title}</span>. If the game doesn't load, it might be blocked by your network or the source site.
      </div>
    </motion.div>
  );
}
