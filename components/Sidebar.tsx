
import React from 'react';
import { Shield, Activity, BarChart2, Settings, History, Lock } from 'lucide-react';

const SidebarItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean }> = ({ icon, label, active }) => (
  <div className={`flex items-center gap-3 px-3 py-2 cursor-pointer transition-colors ${active ? 'bg-accent text-white' : 'text-muted hover:text-white hover:bg-white/5'}`}>
    <div className="w-5 h-5 flex items-center justify-center">
      {icon}
    </div>
    <span className="text-xs font-medium tracking-tight">{label}</span>
  </div>
);

const Sidebar: React.FC = () => {
  return (
    <div className="w-64 border-r border-border h-screen flex flex-col bg-background">
      <div className="p-6 flex items-center gap-2 mb-4">
        <div className="bg-emerald w-6 h-6 rounded-sm flex items-center justify-center">
          <Shield className="w-4 h-4 text-background" fill="currentColor" />
        </div>
        <span className="font-bold tracking-tighter text-sm">SENTINEL_PRO</span>
      </div>
      
      <div className="flex-1 space-y-1">
        <div className="px-6 mb-2 text-[10px] font-bold text-muted/50 uppercase tracking-widest">Monitoring</div>
        <SidebarItem icon={<Activity size={18} />} label="Live Ingestion" active />
        <SidebarItem icon={<BarChart2 size={18} />} label="Forensics" />
        <SidebarItem icon={<History size={18} />} label="Logs & Audit" />
        
        <div className="px-6 mt-8 mb-2 text-[10px] font-bold text-muted/50 uppercase tracking-widest">Security</div>
        <SidebarItem icon={<Lock size={18} />} label="Access Control" />
        <SidebarItem icon={<Settings size={18} />} label="Model Config" />
      </div>

      <div className="p-4 border-t border-border">
        <div className="bg-surface border border-border p-3 rounded-sm">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-muted">API_STATUS</span>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald animate-pulse"></div>
          </div>
          <div className="text-[10px] font-mono text-emerald/80 truncate">cluster-v3.fraude.internal</div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
