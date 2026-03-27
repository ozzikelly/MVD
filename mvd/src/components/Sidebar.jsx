import React from 'react';
import { 
  Home, Shirt, Zap, Star, Smartphone, 
  Heart, Gamepad2, Trash2 
} from "lucide-react";

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { icon: <Home size={20} />, label: 'Home' },
    { icon: <Shirt size={20} />, label: 'Fashion' },
    { icon: <Smartphone size={20} />, label: 'Electronics' },
    { icon: <Heart size={20} />, label: 'Beauty & Cosmetics' },
    { icon: <Star size={20} />, label: 'Trending' },
    { icon: <Zap size={20} />, label: 'Flash Deals' },
    { icon: <Gamepad2 size={20} />, label: 'Games & Toys' },
    { icon: <Trash2 size={20} />, label: 'Clearance' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#0d0d0d]/95 backdrop-blur-xl py-8">
      <div className="px-8 mb-10">
        <h3 className="text-[10px] uppercase tracking-[0.4em] text-[#FFD700] font-black opacity-50">
          Lumina Navigation
        </h3>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = activeTab === item.label;
          return (
            <button
              key={item.label}
              onClick={() => setActiveTab(item.label)}
              className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all duration-500 group relative overflow-hidden ${
                isActive 
                  ? 'text-[#FFD700] bg-white/5' 
                  : 'text-gray-500 hover:text-white hover:bg-white/5'
              }`}
            >
              {isActive && (
                <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-[#FFD700] rounded-r-full shadow-[4px_0_15px_rgba(255,215,0,0.5)]" />
              )}
              
              <span className={`${isActive ? 'scale-110' : 'group-hover:scale-110 group-hover:text-white'} transition-transform duration-500`}>
                {item.icon}
              </span>
              <span className="text-sm font-bold tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="px-6 mt-auto">
        <div className="p-5 rounded-3xl bg-gradient-to-br from-white/5 to-transparent border border-white/10">
          <p className="text-[10px] text-gray-500 font-medium mb-1 uppercase tracking-widest">Connected</p>
          <p className="text-xs text-gray-200 font-mono truncate">ozzikelly864@gmail.com</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;