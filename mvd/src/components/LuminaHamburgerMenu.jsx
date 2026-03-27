import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, ShoppingBag, Layers, Tag, Sparkles, 
  User, Package, Heart, ShoppingCart, ChevronRight, X 
} from 'lucide-react';

const LuminaHamburgerMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Keyboard Support: Close on Escape [cite: 7]
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') setIsOpen(false); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  // Menu variants for premium easing
  const sidebarVariants = {
    closed: { x: '-100%', transition: { duration: 0.4, ease: [0.32, 0, 0.67, 0] } },
    open: { x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }
  };

  const navItems = [
    { name: 'Home', icon: <Home size={18} /> },
    { name: 'Shop', icon: <ShoppingBag size={18} /> },
    { name: 'Categories', icon: <Layers size={18} />, expandable: true },
    { name: 'Deals', icon: <Tag size={18} /> },
    { name: 'New Arrivals', icon: <Sparkles size={18} /> }
  ];

  return (
    <>
      {/* 1. MORPHING TRIGGER ICON */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-[151] p-2 focus:outline-none"
        aria-label="Toggle Menu"
      >
        <div className="flex flex-col gap-1.5 w-6 items-end">
          <motion.span 
            animate={isOpen ? { rotate: 45, y: 8, width: "100%" } : { rotate: 0, y: 0, width: "100%" }}
            className="h-0.5 bg-[#FFD700] rounded-full block"
          />
          <motion.span 
            animate={isOpen ? { opacity: 0, x: -20 } : { opacity: 1, x: 0, width: "75%" }}
            className="h-0.5 bg-[#FFD700] rounded-full block"
          />
          <motion.span 
            animate={isOpen ? { rotate: -45, y: -8, width: "100%" } : { rotate: 0, y: 0, width: "50%" }}
            className="h-0.5 bg-[#FFD700] rounded-full block"
          />
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* 2. PREMIUM BACKDROP OVERLAY */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[149]"
            />

            {/* 3. THE SLIDING SIDEBAR */}
            <motion.aside
              variants={sidebarVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-0 left-0 h-full w-full max-w-[320px] bg-[#0d0d0d] border-r border-white/5 z-[150] shadow-2xl flex flex-col"
            >
              {/* Header with Logo */}
              <div className="p-6 border-b border-white/5 flex items-center justify-between bg-gradient-to-r from-[#FFD700]/5 to-transparent">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-gradient-to-br from-[#FFD700] to-[#FFAA00]">
                    <ShoppingBag size={18} className="text-black" />
                  </div>
                  <span className="text-xl font-bold tracking-tighter uppercase italic text-white">Lumina</span>
                </div>
              </div>

              {/* Navigation Links [cite: 1, 2, 3] */}
              <nav className="flex-1 overflow-y-auto py-6 px-4 no-scrollbar">
                <div className="space-y-1">
                  {navItems.map((item, idx) => (
                    <motion.button
                      key={idx}
                      whileTap={{ scale: 0.98 }}
                      className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-gray-400 hover:text-[#FFD700] hover:bg-white/5 transition-colors group"
                    >
                      <div className="flex items-center gap-4">
                        <span className="group-hover:scale-110 transition-transform">{item.icon}</span>
                        <span className="font-bold text-sm tracking-tight">{item.name}</span>
                      </div>
                      {item.expandable && <ChevronRight size={14} className="opacity-40" />}
                    </motion.button>
                  ))}
                </div>

                {/* User Section */}
                <div className="mt-8 pt-6 border-t border-white/5 space-y-1">
                  <h4 className="px-4 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-4">Account</h4>
                  {[
                    { name: 'My Account', icon: <User size={18} /> },
                    { name: 'Orders', icon: <Package size={18} /> },
                    { name: 'Wishlist', icon: <Heart size={18} /> },
                    { name: 'Cart', icon: <ShoppingCart size={18} /> }
                  ].map((item, idx) => (
                    <button key={idx} className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all text-sm font-medium">
                      {item.icon} {item.name}
                    </button>
                  ))}
                </div>
              </nav>

              {/* Footer Connect [cite: 8] */}
              <div className="p-6 bg-[#0a0a0a] border-t border-white/5">
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Signed in as</p>
                <p className="text-xs text-gray-200 font-mono truncate">ozzikelly864@gmail.com</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default LuminaHamburgerMenu;