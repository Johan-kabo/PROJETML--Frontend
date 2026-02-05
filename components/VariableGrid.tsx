
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TransactionData } from '../types';
import { VAR_LIST } from '../constants';

interface VariableGridProps {
  data: TransactionData;
}

const VariableGrid: React.FC<VariableGridProps> = ({ data }) => {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-px bg-zinc-800/50 border border-zinc-800/50 rounded-sm overflow-hidden shadow-inner">
      {VAR_LIST.map((varName) => {
        const val = data[varName];
        const isSignificant = Math.abs(val || 0) > 1.8;
        
        return (
          <div 
            key={varName} 
            className="bg-[#0e0e10] p-2.5 flex flex-col gap-0.5 border-none hover:bg-zinc-900 transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-4 h-4 bg-zinc-800/20 rotate-45 translate-x-3 -translate-y-3 group-hover:bg-emerald/10 transition-colors"></div>
            <span className="text-[8px] font-bold text-zinc-600 group-hover:text-zinc-400 transition-colors tracking-tighter">
              {varName.toUpperCase()}
            </span>
            <div className="h-5 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={val}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`text-[11px] font-mono tabular-nums truncate w-full tracking-tight ${
                    isSignificant ? 'text-amber font-bold' : 'text-zinc-200'
                  }`}
                >
                  {val !== undefined ? val.toFixed(4) : "0.0000"}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default VariableGrid;
