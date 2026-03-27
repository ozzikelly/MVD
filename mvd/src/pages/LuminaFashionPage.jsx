import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, Filter, Grid, List, 
  Star, Heart, ShoppingBag, SlidersHorizontal, 
  ArrowUpDown, X
} from 'lucide-react';

const LuminaFashionPage = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(true);
  const [sortBy, setSortBy] = useState('Newest');

  // Sample Premium Data
  const products = useMemo(() => [
    { id: 1, name: "Midnight Obsidian Blazer", price: 299, oldPrice: 450, rating: 4.8, tag: "New", img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=600" },
    { id: 2, name: "Gold Ember Silk Gown", price: 850, oldPrice: null, rating: 5.0, tag: "Exclusive", img: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=600" },
    { id: 3, name: "Aura Leather Chelsea Boots", price: 420, oldPrice: 550, rating: 4.7, tag: "Sale", img: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=600" },
    { id: 4, name: "Cyberpunk Techwear Jacket", price: 185, oldPrice: null, rating: 4.5, tag: null, img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600" },
    { id: 5, name: "Nebula Velvet Suit", price: 1200, oldPrice: 1500, rating: 4.9, tag: "Limited", img: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?q=80&w=600" },
    { id: 6, name: "Lunar White Cashmere Scarf", price: 95, oldPrice: null, rating: 4.6, tag: "Essentials", img: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=600" },
  ], []);

  // Animation Variants
  const containerVars = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVars = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100 pb-20">
      {/* 1. BREADCRUMBS */}
      <nav className="px-6 py-4 flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-500 font-bold">
        <span className="hover:text-[#FFD700] cursor-pointer">Home</span>
        <ChevronRight size={10} />
        <span className="text-[#FFD700]">Fashion</span>
      </nav>

      {/* 2. HERO BANNER */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative h-[400px] mx-6 rounded-3xl overflow-hidden mb-12 group"
      >
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          alt="Fashion Hero"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent flex flex-col justify-center px-12">
          <motion.h1 
            initial={{ x: -50 }}
            animate={{ x: 0 }}
            className="text-6xl font-black italic uppercase tracking-tighter mb-4"
          >
            The 2026 <br /> <span className="text-[#FFD700]">Couture</span> Edition
          </motion.h1>
          <p className="text-gray-300 max-w-md mb-8 text-sm leading-relaxed">
            Experience the intersection of high-fidelity aesthetics and sustainable luxury. Every piece is a statement in the dark.
          </p>
          <button className="bg-[#FFD700] text-black font-black uppercase text-xs px-8 py-4 rounded-full w-fit hover:bg-white hover:scale-105 transition-all active:scale-95 shadow-[0_10px_30px_rgba(255,215,0,0.3)]">
            Explore Collection
          </button>
        </div>
      </motion.section>

      <div className="px-6 flex gap-8">
        {/* 3. LEFT FILTER PANEL (Amazon Inspired) */}
        <AnimatePresence mode="wait">
          {isFilterOpen && (
            <motion.aside 
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              className="w-64 hidden lg:block shrink-0 space-y-8"
            >
              <div>
                <h3 className="text-[#FFD700] text-xs font-black uppercase tracking-widest mb-4">Department</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="text-white font-bold cursor-pointer">Luxury Wear</li>
                  <li className="hover:text-[#FFD700] cursor-pointer transition-colors">Streetwear</li>
                  <li className="hover:text-[#FFD700] cursor-pointer transition-colors">Formal</li>
                  <li className="hover:text-[#FFD700] cursor-pointer transition-colors">Accessories</li>
                </ul>
              </div>

              <div>
                <h3 className="text-[#FFD700] text-xs font-black uppercase tracking-widest mb-4">Price Range</h3>
                <input type="range" className="w-full accent-[#FFD700] mb-2" />
                <div className="flex justify-between text-[10px] font-mono text-gray-500">
                  <span>$0</span>
                  <span>$5000+</span>
                </div>
              </div>

              <div>
                <h3 className="text-[#FFD700] text-xs font-black uppercase tracking-widest mb-4">Color Palette</h3>
                <div className="flex flex-wrap gap-2">
                  {['bg-black', 'bg-white', 'bg-yellow-500', 'bg-red-600', 'bg-blue-700'].map((c, i) => (
                    <button key={i} className={`w-6 h-6 rounded-full border border-white/10 ${c} hover:scale-125 transition-transform`} />
                  ))}
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* 4. MAIN PRODUCT AREA */}
        <div className="flex-1">
          {/* SORTBAR */}
          <div className="flex items-center justify-between mb-8 bg-[#1a1a1a] p-4 rounded-2xl border border-white/5">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="lg:hidden flex items-center gap-2 text-xs font-bold uppercase"
              >
                <Filter size={16} /> Filter
              </button>
              <span className="text-xs text-gray-500 font-medium">Showing 124 results</span>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="hidden sm:flex items-center gap-2 bg-black rounded-lg p-1 border border-white/10">
                <button className="p-1.5 bg-[#FFD700] text-black rounded-md"><Grid size={14} /></button>
                <button className="p-1.5 text-gray-500"><List size={14} /></button>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold">
                <ArrowUpDown size={14} className="text-[#FFD700]" />
                <select className="bg-transparent border-none focus:ring-0 cursor-pointer">
                  <option>Sort by: Newest</option>
                  <option>Price: Low to High</option>
                  <option>Top Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* PRODUCT GRID */}
          <motion.div 
            variants={containerVars}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8"
          >
            {products.map((p) => (
              <motion.div 
                key={p.id}
                variants={itemVars}
                whileHover={{ y: -10 }}
                className="group relative bg-[#151515] rounded-3xl border border-white/5 overflow-hidden transition-all hover:border-[#FFD700]/30 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
              >
                {/* Product Image */}
                <div className="relative h-[380px] overflow-hidden">
                  <img src={p.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={p.name} />
                  {p.tag && (
                    <span className="absolute top-4 left-4 bg-[#FFD700] text-black text-[10px] font-black uppercase px-3 py-1 rounded-full italic">
                      {p.tag}
                    </span>
                  )}
                  <button className="absolute top-4 right-4 p-2.5 rounded-full bg-black/40 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-[#FFD700] hover:text-black active:scale-90">
                    <Heart size={18} />
                  </button>
                  
                  {/* Quick Add Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-black to-transparent">
                    <button className="w-full bg-white text-black font-black uppercase text-xs py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#FFD700] transition-colors">
                      <ShoppingBag size={16} /> Add to Cart
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} className={i < Math.floor(p.rating) ? "text-[#FFD700] fill-[#FFD700]" : "text-gray-700"} />
                    ))}
                    <span className="text-[10px] font-mono text-gray-500 ml-1">{p.rating}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 line-clamp-1">{p.name}</h3>
                  <div className="flex items-baseline gap-3">
                    <span className="text-[#FFD700] text-xl font-black italic">${p.price}</span>
                    {p.oldPrice && (
                      <span className="text-gray-600 text-sm line-through font-medium">${p.oldPrice}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* LOAD MORE */}
          <div className="mt-16 flex justify-center">
            <button className="px-10 py-4 border border-white/10 rounded-full text-xs font-black uppercase tracking-widest hover:border-[#FFD700] hover:text-[#FFD700] transition-all active:scale-95">
              Load More Pieces
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LuminaFashionPage;