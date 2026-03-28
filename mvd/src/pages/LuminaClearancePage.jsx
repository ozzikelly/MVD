import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, AlertTriangle, Percent } from 'lucide-react';

const LuminaClearancePage = () => {
  return (
    <div className="min-h-screen bg-[#080808] text-white p-10 flex flex-col items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-6"
      >
        <div className="flex justify-center text-red-600 mb-4">
          <Trash2 size={64} />
        </div>
        <h1 className="text-6xl font-black italic uppercase tracking-tighter">
          The <span className="text-red-600">Vault</span>
        </h1>
        <p className="text-gray-500 uppercase text-[10px] tracking-[0.5em] font-black">
          Final Inventory Liquidation
        </p>
        <div className="mt-10 p-8 border border-white/5 bg-[#111] rounded-[2rem]">
            <p className="text-sm text-gray-400">Inventory sync in progress... Check back for 2026 prototype deals.</p>
        </div>
      </motion.div>
    </div>
  );
};

export default LuminaClearancePage;