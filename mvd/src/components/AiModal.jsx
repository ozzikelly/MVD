import React from 'react';
import { X, Sparkles, Send } from 'lucide-react';

const AiModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-[#0f0f0f] border border-white/10 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl">
        
        {/* Header with Gold Gradient */}
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-[#FFD700]/10 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-[#FFD700] to-[#FFAA00] rounded-lg shadow-[0_0_15px_rgba(255,215,0,0.2)]">
              <Sparkles className="text-black w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-white">Lumina AI Guide</h2>
              <p className="text-[10px] text-[#FFD700] uppercase tracking-widest font-black">Virtual Stylist</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Chat Interface */}
        <div className="h-80 p-6 overflow-y-auto text-sm text-gray-300 space-y-4 bg-[#0a0a0a]">
          <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none max-w-[85%] border border-white/5">
            Greetings! I am your Lumina AI. I can help you find the perfect outfit or explain our 2026 Summer Collection. What's on your mind?
          </div>
        </div>

        {/* Action Bar */}
        <div className="p-4 bg-[#0d0d0d] border-t border-white/5 flex gap-2">
          <input 
            type="text" 
            placeholder="Describe your style..." 
            className="flex-1 bg-black border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FFD700]/50 transition-all text-white placeholder:text-gray-600"
          />
          <button className="p-3 bg-gradient-to-r from-[#FFD700] to-[#FFAA00] text-black rounded-xl hover:opacity-90 transition-all active:scale-95 shadow-lg">
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AiModal;