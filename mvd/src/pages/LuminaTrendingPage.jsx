import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Flame, 
  TrendingUp, 
  Filter, 
  ChevronDown, 
  Star, 
  ShoppingCart, 
  Heart,
  Eye,
  Zap,
  Clock
} from 'lucide-react';

const LuminaTrendingPage = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('Trending Score');

  // --- 2026 Trending Data (Mixed Premium Categories) ---
  const trendingProducts = useMemo(() => [
    {
      id: 301,
      name: "Cyber-Shell Parka",
      price: 899,
      oldPrice: 1200,
      rating: 5.0,
      trendingScore: "98%",
      category: "Fashion",
      tag: "Top 1",
      img: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=800"
    },
    {
      id: 302,
      name: "Neural Link Buds Pro",
      price: 299,
      rating: 4.9,
      trendingScore: "95%",
      category: "Electronics",
      tag: "Viral",
      img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=800"
    },
    {
      id: 303,
      name: "Lumina Glow Serum v2",
      price: 125,
      oldPrice: 180,
      rating: 4.8,
      trendingScore: "92%",
      category: "Beauty",
      tag: "Restocked",
      img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800"
    },
    {
      id: 304,
      name: "Titanium Gaming Rig",
      price: 3400,
      rating: 5.0,
      trendingScore: "97%",
      category: "Gaming",
      tag: "Hot",
      img: "https://images.unsplash.com/photo-1587202376732-f2e2b51debca?q=80&w=800"
    },
    {
      id: 305,
      name: "Aura Smart Ring",
      price: 450,
      rating: 4.7,
      trendingScore: "89%",
      category: "Wearables",
      tag: "New",
      img: "https://images.unsplash.com/photo-1635616207964-996211323424?q=80&w=800"
    },
    {
      id: 306,
      name: "Midnight Silk Suit",
      price: 1200,
      rating: 4.9,
      trendingScore: "94%",
      category: "Fashion",
      tag: "Exclusive",
      img: "https://images.unsplash.com/photo-1594932224491-db243873db74?q=80&w=800"
    },
    {
      id: 307,
      name: "Vortex Drone 8K",
      price: 1800,
      oldPrice: 2200,
      rating: 4.8,
      trendingScore: "91%",
      category: "Drones",
      tag: "Limited",
      img: "https://images.unsplash.com/photo-1527977966376-1c841de9d21a?q=80&w=800"
    },
    {
      id: 308,
      name: "Carbon Fiber Wallet",
      price: 85,
      rating: 4.6,
      trendingScore: "88%",
      category: "Accessories",
      tag: "Best Seller",
      img: "https://images.unsplash.com/photo-1627123430984-7165979f5442?q=80&w=800"
    }
  ], []);

  // --- Framer Motion Variants ---
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pb-20 selection:bg-[#FFD700]/30">
      
      {/* 1. BREADCRUMBS */}
      <nav className="px-8 py-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] font-black opacity-60">
        <span className="hover:text-[#FFD700] cursor-pointer transition-colors">Lumina</span>
        <span className="text-gray-800">/</span>
        <span className="text-[#FFD700]">Trending</span>
      </nav>

      {/* 2. CINEMATIC HERO */}
      <section className="relative h-[500px] mx-6 rounded-[3rem] overflow-hidden border border-white/5 bg-[#080808]">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2 }}
          className="absolute inset-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1600" 
            className="w-full h-full object-cover opacity-40 blur-[2px]"
            alt="Trending Background"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent" />
        </motion.div>

        <div className="relative h-full flex flex-col justify-center items-center text-center px-6 z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 px-6 py-2 bg-[#FFD700]/10 border border-[#FFD700]/20 rounded-full mb-8"
          >
            <Flame size={14} className="text-[#FFD700] animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD700]">
              1,847 People Shopping This Hour
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-none mb-6"
          >
            Hot <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#FFD700] to-white">Right Now.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gray-400 max-w-xl text-sm md:text-base font-medium leading-relaxed mb-10"
          >
            The 2026 Pulse. We monitor global aesthetics in real-time to bring you the highest-demand units before they're gone.
          </motion.p>

          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(255, 215, 0, 0.15)" }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-5 bg-[#FFD700] text-black font-black uppercase text-[10px] tracking-widest rounded-full"
          >
            Explore Viral Collection
          </motion.button>
        </div>
      </section>

      {/* 3. CONTROLS BAR */}
      <div className="px-8 mt-16 mb-10 flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="space-y-2">
          <h2 className="text-3xl font-black italic uppercase tracking-tighter">Current Heat</h2>
          <div className="flex items-center gap-4 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
            <span>Showing 48 Results</span>
            <span className="w-1 h-1 bg-gray-800 rounded-full"></span>
            <span className="text-[#FFD700]">Live Update: Just now</span>
          </div>
        </div>

        <div className="flex gap-4 w-full md:w-auto">
          <button 
            onClick={() => setIsFilterOpen(true)}
            className="lg:hidden flex-1 px-6 py-4 bg-[#111] border border-white/5 rounded-2xl flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-widest"
          >
            <Filter size={14} /> Refine
          </button>
          
          <div className="relative flex-1 md:w-72">
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full appearance-none px-8 py-4 bg-[#111] border border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-[#FFD700]/40 cursor-pointer"
            >
              <option>Trending Score</option>
              <option>Newest First</option>
              <option>Price: Low to High</option>
              <option>Top Rated</option>
            </select>
            <ChevronDown size={14} className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="flex px-8 gap-10">
        
        {/* 4. LEFT FILTERS (Amazon style but Premium) */}
        <aside className="hidden lg:block w-72 shrink-0 space-y-10">
          <FilterGroup title="Categories">
            {['Fashion', 'Electronics', 'Beauty', 'Gaming', 'Home Decor'].map(cat => (
              <label key={cat} className="flex items-center justify-between group cursor-pointer py-1">
                <span className="text-xs text-gray-500 group-hover:text-white transition-colors uppercase font-bold tracking-tight">{cat}</span>
                <input type="checkbox" className="w-4 h-4 rounded bg-[#111] border-white/10 checked:bg-[#FFD700] transition-all cursor-pointer" />
              </label>
            ))}
          </FilterGroup>

          <FilterGroup title="Heat Index">
            <div className="pt-4">
              <input type="range" className="w-full accent-[#FFD700]" />
              <div className="flex justify-between mt-2 text-[8px] font-black uppercase text-gray-600 tracking-tighter">
                <span>Steady</span>
                <span className="text-[#FFD700]">Viral</span>
              </div>
            </div>
          </FilterGroup>

          <div className="p-8 bg-gradient-to-br from-[#111] to-[#0a0a0a] rounded-[2.5rem] border border-white/5">
            <TrendingUp className="text-[#FFD700] mb-4" />
            <h4 className="text-sm font-black uppercase mb-2 tracking-tight">Style Analytics</h4>
            <p className="text-[10px] text-gray-500 leading-relaxed">Our AI detects a 40% surge in metallic textures this week. <span className="text-[#FFD700]">Read Report</span></p>
          </div>
        </aside>

        {/* 5. MAIN GRID */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {trendingProducts.map(product => (
            <TrendingCard key={product.id} product={product} variants={fadeInUp} />
          ))}
        </motion.div>
      </div>

      {/* MOBILE FILTER OVERLAY */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-black/90 backdrop-blur-xl p-10 lg:hidden"
          >
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-3xl font-black italic uppercase">Refine Heat</h2>
              <button onClick={() => setIsFilterOpen(false)} className="text-[#FFD700] text-sm uppercase font-black">Close</button>
            </div>
            {/* Mobile filters would mirror desktop */}
            <p className="text-gray-500 uppercase text-xs font-mono tracking-widest">Adjusting parameters...</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- HELPER COMPONENTS ---

const FilterGroup = ({ title, children }) => (
  <div className="border-b border-white/5 pb-8">
    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 mb-6">{title}</h3>
    <div className="space-y-3">{children}</div>
  </div>
);

const TrendingCard = ({ product, variants }) => {
  return (
    <motion.div 
      variants={variants}
      whileHover={{ y: -12 }}
      className="group relative bg-[#0d0d0d] rounded-[2.5rem] border border-white/5 overflow-hidden transition-all hover:border-[#FFD700]/30"
    >
      {/* BADGE */}
      <div className="absolute top-6 left-6 z-20 flex flex-col gap-2">
        <span className="px-4 py-1.5 bg-[#FFD700] text-black text-[8px] font-black uppercase tracking-widest rounded-full shadow-lg">
          {product.tag}
        </span>
        <div className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-full flex items-center gap-2">
          <Flame size={10} className="text-[#FFD700]" />
          <span className="text-[8px] font-black text-white">{product.trendingScore} Heat</span>
        </div>
      </div>

      {/* IMAGE */}
      <div className="relative aspect-[4/5] overflow-hidden bg-black">
        <img 
          src={product.img} 
          alt={product.name} 
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000 ease-out"
        />
        
        {/* QUICK ACTIONS */}
        <div className="absolute bottom-6 left-6 right-6 translate-y-20 group-hover:translate-y-0 transition-transform duration-500 flex gap-2">
          <button className="flex-1 py-4 bg-white text-black font-black uppercase text-[10px] tracking-widest rounded-2xl hover:bg-[#FFD700] transition-colors">
            Quick Add
          </button>
          <button className="p-4 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl text-white hover:text-[#FFD700] transition-colors">
            <Heart size={18} />
          </button>
        </div>
      </div>

      {/* INFO */}
      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-bold text-white group-hover:text-[#FFD700] transition-colors max-w-[70%] leading-tight">
            {product.name}
          </h3>
          <div className="flex flex-col items-end">
            <span className="text-2xl font-black italic">${product.price}</span>
            {product.oldPrice && (
              <span className="text-[10px] text-gray-600 line-through font-mono">${product.oldPrice}</span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={10} className={i < Math.floor(product.rating) ? "fill-[#FFD700] text-[#FFD700]" : "text-gray-800"} />
            ))}
          </div>
          <div className="flex items-center gap-2 text-[8px] font-black text-gray-500 uppercase tracking-widest">
            <Eye size={12} /> 12.4k Views
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LuminaTrendingPage;