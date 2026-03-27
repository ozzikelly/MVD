import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Timer, Flame, ChevronRight, ShoppingCart, TrendingUp } from 'lucide-react';

const LuminaFlashDealsPage = () => {
  const [timeLeft, setTimeLeft] = useState({ hrs: 12, mins: 45, secs: 30 });

  // High-Performance Global Timer (Single Interval)
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hrs > 0) return { hrs: prev.hrs - 1, mins: 59, secs: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashDeals = [
    { id: 'f1', name: "Apex Neural Headphones", price: 199, oldPrice: 499, stock: 15, img: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=600" },
    { id: 'f2', name: "Lumina Smart Ring Gen-3", price: 89, oldPrice: 250, stock: 4, img: "https://images.unsplash.com/photo-1627137577824-347525287e07?q=80&w=600" },
    { id: 'f3', name: "Aura 4K Compact Drone", price: 540, oldPrice: 899, stock: 22, img: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?q=80&w=600" },
    { id: 'f4', name: "Void-Black Mech Keyboard", price: 120, oldPrice: 220, stock: 8, img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=600" },
  ];

  return (
    <div className="min-h-screen bg-[#080808] text-white pb-24">
      {/* 1. BREADCRUMBS & LIVE STATUS */}
      <div className="px-8 py-4 flex items-center justify-between border-b border-white/5 bg-black/40 backdrop-blur-md sticky top-0 z-40">
        <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-500 font-black">
          <span>Lumina</span> <ChevronRight size={10} /> <span className="text-[#FFD700]">Flash Deals</span>
        </nav>
        <div className="flex items-center gap-3 text-[#FFD700]">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
          <span className="text-[10px] font-black uppercase tracking-widest">Live: 1,240 Users Browsing</span>
        </div>
      </div>

      {/* 2. URGENCY HERO */}
      <section className="mt-8 px-8">
        <div className="relative h-64 rounded-[2rem] overflow-hidden border border-red-500/20 shadow-[0_0_50px_rgba(239,68,68,0.1)] bg-gradient-to-br from-[#1a0a0a] to-black flex items-center px-12">
          <div className="z-10 flex-1">
            <div className="flex items-center gap-2 text-red-500 font-black text-xs uppercase tracking-[0.3em] mb-4">
              <Flame size={16} /> Extreme Drops
            </div>
            <h1 className="text-5xl font-black italic uppercase tracking-tighter">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-[#FFD700]">Midnight</span> <br /> Flash Sale
            </h1>
          </div>

          {/* MASTER COUNTDOWN */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl flex gap-6 text-center">
            {[
              { label: 'Hrs', val: timeLeft.hrs },
              { label: 'Min', val: timeLeft.mins },
              { label: 'Sec', val: timeLeft.secs }
            ].map((unit, i) => (
              <div key={i}>
                <motion.p 
                  key={unit.val}
                  initial={{ y: 5, opacity: 0 }} 
                  animate={{ y: 0, opacity: 1 }}
                  className="text-4xl font-mono font-black text-[#FFD700]"
                >
                  {String(unit.val).padStart(2, '0')}
                </motion.p>
                <p className="text-[10px] uppercase text-gray-500 font-bold tracking-widest">{unit.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. THE DEAL GRID */}
      <div className="mt-12 px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {flashDeals.map((deal) => {
          const discount = Math.round(((deal.oldPrice - deal.price) / deal.oldPrice) * 100);
          const stockPercent = (deal.stock / 25) * 100;

          return (
            <motion.div 
              key={deal.id}
              whileHover={{ y: -10 }}
              className="bg-[#111111] rounded-[2rem] border border-white/5 overflow-hidden group hover:border-red-500/30 transition-all"
            >
              <div className="relative aspect-[4/5] bg-black">
                <img src={deal.img} alt={deal.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-80 group-hover:opacity-100" />
                <div className="absolute top-4 right-4 bg-red-600 text-white font-black italic text-[10px] px-3 py-1 rounded-full shadow-lg">
                  -{discount}% OFF
                </div>
                
                {/* Inventory Progress Bar */}
                <div className="absolute bottom-4 inset-x-4">
                  <div className="flex justify-between text-[8px] font-black uppercase text-white mb-1 drop-shadow-md">
                    <span>Hurry! {deal.stock} Left</span>
                    <span>{Math.round(stockPercent)}%</span>
                  </div>
                  <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${stockPercent}%` }}
                      className={`h-full ${deal.stock < 10 ? 'bg-red-500' : 'bg-[#FFD700]'}`}
                    />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-bold text-lg mb-2 truncate">{deal.name}</h3>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl font-black italic text-[#FFD700]">${deal.price}</span>
                  <span className="text-sm text-gray-600 line-through">${deal.oldPrice}</span>
                </div>
                <button className="w-full py-4 bg-white text-black font-black uppercase text-xs rounded-2xl hover:bg-red-500 hover:text-white transition-all flex items-center justify-center gap-2 active:scale-95">
                  <ShoppingCart size={16} /> Claim Deal
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default LuminaFlashDealsPage;