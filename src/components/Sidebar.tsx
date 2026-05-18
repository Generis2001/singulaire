import React from 'react';
import { 
  Search, 
  Settings, 
  Zap,
  Sparkles,
  Wallet,
  History,
  Terminal,
  ShieldCheck,
  Moon,
  Cpu,
  Flag,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { motion } from 'motion/react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const menuItems = [
    { id: 'marketplace', label: 'Explore Models', icon: Search, group: 'Marketplace', enabled: true },
    { id: 'trending', label: 'Trending Agents', icon: Zap, group: 'Marketplace', enabled: false },
    { id: 'new', label: 'New Listings', icon: Sparkles, group: 'Marketplace', enabled: false },
    
    { id: 'portfolio', label: 'My Portfolio', icon: Wallet, group: 'Personal', enabled: true },
    { id: 'history', label: 'Executions History', icon: History, group: 'Personal', enabled: false },
    { id: 'developer', label: 'Developer Portal', icon: Terminal, group: 'Personal', enabled: true },
    
    { id: 'validators', label: 'Validator Nodes', icon: Cpu, group: 'Network', enabled: false },
    { id: 'governance', label: 'Governance', icon: ShieldCheck, group: 'Network', enabled: false },
    { id: 'flagged', label: 'Flagged Models', icon: Flag, group: 'Network', enabled: false },
  ];

  const groupedItems = menuItems.reduce((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {} as Record<string, typeof menuItems>);

  const handleClick = (item: typeof menuItems[0]) => {
    if (!item.enabled) {
      toast.info(`${item.label} — Coming Soon`, {
        description: 'This feature is under development and will be available in a future release.',
      });
      return;
    }
    const tabMap: Record<string, string> = {
      'marketplace': 'browse',
      'portfolio': 'overview',
    };
    onTabChange(tabMap[item.id] || item.id);
  };

  const isActive = (itemId: string) => {
    if (activeTab === 'browse' && itemId === 'marketplace') return true;
    if (activeTab === 'overview' && itemId === 'portfolio') return true;
    return activeTab === itemId;
  };

  return (
    <aside className="w-[240px] bg-[#121214] border-r border-[#27272a] flex flex-col shrink-0 overflow-y-auto">
      <div className="p-6 flex flex-col gap-8">
        {Object.entries(groupedItems).map(([group, items]) => (
          <div key={group} className="flex flex-col gap-2">
            <span className="text-[0.7rem] font-bold text-[#52525b] uppercase tracking-[0.08em] px-3 mb-1">
              {group}
            </span>
            <div className="flex flex-col gap-0.5">
              {items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleClick(item)}
                  className={cn(
                    "relative flex items-center gap-3 px-3 py-2 rounded-lg text-[0.85rem] transition-all duration-200 text-left",
                    isActive(item.id)
                      ? "bg-[rgba(59,130,246,0.12)] text-[#3b82f6] font-semibold" 
                      : item.enabled
                        ? "text-[#a1a1aa] hover:bg-[rgba(255,255,255,0.03)] hover:text-[#f4f4f5]"
                        : "text-[#3f3f46] hover:bg-[rgba(255,255,255,0.02)] cursor-default"
                  )}
                >
                  {isActive(item.id) && (
                    <motion.div
                      layoutId="sidebar-active"
                      className="absolute left-0 top-1 bottom-1 w-[3px] rounded-full bg-[#3b82f6]"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <item.icon size={16} />
                  <span>{item.label}</span>
                  {!item.enabled && (
                    <span className="ml-auto text-[0.5rem] font-bold uppercase tracking-wider text-[#3f3f46] bg-[#18181b] px-1.5 py-0.5 rounded">
                      Soon
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto border-t border-[#27272a] p-4 flex items-center justify-between">
        <Button variant="ghost" size="sm" className="h-8 px-2 text-[#a1a1aa] hover:text-[#f4f4f5] gap-2">
          <Settings size={14} />
          <span className="text-xs font-bold uppercase tracking-tight">Settings</span>
        </Button>
        <div className="flex gap-1">
           <div className="p-1.5 rounded-md bg-[#09090b] border border-[#27272a] cursor-pointer hover:border-[#3b82f6]/30 transition-colors">
             <Moon size={12} className="text-[#3b82f6]" />
           </div>
        </div>
      </div>
    </aside>
  );
}
