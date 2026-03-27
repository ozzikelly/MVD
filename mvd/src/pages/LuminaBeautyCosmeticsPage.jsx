import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Flower, Droplets, Heart, ShoppingBag } from 'lucide-react';

const LuminaBeautyCosmeticsPage = () => {
  const beautyProducts = [
    { id: 'b1', name: "Lumina Silk Serum", price: 120, rating: 4.9, img: "https://images.unsplash.com/photo-1570172619380-2aa16185a0e2?q=80&w=600" },
    { id: 'b2', name: "Eternal Glow Palette", price: 85, rating: 5.0, img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600" },
    { id: 'b3', name: "Midnight Rose Mist", price: 45, rating: 4.7, img: "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?q=80&w=600" },
  ];

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      {/* ELEGANT HERO */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFD700]/10 to-transparent z-10" />
        <img src="https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?q=80&w=1600" className="absolute inset-0 w-full h-full object-cover opacity-40 blur-sm" />
        
        <div className="relative z-20 text-center px-6">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}>
            <Sparkles className="mx-auto text-[#FFD700] mb-4" size={32} />
            <h1 className="text-6xl font-light tracking-[0.2em] uppercase mb-4">Pure <span className="font-bold">Aura</span></h1>
            <p className="text-gray-400 italic font-serif text-lg">"Your skin, redefined by light."</p>
            <button className="mt-12 px-12 py-4 bg-white text-black font-black uppercase text-xs tracking-widest hover:bg-[#FFD700] transition-all rounded-full">
              Discover the Ritual
            </button>
          </motion.div>
        </div>
      </section>

      {/* PRODUCT GRID - Elegant Float Style */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 -translate-y-20 z-30 relative">
        {beautyProducts.map((p) => (
          <motion.div 
            key={p.id}
            whileHover={{ y: -15 }}
            className="bg-[#151515] rounded-3xl p-6 border border-white/5 shadow-2xl"
          >
            <div className="rounded-2xl overflow-hidden h-72 mb-6">
              <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold mb-2">{p.name}</h3>
              <p className="text-[#FFD700] font-black text-2xl mb-6">${p.price}</p>
              <button className="w-full py-4 border border-white/10 rounded-2xl hover:bg-white hover:text-black transition-all font-bold uppercase text-[10px] tracking-widest">
                Add to Vanity
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default LuminaBeautyCosmeticsPage;