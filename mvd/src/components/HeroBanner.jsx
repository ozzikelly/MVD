import React from 'react';
import { motion } from 'framer-motion';

const HeroBanner = ({ image }) => {
  return (
    <div className="relative h-[500px] w-full rounded-[2.5rem] overflow-hidden bg-[#111] border border-white/5">
      {/* Background Image with Overlay */}
      <img 
        src={image || "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600"} 
        className="absolute inset-0 w-full h-full object-cover opacity-50"
        alt="Hero"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />

      {/* Content Wrapper - Fixed the 'clumping' error */}
      <div className="relative h-full flex flex-col justify-center px-12 z-10 space-y-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-2"
        >
          <span className="text-[#FFD700] font-black uppercase tracking-[0.4em] text-[10px]">
            New Collection 2026
          </span>
          <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-[0.8] text-white">
            Elevate Your <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Aesthetic.</span>
          </h1>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 max-w-sm text-sm font-medium leading-relaxed"
        >
          Summer Sale is live. Experience premium craftsmanship with up to <span className="text-white font-bold">70% off.</span>
        </motion.p>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-fit px-10 py-4 bg-[#FFD700] text-black font-black uppercase text-[10px] tracking-widest rounded-full shadow-xl shadow-[#FFD700]/20"
        >
          SHOP NOW
        </motion.button>
      </div>
    </div>
  );
};

export default HeroBanner;