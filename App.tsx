
import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './components/Sidebar';
import CodeEditor from './components/CodeEditor';
import VariableGrid from './components/VariableGrid';
import DecisionPanel from './components/DecisionPanel';
import { runFraudAnalysis } from './services/analysisService';
import { TransactionData, AnalysisResult } from './types';
import { DEFAULT_TRANSACTION } from './constants';
import { Play, RotateCcw, Terminal, ShieldCheck, Activity, Cpu } from 'lucide-react';

const App: React.FC = () => {
  const [jsonInput, setJsonInput] = useState(JSON.stringify(DEFAULT_TRANSACTION, null, 2));
  const [parsedData, setParsedData] = useState<TransactionData>(DEFAULT_TRANSACTION);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [logs, setLogs] = useState<{msg: string, type: string}[]>([
    { msg: "SENTINEL CORE v1.0.4-STABLE", type: 'info' },
    { msg: "X-Link established with node cluster.", type: 'success' }
  ]);
  
  const logContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const parsed = JSON.parse(jsonInput);
      setParsedData(parsed);
      setError(null);
    } catch (e) {
      setError("MALFORMED_DATA_PACKET");
    }
  }, [jsonInput]);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  const addLog = (msg: string, type: string = 'info') => {
    setLogs(prev => [...prev, { msg: `[${new Date().toLocaleTimeString()}] ${msg}`, type }]);
  };

  const handleRunAnalysis = async () => {
    if (isAnalyzing || error) return;
    setIsAnalyzing(true);
    setAnalysisResult(null);
    addLog("Initiating forensic analysis...", 'info');
    
    try {
      const result = await runFraudAnalysis(parsedData);
      setAnalysisResult(result);
      addLog(`Decision: ${result.decision}`, result.decision === 'BLOCK' ? 'error' : 'success');
    } catch (err) {
      addLog("Node error: Engine timeout.", 'error');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex h-screen w-full bg-background text-zinc-400 font-sans overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0 border-l border-border">
        {/* Header - Industrial Look */}
        <header className="h-12 border-b border-border flex items-center justify-between px-4 bg-surface">
          <div className="flex items-center gap-3">
            <Activity size={14} className="text-emerald" />
            <h1 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">Live Monitoring Unit</h1>
            <div className="h-3 w-px bg-zinc-800"></div>
            <span className="text-[9px] font-mono text-zinc-600">SID: 882-901-QX</span>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setJsonInput(JSON.stringify(DEFAULT_TRANSACTION, null, 2))}
              className="p-1.5 text-zinc-500 hover:text-white transition-colors border border-transparent hover:border-zinc-800 rounded-sm"
              title="Reset Packet"
            >
              <RotateCcw size={14} />
            </button>
            <button 
              disabled={isAnalyzing || !!error}
              onClick={handleRunAnalysis}
              className={`flex items-center gap-2 px-4 h-7 text-[9px] font-bold rounded-sm uppercase tracking-widest transition-all
                ${isAnalyzing || !!error 
                  ? 'bg-zinc-900 border border-zinc-800 text-zinc-700 cursor-not-allowed' 
                  : 'bg-white text-black hover:bg-emerald hover:text-white'
                }`}
            >
              {isAnalyzing ? 'RUNNING...' : 'Execute Analysis'}
            </button>
          </div>
        </header>

        <div className="flex-1 grid grid-cols-12 overflow-hidden">
          <div className="col-span-9 flex flex-col border-r border-border">
             
             {/* Data Viewport */}
             <div className="h-1/2 flex border-b border-border overflow-hidden">
                <div className="w-1/2 flex flex-col border-r border-border bg-[#0c0c0e]">
                  <div className="px-3 py-1.5 border-b border-border bg-surface/50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Terminal size={10} className="text-zinc-500" />
                      <span className="text-[9px] font-bold uppercase text-zinc-500 tracking-wider">Raw Input Buffer</span>
                    </div>
                    {error && <span className="text-[9px] text-ruby font-mono animate-pulse">{error}</span>}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <CodeEditor value={jsonInput} onChange={setJsonInput} />
                  </div>
                </div>
                <div className="w-1/2 flex flex-col bg-background">
                  <div className="px-3 py-1.5 border-b border-border bg-surface/50 flex items-center gap-2">
                    <ShieldCheck size={10} className="text-zinc-500" />
                    <span className="text-[9px] font-bold uppercase text-zinc-500 tracking-wider">Variable Decomposition</span>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                    <VariableGrid data={parsedData} />
                  </div>
                </div>
             </div>

             {/* Logic Viewport */}
             <div className="flex-1 p-6 bg-background relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
                <DecisionPanel result={analysisResult} isLoading={isAnalyzing} />
             </div>
          </div>

          {/* Feed Sidebar */}
          <div className="col-span-3 flex flex-col bg-surface/20">
            <div className="p-3 border-b border-border bg-surface flex justify-between items-center">
              <span className="text-[9px] font-bold uppercase text-zinc-500 tracking-widest">Diagnostic Feed</span>
              <Cpu size={12} className="text-zinc-700" />
            </div>
            <div ref={logContainerRef} className="flex-1 p-4 font-mono text-[10px] overflow-y-auto space-y-2 leading-tight">
              {logs.map((log, i) => (
                <div key={i} className={`flex gap-2 ${
                  log.type === 'error' ? 'text-ruby' : 
                  log.type === 'success' ? 'text-emerald' : 'text-zinc-600'
                }`}>
                  <span className="opacity-20 shrink-0 select-none">#</span>
                  <span className="break-all">{log.msg}</span>
                </div>
              ))}
              {isAnalyzing && (
                <div className="text-emerald animate-pulse flex gap-2">
                  <span className="opacity-20 shrink-0">#</span>
                  <span>Syncing latent vectors...</span>
                </div>
              )}
            </div>
            
            <div className="p-4 border-t border-border bg-surface/40">
               <div className="space-y-3">
                 <div>
                   <div className="flex justify-between text-[8px] font-bold text-zinc-600 uppercase mb-1">
                     <span>Node Capacity</span>
                     <span className="text-zinc-400">12.4%</span>
                   </div>
                   <div className="h-0.5 bg-zinc-800 w-full">
                     <div className="h-full bg-emerald w-[12%]"></div>
                   </div>
                 </div>
                 <div className="p-2 border border-border bg-background/50 rounded-sm">
                   <span className="text-[8px] font-bold text-zinc-700 block mb-0.5 uppercase tracking-tighter">Cipher Link</span>
                   <div className="text-[10px] font-mono text-zinc-500 truncate">TLS_1.3_X25519_AES_256</div>
                 </div>
               </div>
            </div>
          </div>
        </div>

        <footer className="h-6 border-t border-border bg-surface flex items-center justify-between px-4 text-[9px] font-mono text-zinc-600">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-emerald"></span>
              SECURE_SYNC: ACTIVE
            </span>
            <span className="text-zinc-800">|</span>
            <span>256-BIT_ENCRYPTION</span>
          </div>
          <div className="flex items-center gap-4">
            <span>UPTIME: 99.99%</span>
            <span className="text-zinc-400">V.1.0.4-LTS</span>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
