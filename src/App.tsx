import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Scroll, Heart, Info, Send, Loader2, ChevronRight } from "lucide-react";
import PetalParticles from "./components/ParticleSystem";
import RoseCard from "./components/RoseCard";

interface Quote {
  quote: string;
  author: string;
}

const ROSES = [
  {
    name: "Crystal Essence",
    rarity: "Mythical" as const,
    color: "#a5f3fc",
    image: "https://images.unsplash.com/photo-1548231012-9c16b7134372?auto=format&fit=crop&q=80&w=800",
    description: "A rose born from frozen tears of the moon, granting sight into the spirit realm."
  },
  {
    name: "Nebula Bloom",
    rarity: "Legendary" as const,
    color: "#d946ef",
    image: "https://images.unsplash.com/photo-1559563362-c667bb5f5480?auto=format&fit=crop&q=80&w=800",
    description: "Pulverized stardust found within the petals of a flower that only blooms during an eclipse."
  },
  {
    name: "Gilded Sunburst",
    rarity: "Rare" as const,
    color: "#fbbf24",
    image: "https://images.unsplash.com/photo-1550131495-236b28cb4be3?auto=format&fit=crop&q=80&w=800",
    description: "Forged in the heart of a solar flare, this rose represents eternal vitality and warmth."
  },
  {
    name: "Midnight Shade",
    rarity: "Mythical" as const,
    color: "#4ade80",
    image: "https://images.unsplash.com/photo-1496062031456-07b8f162a322?auto=format&fit=crop&q=80&w=800",
    description: "The rarest form of shadow magic, petals that absorb all light to protect the user."
  }
];

const MYTHS = [
  {
    title: "The First Bloom",
    content: "Legend says the first rose was created from the dawn's first light mixed with the dew of a thousand worlds.",
    icon: <Sparkles className="w-6 h-6" />
  },
  {
    title: "The Silent Sentinel",
    content: "Roses are the silent keepers of secrets. In the RoseGalaxy, whisper once to a thorn, and it will guard your truth forever.",
    icon: <Scroll className="w-6 h-6" />
  },
  {
    title: "Celestial Bonds",
    content: "When two roses entwine, a soul-bond is formed that transcends time and space across the universe.",
    icon: <Heart className="w-6 h-6" />
  }
];

