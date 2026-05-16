import { motion } from "motion/react";

interface RoseCardProps {
  name: string;
  description: string;
  image: string;
  rarity: "Common" | "Rare" | "Legendary" | "Mythical";
  color: string;
}

export default function RoseCard({ name, description, image, rarity, color }: RoseCardProps) {
  const getRarityColor = () => {
    switch (rarity) {
      case "Mythical": return "text-purple-400 border-purple-500/50";
      case "Legendary": return "text-amber-400 border-amber-500/50";
      case "Rare": return "text-blue-400 border-blue-500/50";
      default: return "text-rose-400 border-rose-500/50";
    }
  };

  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      className="group relative h-[450px] w-full cursor-pointer overflow-hidden rounded-2xl transition-all duration-500"
    >
      {/* Background Image */}
      <img
        src={image}
        alt={name}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      
      {/* Glowing Border effect */}
      <div className={`absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[${color}] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <div className={`mb-2 inline-block rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${getRarityColor()} glass`}>
          {rarity}
        </div>
        <h3 className="mb-2 font-display text-2xl font-bold tracking-tight text-white group-hover:text-glow">
          {name}
        </h3>
        <p className="line-clamp-2 font-sans text-sm text-gray-300 transition-opacity duration-500 group-hover:opacity-100 opacity-60">
          {description}
        </p>
        
        {/* Decorative elements */}
        <div className="mt-4 flex items-center gap-2 overflow-hidden opacity-0 transition-all duration-500 group-hover:opacity-100">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-white/20 to-transparent" />
          <span className="font-display text-[10px] uppercase tracking-[0.2em] text-white/50">Explore Essence</span>
        </div>
      </div>
    </motion.div>
  );
}
