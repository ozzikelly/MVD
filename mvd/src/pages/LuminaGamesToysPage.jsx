import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Gamepad2, 
  Cpu, 
  Box, 
  Rocket, 
  Trophy, 
  Layers, 
  Filter, 
  ChevronDown, 
  Star, 
  ShoppingCart, 
  Zap,
  Monitor
} from 'lucide-react';

const LuminaGamesToysPage = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  // --- 2026 Gaming & Premium Toy Data ---
  const gameProducts = useMemo(() => [
    {
      id: 401,
      name: "Neural Drift VR Pro",
      price: 1299,
      rating: 5.0,
      age: "13+",
      tag: "Next-Gen",
      category: "VR/AR",
      specs: ["4K OLED", "Eye Tracking", "Wireless"],
      img: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=800"
    },
    {
      id: 402,
      name: "Titan-X Mech Figure",
      price: 450,
      oldPrice: 550,
      rating: 4.9,
      age: "8+",
      category: "Action Figures",
      tag: "Collector's Item",
      specs: ["Die-Cast", "App-Controlled", "LEDs"],
      img: "https://images.unsplash.com/photo-1585120810355-35b344696083?q=80&w=800"
    },
    {
      id: 403,
      name: "Holo-Build Mars Colony",
      price: 320,
      rating: 4.8,
      age: "10+",
      category: "STEM Toys",
      tag: "STEM Ready",
      specs: ["AR Integration", "2400 Pieces", "Modular"],
      img: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?q=80&w=800"
    },
    {
      id: 404,
      name: "Lumina Edge Console",
      price: 699,
      rating: 5.0,
      age: "All Ages",
      category: "Consoles",
      tag: "Flagship",
      specs: ["2TB NVMe", "8K RayTracing", "Liquid Cool"],
      img: "https://images.unsplash.com/photo-1605898835373-02f740d05d1d?q=80&w=800"
    },
    {
      id: 405,
      name: "Aura RGB Controller",
      price: 180,
      rating: 4.7,
      age: "13+",
      category: "PC Gear",
      tag: "Limited Edition",
      specs: ["Haptic 2.0", "Custom Shell", "Pro-Tension"],
      img: "https://images.unsplash.com/photo-1605898835373-02f740d05d1d?q=80&w=800"
    }
  ], []);

  const categories = [
    { name: 'All', icon: <Gamepad2 size={18} /> },
    { name: 'Consoles', icon: <Monitor size={18} /> },
    { name: 'VR/AR', icon: <Cpu size={18} /> },
    { name: 'Action Figures', icon: <Box size={18} /> },
    { name: 'STEM Toys', icon: <Rocket size={18} /> },
    { name: 'PC Gear', icon: <Layers size={18} /> },
  ];

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return gameProducts;
    return gameProducts.filter(p => p.category === activeCategory);
  }, [activeCategory, gameProducts]);

  return (
    <div className="min-h-screen bg-[#080808] text-white pb-20">
      {/* 1. HEADER */}
      <header className="px-8 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gray-500 font-black mb-2">
              <span>Lumina</span> <Zap size={10} className="text-[#FFD700]" /> <span className="text-[#FFD700]">Play</span>
            </div>
            <h1 className="text-4xl font-black uppercase italic tracking-tighter">
              Ultimate <span className="text-[#FFD700]">Gaming</span> 2026
            </h1>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar py-2">
            {categories.map(cat => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl border transition-all whitespace-nowrap ${
                  activeCategory === cat.name
                    ? 'bg-[#FFD700] border-[#FFD700] text-black font-bold'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/30'
                }`}
              >
                {cat.icon} <span className="text-xs uppercase font-black tracking-widest">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="px-8 mb-12">
        <div className="relative h-56 rounded-[2.5rem] overflow-hidden border border-[#FFD700]/20 bg-[#0a0a0a] flex items-center px-12">
           <div className="absolute inset-0 opacity-30">
             <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1600" className="w-full h-full object-cover" alt="Hero Bg" />
             <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
           </div>
           
           <div className="relative z-10">
             <div className="flex items-center gap-2 text-[#FFD700] text-[10px] font-black uppercase tracking-[0.4em] mb-3">
               <Trophy size={14} /> Level Up Your Reality
             </div>
             <h2 className="text-4xl font-black uppercase italic leading-none">
               Immersive <br/> <span className="text-[#FFD700]">World Building.</span>
             </h2>
             <p className="mt-4 text-xs text-gray-400 font-medium max-w-sm">
               From neural-linked VR to titanium-grade collectibles, discover the frontier of play.
             </p>
           </div>
        </div>
      </section>

      {/* 3. PRODUCT GRID */}
      <main className="px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10 }}
              className="bg-[#111] rounded-[2rem] border border-white/5 overflow-hidden group hover:border-[#FFD700]/30 transition-all shadow-2xl"
            >
              <div className="relative aspect-square overflow-hidden bg-black/40">
                <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" />
                <div className="absolute top-5 left-5 bg-black/60 backdrop-blur-md border border-[#FFD700]/30 px-3 py-1 rounded-full text-[9px] font-black text-[#FFD700] uppercase italic tracking-widest">
                  {p.tag}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                   <div className="flex items-center gap-1">
                      <Star size={12} className="text-[#FFD700] fill-[#FFD700]" />
                      <span className="text-[10px] font-mono text-gray-500 font-bold">{p.rating}</span>
                   </div>
                   <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest bg-white/5 px-2 py-0.5 rounded">Age {p.age}</span>
                </div>
                
                <h3 className="font-black text-lg text-white mb-1 uppercase italic tracking-tighter leading-tight group-hover:text-[#FFD700] transition-colors">{p.name}</h3>
                
                <div className="flex flex-wrap gap-1.5 mt-3 mb-6">
                  {p.specs.map(spec => (
                    <span key={spec} className="px-2 py-0.5 rounded-lg bg-white/5 text-[8px] font-bold text-gray-500 border border-white/5 uppercase">{spec}</span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex flex-col">
                    {p.oldPrice && <span className="text-[10px] text-gray-600 line-through font-mono">${p.oldPrice}</span>}
                    <span className="text-2xl font-black italic text-white tracking-tighter">${p.price}</span>
                  </div>
                  <button className="p-3.5 bg-white text-black rounded-xl hover:bg-[#FFD700] transition-all active:scale-90 shadow-lg">
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default LuminaGamesToysPage;