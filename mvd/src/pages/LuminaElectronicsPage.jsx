import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, 
  Smartphone, 
  Laptop, 
  Headphones, 
  Watch, 
  Gamepad2, 
  Filter, 
  ChevronDown, 
  Star, 
  ShoppingCart, 
  Heart,
  Zap,
  ShieldCheck
} from 'lucide-react';

const LuminaElectronicsPage = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('Featured');
  const [selectedBrand, setSelectedBrand] = useState('All');

  // --- Sample 2026 Tech Data ---
  const products = useMemo(() => [
    {
      id: 201,
      name: "Quantum X1 Fold",
      price: 1899,
      oldPrice: 2100,
      rating: 4.9,
      tag: "Neural Ready",
      specs: ["12GB RAM", "1TB SSD", "5500mAh"],
      category: "Smartphones",
      brand: "Lumina",
      img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800"
    },
    {
      id: 202,
      name: "Lumina Air M3 Pro",
      price: 2499,
      rating: 5.0,
      tag: "Best Seller",
      specs: ["32GB RAM", "Neural Engine", "24h Battery"],
      category: "Laptops",
      brand: "Apple",
      img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800"
    },
    {
      id: 203,
      name: "Titan Neural Watch",
      price: 599,
      rating: 4.8,
      tag: "New",
      specs: ["Holographic UI", "Bio-Sensor", "5ATM"],
      category: "Wearables",
      brand: "Lumina",
      img: "https://images.unsplash.com/photo-1544117518-2b461f58a85d?q=80&w=800"
    },
    {
      id: 204,
      name: "Sonic Aura H1",
      price: 349,
      oldPrice: 450,
      rating: 4.7,
      tag: "Sale",
      specs: ["Spatial Audio", "90dB ANC", "Lossless"],
      category: "Audio",
      brand: "Sony",
      img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800"
    },
    {
      id: 205,
      name: "Nebula 4K VR Gen 2",
      price: 899,
      rating: 4.9,
      tag: "Limited",
      specs: ["144Hz", "Eye Tracking", "Wireless"],
      category: "Gaming",
      brand: "Meta",
      img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800"
    }
  ], []);

  const techCategories = [
    { name: 'All', icon: <Cpu size={18} /> },
    { name: 'Smartphones', icon: <Smartphone size={18} /> },
    { name: 'Laptops', icon: <Laptop size={18} /> },
    { name: 'Wearables', icon: <Watch size={18} /> },
    { name: 'Audio', icon: <Headphones size={18} /> },
    { name: 'Gaming', icon: <Gamepad2 size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-[#080808] text-gray-100 pb-20">
      {/* 1. HEADER & DYNAMIC CATEGORIES */}
      <div className="px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gray-500 font-black mb-2">
            <span>Lumina</span> <Zap size={10} className="text-[#FFD700]" /> <span className="text-[#FFD700]">Electronics</span>
          </div>
          <h1 className="text-4xl font-black uppercase italic tracking-tighter">
            Future <span className="text-[#FFD700]">Tech</span> 2026
          </h1>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar py-2">
          {techCategories.map(cat => (
            <button
              key={cat.name}
              onClick={() => setSelectedBrand(cat.name)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all whitespace-nowrap ${
                selectedBrand === cat.name
                  ? 'bg-[#FFD700] border-[#FFD700] text-black font-bold'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/30'
              }`}
            >
              {cat.icon} <span className="text-xs uppercase font-black tracking-widest">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. MINI TECH HERO */}
      <section className="px-8 mb-12">
        <div className="relative h-48 rounded-[2rem] overflow-hidden border border-[#FFD700]/20 bg-gradient-to-r from-[#1a1a1a] to-black flex items-center px-10">
          <div className="z-10">
            <div className="flex items-center gap-2 text-[#FFD700] text-[10px] font-black uppercase tracking-[0.4em] mb-2">
              <Zap size={14} /> Powering the Next Gen
            </div>
            <h2 className="text-3xl font-black uppercase italic">Neural Processing <br/> <span className="text-[#FFD700]">Now Standard.</span></h2>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-[#FFD700]/10 to-transparent pointer-events-none" />
        </div>
      </section>

      <div className="px-8 grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* 3. SIDEBAR FILTERS */}
        <aside className="hidden lg:block space-y-10">
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#FFD700] mb-6">Device Filter</h3>
            <div className="space-y-4">
              {['Premium Grade', 'Neural Ready', 'Refurbished', 'Early Access'].map(item => (
                <label key={item} className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-5 h-5 border border-white/10 rounded-lg bg-white/5 group-hover:border-[#FFD700] transition-colors flex items-center justify-center text-[#FFD700]">
                    <div className="w-2 h-2 rounded-sm bg-current scale-0 group-hover:scale-100 transition-transform" />
                  </div>
                  <span className="text-xs font-bold text-gray-400 group-hover:text-white transition-colors">{item}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-gradient-to-br from-[#FFD700]/10 to-transparent border border-[#FFD700]/20">
            <ShieldCheck className="text-[#FFD700] mb-3" size={24} />
            <h4 className="text-sm font-bold text-white mb-1 uppercase tracking-tight">Lumina Protect+</h4>
            <p className="text-[10px] text-gray-400 leading-relaxed font-medium">Extend your warranty to 3 years on all neural-ready devices.</p>
          </div>
        </aside>

        {/* 4. MAIN PRODUCT GRID */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {products.map((p) => (
              <motion.div
                key={p.id}
                whileHover={{ y: -8 }}
                className="bg-[#111] rounded-[2.5rem] border border-white/5 overflow-hidden group hover:border-[#FFD700]/30 transition-all hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              >
                <div className="relative aspect-square overflow-hidden bg-black/40">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" />
                  <div className="absolute top-6 left-6 bg-black/60 backdrop-blur-md border border-[#FFD700]/30 px-3 py-1 rounded-full text-[10px] font-black text-[#FFD700] uppercase italic tracking-widest">
                    {p.tag}
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex items-center gap-1 mb-3">
                    <Star size={12} className="text-[#FFD700] fill-[#FFD700]" />
                    <span className="text-[10px] font-mono text-gray-500 font-bold">{p.rating}</span>
                  </div>
                  <h3 className="font-black text-xl text-white mb-1 uppercase italic tracking-tighter leading-tight">{p.name}</h3>
                  <p className="text-[10px] text-[#FFD700] mb-5 font-black uppercase tracking-[0.2em]">{p.brand} • {p.category}</p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {p.specs.map(spec => (
                      <span key={spec} className="px-2.5 py-1 rounded-lg bg-white/5 text-[9px] font-bold text-gray-400 border border-white/5 uppercase">{spec}</span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black italic text-white tracking-tighter">${p.price}</span>
                    <button className="p-4 bg-white text-black rounded-2xl hover:bg-[#FFD700] transition-all active:scale-90 shadow-lg group-hover:shadow-[#FFD700]/10">
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LuminaElectronicsPage;