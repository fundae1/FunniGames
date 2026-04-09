import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Gamepad2, TrendingUp, LayoutGrid, Ghost } from "lucide-react";
import { Game } from "./types";
import GameCard from "./components/GameCard";
import GamePlayer from "./components/GamePlayer";

export default function App() {
  const [games, setGames] = useState<Game[]>([]);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/games.json")
      .then((res) => res.json())
      .then((data) => {
        setGames(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load games:", err);
        setLoading(false);
      });
  }, []);

  const categories = useMemo(() => {
    const cats = ["All", ...new Set(games.map((g) => g.category).filter(Boolean))];
    return cats as string[];
  }, [games]);

  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === "All" || game.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [games, searchQuery, activeCategory]);

  if (selectedGame) {
    return <GamePlayer game={selectedGame} onBack={() => setSelectedGame(null)} />;
  }

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-emerald-500/30">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("All");
            }}
          >
            <div className="bg-emerald-500 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
              <Gamepad2 className="text-black" size={24} />
            </div>
            <h1 className="text-xl font-black tracking-tighter uppercase italic">
              Game<span className="text-emerald-500">Hub</span>
            </h1>
          </div>

          <div className="flex-1 max-w-md relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-emerald-500 transition-colors" size={18} />
            <input
              type="text"
              placeholder="Search unblocked games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-zinc-600"
            />
          </div>

          <div className="hidden md:flex items-center gap-4 text-sm font-medium text-zinc-400">
            <button className="hover:text-emerald-400 transition-colors">Popular</button>
            <button className="hover:text-emerald-400 transition-colors">New</button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-12 relative overflow-hidden rounded-3xl bg-zinc-900 border border-zinc-800 p-8 md:p-12">
          <div className="relative z-10 max-w-2xl">
            <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm uppercase tracking-widest mb-4">
              <TrendingUp size={16} />
              <span>Trending Now</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              PLAY THE BEST <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">UNBLOCKED GAMES</span>
            </h2>
            <p className="text-zinc-400 text-lg mb-8 max-w-lg">
              High-speed, unblocked gaming hub. No downloads, no installs. Just pure arcade fun directly in your browser.
            </p>
            <button 
              onClick={() => {
                const firstGame = filteredGames[0];
                if (firstGame) setSelectedGame(firstGame);
              }}
              className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-8 py-4 rounded-xl transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <Ghost size={20} />
              Start Playing
            </button>
          </div>
          
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-l from-emerald-500/50 to-transparent" />
            <div className="grid grid-cols-8 gap-2 p-4">
              {Array.from({ length: 64 }).map((_, i) => (
                <div key={i} className="aspect-square bg-emerald-500/20 rounded-sm" />
              ))}
            </div>
          </div>
        </section>

        {/* Filters */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          <div className="flex items-center gap-2 mr-4 text-zinc-500">
            <LayoutGrid size={18} />
            <span className="text-sm font-bold uppercase tracking-wider">Filters</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${
                activeCategory === cat
                  ? "bg-emerald-500 text-black"
                  : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 border border-zinc-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Game Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="aspect-[4/3] bg-zinc-900 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : filteredGames.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredGames.map((game) => (
                <GameCard key={game.id} game={game} onSelect={setSelectedGame} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-20 bg-zinc-900/50 rounded-3xl border border-dashed border-zinc-800">
            <Ghost size={48} className="mx-auto text-zinc-700 mb-4" />
            <h3 className="text-xl font-bold text-zinc-400">No games found</h3>
            <p className="text-zinc-600">Try searching for something else or check another category.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-black py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-zinc-800 p-1 rounded">
              <Gamepad2 className="text-zinc-400" size={20} />
            </div>
            <span className="font-black tracking-tighter uppercase italic text-zinc-500">
              GameHub <span className="text-[10px] not-italic font-normal">v1.0.0</span>
            </span>
          </div>
          
          <div className="flex gap-8 text-sm text-zinc-500">
            <a href="#" className="hover:text-emerald-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-emerald-500 transition-colors">Terms</a>
            <a href="#" className="hover:text-emerald-500 transition-colors">Contact</a>
          </div>
          
          <p className="text-zinc-600 text-xs">
            © 2026 GameHub. All games are property of their respective owners.
          </p>
        </div>
      </footer>
    </div>
  );
}
