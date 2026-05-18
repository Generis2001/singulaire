import React from 'react';
import { Sidebar } from './components/Sidebar';
import { Overview } from './components/Overview';
import { Browse } from './components/Browse';
import { Interact } from './components/Interact';
import { Header } from './components/Header';
import { RightPanel } from './components/RightPanel';
import { DeveloperPortal } from './components/DeveloperPortal';
import { CommandPalette } from './components/CommandPalette';
import { Toaster } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = React.useState('browse');
  const [selectedModelId, setSelectedModelId] = React.useState<string | null>(null);
  const [commandPaletteOpen, setCommandPaletteOpen] = React.useState(false);

  // Global Ctrl+K / Cmd+K listener
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (tab: string, modelId?: string) => {
    if (tab === 'interact' && modelId) {
      setSelectedModelId(modelId);
      setActiveTab('interact');
    } else {
      setActiveTab(tab);
      if (tab !== 'interact') setSelectedModelId(null);
    }
  };

  const renderContent = () => {
    if (activeTab === 'interact') {
      return <Interact modelId={selectedModelId} onBack={() => setActiveTab('browse')} />;
    }
    switch (activeTab) {
      case 'overview':
        return <Overview />;
      case 'developer':
        return <DeveloperPortal />;
      case 'browse':
      default:
        return <Browse onSelectModel={(id) => { setSelectedModelId(id); setActiveTab('interact'); }} />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#09090b] text-[#f4f4f5] font-sans selection:bg-[#3b82f6] selection:text-white">
      <Header onOpenCommandPalette={() => setCommandPaletteOpen(true)} />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeTab={activeTab} onTabChange={(tab) => {
          setActiveTab(tab);
          if (tab !== 'interact') setSelectedModelId(null);
        }} />
        
        <main className="flex-1 overflow-auto bg-[#09090b]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab + (selectedModelId || '')}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        <RightPanel />
      </div>
      
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigate={handleNavigate}
      />
      
      <Toaster position="bottom-right" theme="dark" richColors />
    </div>
  );
}
