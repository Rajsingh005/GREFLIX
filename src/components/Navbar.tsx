import React from 'react';
import { Film, Search } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
}) => {
  return (
    <nav className="sticky top-0 z-40 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-emerald-900/30 text-white text-xs">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        {/* Logo */}
        <div 
          onClick={() => { setActiveTab('home'); }}
          className="flex items-center gap-2.5 cursor-pointer group flex-shrink-0"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <Film className="w-5 h-5 text-black fill-black/20" />
          </div>
          <div>
            <span className="text-xl font-black tracking-wider bg-gradient-to-r from-emerald-400 via-emerald-300 to-white bg-clip-text text-transparent">
              GREFLIX
            </span>
            <span className="block text-[9px] text-emerald-400 font-semibold tracking-widest uppercase">
              Stream Ultra 4K
            </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex items-center flex-1 max-w-md relative mx-4">
          <Search className="w-3.5 h-3.5 text-emerald-400 absolute left-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (activeTab !== 'home') setActiveTab('home');
            }}
            placeholder="Search movies, genres, directors..."
            className="w-full bg-[#141414] border border-emerald-900/40 rounded-full pl-10 pr-4 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 transition-all shadow-inner"
          />
        </div>

        {/* Active Page Indicator */}
        <div className="flex items-center gap-2 bg-zinc-900 px-3.5 py-1.5 rounded-xl border border-emerald-900/40 text-emerald-400 font-bold uppercase tracking-wider text-[11px]">
          <span>{activeTab}</span>
        </div>
      </div>
    </nav>
  );
};
