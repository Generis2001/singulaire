import React from 'react';
import { MOCK_MODELS, CATEGORY_LABELS, type Model } from '@/lib/genlayer';
import { Search, ArrowRight, Cpu, LayoutDashboard, Terminal, Star, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: string, modelId?: string) => void;
}

interface CommandItem {
  id: string;
  label: string;
  sublabel?: string;
  icon: React.ReactNode;
  group: string;
  action: () => void;
}

export function CommandPalette({ isOpen, onClose, onNavigate }: CommandPaletteProps) {
  const [query, setQuery] = React.useState('');
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const navCommands: CommandItem[] = [
    { id: 'nav-browse', label: 'Browse Models', sublabel: 'Explore the marketplace', icon: <Search size={16} />, group: 'Navigation', action: () => onNavigate('browse') },
    { id: 'nav-overview', label: 'Console Overview', sublabel: 'View dashboard & stats', icon: <LayoutDashboard size={16} />, group: 'Navigation', action: () => onNavigate('overview') },
    { id: 'nav-developer', label: 'Developer Portal', sublabel: 'Deploy a new model', icon: <Terminal size={16} />, group: 'Navigation', action: () => onNavigate('developer') },
  ];

  const modelCommands: CommandItem[] = MOCK_MODELS.filter(m => m.is_active).map(m => ({
    id: `model-${m.id}`,
    label: m.name,
    sublabel: `${CATEGORY_LABELS[m.category]} · ${m.rating_avg.toFixed(1)} ★ · ${m.price_per_use > 0 ? m.price_per_use + ' GEN' : 'Free'}`,
    icon: <Cpu size={16} />,
    group: 'Models',
    action: () => onNavigate('interact', m.id),
  }));

  const allCommands = [...navCommands, ...modelCommands];

  const filtered = query.trim()
    ? allCommands.filter(c =>
        c.label.toLowerCase().includes(query.toLowerCase()) ||
        (c.sublabel && c.sublabel.toLowerCase().includes(query.toLowerCase()))
      )
    : allCommands;

  const groups = filtered.reduce((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {} as Record<string, CommandItem[]>);

  React.useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  React.useEffect(() => { setSelectedIndex(0); }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { onClose(); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelectedIndex(i => Math.min(i + 1, filtered.length - 1)); return; }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSelectedIndex(i => Math.max(i - 1, 0)); return; }
    if (e.key === 'Enter' && filtered[selectedIndex]) { filtered[selectedIndex].action(); onClose(); return; }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 command-palette-overlay flex items-start justify-center pt-[15vh]"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.15 }}
          className="w-full max-w-[560px] bg-[#121214] border border-[#27272a] rounded-xl shadow-2xl shadow-black/50 overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          {/* Search Input */}
          <div className="flex items-center gap-3 px-4 border-b border-[#27272a]">
            <Search size={16} className="text-[#52525b] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search models, navigate..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 h-12 bg-transparent text-sm text-[#f4f4f5] placeholder:text-[#52525b] focus:outline-none font-medium"
            />
            <kbd className="px-1.5 py-0.5 rounded bg-[#09090b] border border-[#27272a] text-[9px] font-mono text-[#52525b] font-bold">ESC</kbd>
          </div>

          {/* Results */}
          <div className="max-h-[360px] overflow-y-auto py-2">
            {filtered.length === 0 ? (
              <div className="px-4 py-8 text-center text-sm text-[#52525b]">No results found</div>
            ) : (
              Object.entries(groups).map(([group, items]) => (
                <div key={group}>
                  <div className="px-4 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.15em] text-[#3f3f46]">{group}</div>
                  {items.map(item => {
                    const globalIndex = filtered.indexOf(item);
                    return (
                      <button
                        key={item.id}
                        onClick={() => { item.action(); onClose(); }}
                        onMouseEnter={() => setSelectedIndex(globalIndex)}
                        className={cn(
                          "w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors",
                          globalIndex === selectedIndex ? "bg-[rgba(59,130,246,0.08)] text-[#3b82f6]" : "text-[#a1a1aa] hover:bg-[rgba(255,255,255,0.02)]"
                        )}
                      >
                        <div className={cn("shrink-0", globalIndex === selectedIndex ? "text-[#3b82f6]" : "text-[#52525b]")}>{item.icon}</div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">{item.label}</div>
                          {item.sublabel && <div className="text-[0.65rem] text-[#52525b] truncate">{item.sublabel}</div>}
                        </div>
                        {globalIndex === selectedIndex && <ArrowRight size={14} className="text-[#3b82f6] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-2 border-t border-[#27272a] flex items-center gap-4 text-[0.6rem] text-[#3f3f46]">
            <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 rounded bg-[#09090b] border border-[#27272a] text-[9px] font-mono">↑↓</kbd> navigate</span>
            <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 rounded bg-[#09090b] border border-[#27272a] text-[9px] font-mono">↵</kbd> select</span>
            <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 rounded bg-[#09090b] border border-[#27272a] text-[9px] font-mono">esc</kbd> close</span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
