import React from 'react';
import { Cpu, Search } from 'lucide-react';
import { ConnectWallet } from './ConnectWallet';

interface HeaderProps {
  onOpenCommandPalette: () => void;
}

export function Header({ onOpenCommandPalette }: HeaderProps) {
  return (
    <header className="h-16 bg-[#121214] border-b border-[#27272a] flex items-center justify-between px-6 shrink-0 z-20">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 font-extrabold text-lg tracking-tighter">
          <div className="w-7 h-7 bg-gradient-to-br from-[#3b82f6] to-[#6366f1] rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
            <Cpu size={14} />
          </div>
          <span className="uppercase italic">SINGULAIRE</span>
        </div>
      </div>

      <button 
        onClick={onOpenCommandPalette}
        className="bg-[#09090b] border border-[#27272a] px-4 py-1.5 rounded-lg w-full max-w-[400px] mx-8 hidden md:flex items-center justify-between hover:border-[#3b82f6]/40 transition-colors cursor-pointer group"
      >
        <div className="flex items-center gap-2">
          <Search size={14} className="text-[#52525b] group-hover:text-[#a1a1aa] transition-colors" />
          <span className="text-[#52525b] text-sm font-medium group-hover:text-[#a1a1aa] transition-colors">Search models, agents, commands...</span>
        </div>
        <div className="flex items-center gap-1">
          <kbd className="px-1.5 py-0.5 rounded bg-[#18181b] border border-[#27272a] text-[10px] font-mono text-[#52525b] font-bold">Ctrl</kbd>
          <kbd className="px-1.5 py-0.5 rounded bg-[#18181b] border border-[#27272a] text-[10px] font-mono text-[#52525b] font-bold">K</kbd>
        </div>
      </button>

      <div className="flex items-center gap-4">
        <ConnectWallet />
      </div>
    </header>
  );
}
