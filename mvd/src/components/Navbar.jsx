import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ShoppingBag, Sparkles, Download, Bell } from 'lucide-react';
import LuminaHamburgerMenu from './LuminaHamburgerMenu';

const Navbar = ({ onAiClick, cartCount = 0, onSearch }) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <nav className="fixed top-0 w-full h-16 bg-[#0d0d0d]/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-4 md:px-8 z-[150]">
      
      {/* LEFT SECTION */}
      <div className="flex items-center gap-2 md:gap-6">
        <LuminaHamburgerMenu />
        <div className="flex items-center gap-2 group cursor-pointer">
          <motion.div 
            whileHover={{ rotate: -10, scale: 1.1 }}
            className="p-1.5 rounded-lg bg-gradient-to-br from-[#FFD700] to-[#FFAA00] shadow-[0_0_15px_rgba(255,215,0,0.3)]"
          >
            <ShoppingBag className="w-5 h-5 text-black" />
          </motion.div>
          <span className="text-xl font-black tracking-tighter uppercase italic text-white hidden sm:block">
            Lumina
          </span>
        </div>
      </div>

      {/* CENTER SECTION: Smart Search */}
      <div className="flex-1 max-w-xl mx-4 md:mx-12 relative group">
        <motion.div 
          animate={{ 
            scale: isSearchFocused ? 1.02 : 1,
            borderColor: isSearchFocused ? "rgba(255,215,0,0.5)" : "rgba(255,255,255,0.1)"
          }}
          className="relative flex items-center bg-white/5 border rounded-full px-4 py-2 transition-all"
        >
          <Search className={`w-4 h-4 transition-colors ${isSearchFocused ? 'text-[#FFD700]' : 'text-gray-500'}`} />
          <input 
            type="text" 
            placeholder="Search the 2026 Collection..." 
            onChange={onSearch}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            className="w-full bg-transparent border-none pl-3 text-sm focus:outline-none text-gray-200 placeholder:text-gray-600"
          />
          <kbd className="hidden lg:block px-2 py-0.5 rounded border border-white/10 text-[10px] text-gray-500 font-mono">
            CTRL + K
          </kbd>
        </motion.div>
      </div>

      {/* RIGHT SECTION: Actions */}
      <div className="flex items-center gap-2 md:gap-4">
        <motion.button 
          onClick={onAiClick}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#FFD700] to-[#FFAA00] text-black font-black text-[10px] md:text-xs uppercase tracking-wider overflow-hidden group"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden xs:block">AI Assistant</span>
        </motion.button>

        <div className="flex items-center gap-1 md:gap-2">
          <button className="p-2 text-gray-400 hover:text-[#FFD700] hover:bg-white/5 rounded-full transition-all relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0d0d0d]"></span>
          </button>
          
          <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-all relative">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-[#FFD700] text-black text-[10px] font-black rounded-full flex items-center justify-center border-2 border-[#0d0d0d]"
              >
                {cartCount}
              </motion.span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;