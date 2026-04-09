import { motion } from "motion/react";
import { Game } from "../types";
import { Play } from "lucide-react";

interface GameCardProps {
  game: Game;
  onSelect: (game: Game) => void;
  key?: string;
}

export default function GameCard({ game, onSelect }: GameCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="group relative bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden cursor-pointer hover:border-emerald-500/50 transition-colors"
      onClick={() => onSelect(game)}
    >
      <div className="aspect-video w-full overflow-hidden">
        <img
          src={game.thumbnail}
          alt={game.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="bg-emerald-500 p-3 rounded-full text-black transform scale-0 group-hover:scale-100 transition-transform duration-300">
            <Play size={24} fill="currentColor" />
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-bold text-zinc-100 truncate">{game.title}</h3>
          {game.category && (
            <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700">
              {game.category}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