export default function App() {
  const [theme, setTheme] = useState("");
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeMyth, setActiveMyth] = useState(0);

  const generateQuotes = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme: theme || "romantic fantasy" })
      });
      const data = await res.json();
      setQuotes(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen font-sans selection:bg-rose-500/30 overflow-x-hidden bg-[#0a0508]">
      <div className="galaxy-bg" />
      <div className="petal-static w-6 h-10 top-20 left-[15%] rotate-45" />
      <div className="petal-static w-4 h-8 top-60 left-[45%] rotate-[120deg]" />
      <div className="petal-static w-8 h-12 top-40 right-[10%] -rotate-12" />
      <div className="petal-static w-5 h-9 bottom-40 right-[30%] rotate-90" />
      
      <PetalParticles />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-rose-primary flex items-center justify-center">
            <div className="w-3 h-3 bg-rose-primary rounded-full"></div>
          </div>
          <h1 className="font-display text-2xl font-bold tracking-widest uppercase glow-text">RoseGalaxy</h1>
        </div>
        <div className="hidden md:flex items-center gap-10">
          {['Mythology', 'Gallery', 'AI Oracle'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-[10px] font-semibold uppercase tracking-widest text-white/70 hover:text-white transition-colors">
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative flex min-h-screen items-center justify-center pt-20 px-12">
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="z-10 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-block text-rose-primary text-sm font-semibold tracking-[0.3em] uppercase"
            >
              Chapter IV: The Crimson Nova
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="font-display text-7xl md:text-8xl leading-tight"
            >
              Where Stars <br/><span className="italic">Bloom</span> in Dust.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="max-w-md text-lg text-gray-400 font-light"
            >
              Journey through the celestial gardens of the Andromeda sector, where roses are forged from the cooling hearts of dying suns.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex gap-4"
            >
              <a
                href="#ai-oracle"
                className="px-8 py-4 bg-rose-primary text-white rounded-full font-bold tracking-wide shadow-lg shadow-rose-primary/30 hover:scale-105 active:scale-95 transition-all text-xs uppercase"
              >
                Summon a Quote
              </a>
              <a
                href="#gallery"
                className="px-8 py-4 border border-white/20 hover:bg-white/5 rounded-full font-bold tracking-wide transition-all text-xs uppercase"
              >
                Enter Nebula
              </a>
            </motion.div>
          </div>

          <div className="relative flex justify-center items-center">
            <div className="absolute w-[400px] h-[400px] bg-rose-primary/10 rounded-full blur-[100px]" />
            <div className="rose-core">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="rose-layer scale-110" />
              <motion.div animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="rose-layer scale-125 rotate-[15deg]" />
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="rose-layer scale-150 rotate-[75deg]" />
              <motion.div animate={{ rotate: -360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="rose-layer scale-[1.7] rotate-[130deg] opacity-20" />
            </div>
          </div>
        </div>
      </header>

      {/* Gallery Section */}
      <section id="gallery" className="relative py-32 px-8 bg-black/50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="text-rose-500 font-display text-xs uppercase tracking-widest mb-2 font-bold italic">The Archive</div>
              <h2 className="font-display text-4xl font-bold uppercase tracking-tight">Ethereal Blooms</h2>
            </div>
            <p className="max-w-md text-white/50 text-sm italic">Each flower in our sanctuary has been gathered from the furthest reaches of the RoseGalaxy, carrying its own unique frequency of magic.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ROSES.map((rose, i) => (
              <motion.div
                key={rose.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <RoseCard {...rose} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mythology Section */}
      <section id="mythology" className="py-32 px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative flex justify-center items-center">
            <div className="absolute w-[500px] h-[500px] bg-rose-primary/5 rounded-full blur-[120px]" />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-white/5"
            />
            <div className="absolute inset-10 rounded-full border border-white/5" />
            <div className="rose-core scale-150 opacity-20 blur-sm absolute" />
            <img 
              src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800" 
              className="relative w-[60%] aspect-square object-cover rounded-full shadow-2xl border-4 border-white/10"
              alt="Rose Mythology"
            />
          </div>
          
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="text-rose-primary text-sm font-semibold tracking-[0.3em] uppercase">Lore & Legends</div>
              <h2 className="font-display text-5xl font-bold uppercase glow-text">Ancient Mythology</h2>
            </div>
            <div className="space-y-6">
              {MYTHS.map((myth, i) => (
                <div 
                  key={myth.title}
                  className={`p-8 rounded-[24px] transition-all duration-500 cursor-pointer ${activeMyth === i ? 'glass bg-white/5 scale-[1.02]' : 'hover:bg-white/3'}`}
                  onClick={() => setActiveMyth(i)}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`${activeMyth === i ? 'text-rose-primary' : 'text-white/40'}`}>
                      {myth.icon}
                    </div>
                    <h3 className="font-display text-xl font-bold tracking-tight uppercase">{myth.title}</h3>
                  </div>
                  <AnimatePresence>
                    {activeMyth === i && (
                      <motion.p 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="text-sm leading-relaxed text-gray-400 font-light overflow-hidden"
                      >
                        {myth.content}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Quote Generator Section */}
      <section id="ai-oracle" className="py-32 px-8 bg-rose-950/20">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-8 glass px-4 py-2 rounded-full border-rose-500/20">
            <span className="w-2 h-2 rounded-full bg-rose-primary animate-pulse" />
            <span className="text-[10px] uppercase tracking-widest font-bold">The Rose Oracle is Awake</span>
          </div>
          <h2 className="font-display text-4xl font-bold uppercase mb-6 glow-text">Ask the Universe</h2>
          <p className="text-white/60 mb-12 italic">Whisper a theme of the heart, and the Rose Oracle will weave a constellation of romantic wisdom just for you.</p>
          
          <div className="relative mb-20">
            <input 
              type="text" 
              placeholder="Enter a theme (e.g. Star-crossed Lovers, Eternal Morning)..."
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-6 px-10 text-white placeholder:text-white/20 focus:outline-none focus:border-rose-primary/50 transition-colors pr-32 glass"
            />
            <button 
              onClick={generateQuotes}
              disabled={loading}
              className="absolute right-2 top-2 bottom-2 bg-rose-primary hover:bg-rose-primary/80 disabled:bg-rose-900 text-white px-8 rounded-full transition-all duration-300 flex items-center gap-2 font-bold text-xs uppercase tracking-widest"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Send size={16} />}
              Summon
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {quotes.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 glass rounded-3xl border-rose-500/10 flex flex-col justify-between items-center h-full relative group"
                >
                  <Heart className="absolute top-4 right-4 w-4 h-4 text-rose-500/20 transition-all duration-500 group-hover:text-rose-500 group-hover:scale-125" />
                  <p className="font-serif italic leading-relaxed text-lg mb-6 text-white/90">"{item.quote}"</p>
                  <p className="text-[10px] uppercase tracking-widest text-rose-400 font-bold">— {item.author}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-32 px-12 border-t border-white/5 relative bg-black/40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 items-center gap-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-glow">
              <div className="w-6 h-6 rounded-full border border-rose-primary flex items-center justify-center">
                <div className="w-2 h-2 bg-rose-primary rounded-full"></div>
              </div>
              <h1 className="font-display text-xl font-bold tracking-widest uppercase">RoseGalaxy</h1>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed max-w-xs">
              Born from the Dyson rings of ancient star systems, our sanctuary preserves the genetic code of the first celestial blooms.
            </p>
          </div>

          <div className="flex flex-col items-center gap-6">
              <div className="flex gap-8">
                  {['Twitter', 'Discord', 'Magic'].map(plat => (
                    <a key={plat} href="#" className="text-[10px] font-semibold uppercase tracking-widest text-white/40 hover:text-rose-primary transition-colors">{plat}</a>
                  ))}
              </div>
              <div className="text-white/20 text-[10px] uppercase tracking-widest text-center italic">
                Preserving Eternal Light &bull; &copy; 2026 Sanctuary
              </div>
          </div>

          <div className="glass p-6 space-y-4">
             <div className="flex justify-between items-center">
                <span className="text-[10px] uppercase tracking-widest text-rose-primary font-bold">Galaxy Status</span>
                <span className="text-[10px] font-mono text-white/50">67% BLOOM</span>
             </div>
             <div className="h-1 bg-white/5 overflow-hidden rounded-full font-bold">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "67%" }}
                  className="h-full bg-rose-primary" 
                />
             </div>
          </div>
        </div>
      </footer>

      {/* Cinematic Overlays */}
      <div className="fixed inset-0 pointer-events-none z-50">
        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-black/50 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-black/50 to-transparent" />
      </div>
    </div>
  );
}
