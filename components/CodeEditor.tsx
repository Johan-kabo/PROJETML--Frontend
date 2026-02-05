
import React from 'react';

interface CodeEditorProps {
  value: string;
  onChange: (val: string) => void;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ value, onChange }) => {
  return (
    <div className="flex flex-col h-full bg-[#1e1e1e] border border-border overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 bg-[#252526] border-b border-border">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/20"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/20"></div>
        </div>
        <span className="text-[10px] font-mono text-muted uppercase tracking-wider ml-4">ingestion.json</span>
      </div>
      <div className="flex flex-1 overflow-hidden relative">
        <div className="w-10 bg-[#1e1e1e] border-r border-border flex flex-col items-center pt-4 text-[11px] font-mono text-accent select-none">
          {Array.from({ length: 30 }, (_, i) => i + 1).map(num => (
            <div key={num} className="leading-5 h-5">{num}</div>
          ))}
        </div>
        <textarea
          spellCheck={false}
          className="flex-1 bg-transparent text-[#d4d4d4] p-4 font-mono text-xs focus:outline-none resize-none leading-5"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
};

export default CodeEditor;
