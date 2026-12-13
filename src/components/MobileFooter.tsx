import React from 'react';
import { Film, History, ListVideo, Download, User, ShieldCheck } from 'lucide-react';

interface MobileFooterProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const MobileFooter: React.FC<MobileFooterProps> = ({
  activeTab,
  setActiveTab,
}) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Film },
    { id: 'history', label: 'History', icon: History },
    { id: 'playlist', label: 'Playlist', icon: ListVideo },
    { id: 'downloads', label: 'Downloads', icon: Download },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'admin', label: 'Admin Panel', icon: ShieldCheck },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-lg border-t border-emerald-900/40 px-4 py-2 flex items-center justify-around shadow-2xl text-xs">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all ${
              isActive ? 'text-emerald-400 font-bold scale-105' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-zinc-400'}`} />
            <span className="text-[9px] tracking-tight">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};
