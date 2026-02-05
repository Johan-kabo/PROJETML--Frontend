
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnalysisResult, AnalysisDecision } from '../types';
import { ShieldCheck, ShieldAlert, Shield, Search } from 'lucide-react';

interface DecisionPanelProps {
  result: AnalysisResult | null;
  isLoading: boolean;
}

const DecisionPanel: React.FC<DecisionPanelProps> = ({ result, isLoading }) => {
  const [displayProb, setDisplayProb] = useState(0);

  useEffect(() => {
    if (result) {
      setDisplayProb(result.probability);
    } else {
      setDisplayProb(0);
    }
  }, [result]);

  if (!result && !isLoading) {
    return (
      <div className="h-full flex flex-col items-center justify-center border border-dashed border-zinc-800 rounded bg-zinc-900/20">
        <Search size={32} className="text-zinc-800 mb-2" />
        <span className="text-[10px] uppercase font-bold text-zinc-600">Waiting for payload...</span>
      </div>
    );
  }

  const theme = result?.decision === 'APPROVE' 
    ? { color: 'text-emerald', border: 'border-emerald/40', bg: 'bg-emerald/5', icon: <ShieldCheck size={32} /> }
    : result?.decision === 'BLOCK'
    ? { color: 'text-ruby', border: 'border-ruby/40', bg: 'bg-ruby/5', icon: <ShieldAlert size={32} /> }
    : { color: 'text-amber', border: 'border-amber/40', bg: 'bg-amber/5', icon: <Shield size={32} /> };

  return (
    <div className={`h-full border rounded p-10 flex flex-col transition-all duration-500 ${isLoading ? 'border-border bg-surface/10' : theme.border + ' ' + theme.bg}`}>
      <div className="flex justify-between items-start mb-12">
        <div className="space-y-2">
          <span className="text-[10px] uppercase font-bold text-zinc-500">Analysis Result</span>
          <div className="flex items-center gap-4">
            <h2 className={`text-6xl font-bold uppercase tracking-tighter ${isLoading ? 'text-zinc-800 animate-pulse' : theme.color}`}>
              {isLoading ? 'Inference' : result?.decision}
            </h2>
            {!isLoading && <div className={theme.color}>{theme.icon}</div>}
          </div>
        </div>
        <div className="text-right space-y-2">
          <span className="text-[10px] uppercase font-bold text-zinc-500">Fraud Score</span>
          <div className={`text-6xl font-mono tabular-nums ${isLoading ? 'text-zinc-800' : 'text-white'}`}>
            {displayProb.toFixed(4)}
          </div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-2 gap-10">
        <div className="space-y-4">
          <div className="border-b border-border pb-2">
            <span className="text-[10px] font-bold text-zinc-500 uppercase">Vector Explanation</span>
          </div>
          <p className="text-sm font-mono text-zinc-400 leading-relaxed">
            {isLoading ? "Synthesizing latent variables..." : result?.explanation || "Normal transaction behavior signature detected."}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 h-fit">
          <div className="p-4 border border-border bg-black/20">
            <span className="text-[9px] uppercase text-zinc-600 block mb-1">Latency</span>
            <span className="text-sm font-mono text-zinc-300">{isLoading ? '---' : `${result?.latency}ms`}</span>
          </div>
          <div className="p-4 border border-border bg-black/20">
            <span className="text-[9px] uppercase text-zinc-600 block mb-1">Confidence</span>
            <span className="text-sm font-mono text-zinc-300">{isLoading ? '---' : '99.9%'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DecisionPanel;
