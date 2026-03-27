import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Cpu, Smartphone, Laptop, Watch, 
  Zap, ShieldCheck, creditCard, ChevronRight,
  ShoppingCart, Heart, Star
} from 'lucide-react';

const LuminaElectronicsPage = () => {
  const [hoveredId, setHoveredId] = useState(null);

  const techProducts = [
    { id: 't1', name: "Quantum X1 Smartphone", price: 1299, specs: "12GB RAM | 1TB", battery: "5500mAh", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=600" },
    { id: 't2', name: "Lumina Air M3 Pro", price: 2499, specs: "M3 Chip | 16-inch", battery: "22hrs Life", img: "https://images.unsplash.com/photo-1517336712461-701709b39e94?q=80&w=600" },
    { id: 't3', name: "Titan Neural Watch", price: 450, specs: "OLED | ECG Gen-4", battery: "7 Days", img: "https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?q=80&w=600" },
    { id: 't4', name: "Sonic Aura Gen-2", price: 350, specs: "Active ANC | Spatial", battery: "40hrs Life", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600" },
  ];

  return (
    <div className="min-h-screen bg-[#080808] text-white pb-20">
      {/* TECH BREADCRUMBS */}
      <nav className="px-8 py-4 flex items-center gap-2 text-[10px] uppercase tracking-tighter text-gray-600">
        <span className="hover:text-[#FFD700] cursor-pointer">Lumina</span>
        <ChevronRight size={10} />
        <span className="text-blue-400">Electronics & Systems</span>
      </nav>

      {/* 2. TECH HERO - Cinematic & Dark */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative h-[450px] mx-8 rounded-3xl overflow-hidden bg-black border border-blue-500/20 shadow-[0_0_50px_rgba(0,149,255,0.1)] mb-16"
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
        
        <div className="relative z-20 h-full flex items-center px-16">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex items-center gap-2 text-blue-400 font-mono text-xs mb-4"
            >
              <Zap size={14} /> SYSTEM STATUS: OPTIMIZED
            </motion.div>
            <h1 className="text-7xl font-black uppercase italic tracking-tighter leading-[0.9]">
              Future <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-[#FFD700]">Logic</span>
            </h1>
            <p className="mt-6 text-gray-400 text-sm max-w-md">
              The 2026 electronics collection features Neural-link ready peripherals and high-fidelity computing hardware.
            </p>
            <div className="mt-10 flex gap-4">
              <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-blue-600/20">
                Pre-Order Now
              </button>
              <button className="border border-white/10 hover:bg-white/5 text-white font-bold py-3 px-8 rounded-xl transition-all">
                View Specs
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 3. PRODUCT SPEC GRID */}
      <div className="px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {techProducts.map((p) => (
          <motion.div 
            key={p.id}
            onMouseEnter={() => setHoveredId(p.id)}
            onMouseLeave={() => setHoveredId(null)}
            whileHover={{ y: -5 }}
            className="group relative bg-[#111111] border border-white/5 rounded-2xl p-4 overflow-hidden"
          >
            {/* Background Glow */}
            <div className={`absolute inset-0 bg-blue-500/5 transition-opacity duration-500 ${hoveredId === p.id ? 'opacity-100' : 'opacity-0'}`} />
            
            <div className="relative aspect-square rounded-xl overflow-hidden mb-4 bg-black">
              <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <button className="absolute top-3 right-3 p-2 bg-black/50 backdrop-blur-md rounded-lg text-white/50 hover:text-[#FFD700] transition-colors">
                <Heart size={16} />
              </button>
            </div>

            <div className="relative space-y-3">
              <h3 className="font-bold text-white text-lg tracking-tight">{p.name}</h3>
              
              {/* Spec Sheet Style */}
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white/5 p-2 rounded-lg">
                  <p className="text-[8px] text-gray-500 uppercase font-black">Performance</p>
                  <p className="text-[10px] text-blue-400 truncate">{p.specs}</p>
                </div>
                <div className="bg-white/5 p-2 rounded-lg">
                  <p className="text-[8px] text-gray-500 uppercase font-black">Energy</p>
                  <p className="text-[10px] text-[#FFD700]">{p.battery}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-2xl font-black text-white italic">${p.price}</span>
                <button className="p-3 bg-white text-black rounded-xl hover:bg-[#FFD700] transition-colors active:scale-90">
                  <ShoppingCart size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default LuminaElectronicsPage;