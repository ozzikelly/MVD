import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Star } from 'lucide-react';

const ProductCard = ({ product, onAdd }) => {
  // Safety check to prevent "undefined" crashes
  if (!product) return null;

  const { name, price, img, tag } = product;

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="group bg-[#111] rounded-[2.5rem] border border-white/5 overflow-hidden transition-all hover:border-[#FFD700]/20"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-black">
        {tag && (
          <div className="absolute top-6 left-6 z-10 px-4 py-1.5 bg-[#FFD700] text-black text-[8px] font-black uppercase tracking-widest rounded-full shadow-xl">
            {tag}
          </div>
        )}
        
        <img 
          src={img || "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=400"} 
          alt={name} 
          className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent opacity-60" />
      </div>

      {/* Content Section */}
      <div className="p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-lg font-bold uppercase tracking-tighter text-white group-hover:text-[#FFD700] transition-colors">
              {name || "Lumina Unit"}
            </h3>
            <div className="flex gap-1 mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={8} className="fill-[#FFD700] text-[#FFD700]" />
              ))}
            </div>
          </div>
          <span className="text-xl font-black italic text-[#FFD700]">${price || "000"}</span>
        </div>

        <button 
          onClick={() => onAdd && onAdd(product)}
          className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-widest hover:bg-[#FFD700] hover:text-black hover:border-[#FFD700] transition-all group/btn"
        >
          <span>Add to Manifest</span>
          <Zap size={14} className="group-hover/btn:fill-black transition-colors" />
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;