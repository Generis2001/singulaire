import React from 'react';
import { ModelCard } from './ModelCard';
import { MOCK_MODELS, VALID_CATEGORIES, CATEGORY_LABELS } from '@/lib/genlayer';
import { cn } from '@/lib/utils';
import { 
  Search, 
  Sparkles, 
  PackageOpen,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';

interface BrowseProps {
  onSelectModel: (id: string) => void;
}

export function Browse({ onSelectModel }: BrowseProps) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [activeCategory, setActiveCategory] = React.useState('all');

  // Use PRD taxonomy for categories, filtered to those that have models
  const usedCategories = Array.from(new Set(MOCK_MODELS.map(m => m.category)));
  const categories = ['all', ...usedCategories];

  const filteredModels = MOCK_MODELS.filter(model => {
    const matchesSearch = 
      model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      model.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      model.tags?.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = activeCategory === 'all' || model.category === activeCategory;
    return matchesSearch && matchesCategory && model.is_active;
  });

  return (
    <div className="p-10 space-y-8 max-w-6xl">
      <div className="space-y-5">
        <div>
          <h1 className="text-[1.75rem] font-bold tracking-tight">Discover Decentralized AI</h1>
          <p className="text-[#a1a1aa] text-sm mt-1">Browse consensus-verified AI agents deployed on GenLayer.</p>
        </div>

        {/* Search Input */}
        <div className="relative max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#52525b]" />
          <input
            type="text"
            placeholder="Search by name, description, or tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-4 rounded-lg bg-[#121214] border border-[#27272a] text-sm text-[#f4f4f5] placeholder:text-[#52525b] focus:outline-none focus:border-[#3b82f6]/50 focus:ring-1 focus:ring-[#3b82f6]/20 transition-all font-medium"
          />
        </div>
        
        {/* Category Chips */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <div 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "category-chip",
                activeCategory === cat && "active"
              )}
            >
              {cat === 'all' ? 'All' : (CATEGORY_LABELS[cat as keyof typeof CATEGORY_LABELS] || cat)}
            </div>
          ))}
        </div>

        {/* Result count */}
        <div className="text-[0.7rem] text-[#52525b] font-medium uppercase tracking-wider">
          {filteredModels.length} model{filteredModels.length !== 1 ? 's' : ''} found
        </div>
      </div>

      {/* Model Grid */}
      {filteredModels.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredModels.map((model, i) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <ModelCard model={model} onSelect={onSelectModel} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <PackageOpen size={48} className="text-[#27272a]" />
          <div>
            <p className="text-[#a1a1aa] font-semibold">No models found</p>
            <p className="text-[#52525b] text-sm mt-1">Try adjusting your search or category filter.</p>
          </div>
          <Button 
            variant="outline" 
            onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
            className="text-xs border-[#27272a] text-[#a1a1aa] hover:bg-[#18181b]"
          >
            Clear Filters
          </Button>
        </div>
      )}

      {/* CTA Banner */}
      <div className="pt-8">
        <div className="bg-gradient-to-br from-[#121214] to-[#18181b] rounded-2xl p-10 border border-[#27272a] relative overflow-hidden group hover:border-[#3b82f6]/30 transition-colors duration-500">
          <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-110 transition-transform duration-700">
            <Sparkles size={200} />
          </div>
          <div className="relative z-10 space-y-4 max-w-2xl">
            <h2 className="text-[1.5rem] font-bold tracking-tight">Deploy your own <span className="bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] bg-clip-text text-transparent italic">Brain</span></h2>
            <p className="text-[#a1a1aa] text-md font-medium leading-relaxed">
              Are you a developer? Deploy your AI models as trustless agents on Singulaire and earn GEN rewards for every interaction through the GenVM network.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <Button size="lg" className="rounded-lg px-6 h-10 font-bold bg-gradient-to-r from-[#3b82f6] to-[#6366f1] hover:from-[#2563eb] hover:to-[#4f46e5] text-white shadow-lg shadow-blue-500/20">Become a Creator</Button>
              <Button size="lg" variant="outline" className="rounded-lg px-6 h-10 font-bold border-[#27272a] bg-transparent text-[#a1a1aa] hover:bg-[#18181b]">Documentation</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
