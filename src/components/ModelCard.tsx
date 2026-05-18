import React from 'react';
import { MOCK_MODELS, CATEGORY_LABELS, type Model } from '@/lib/genlayer';
import { cn } from '@/lib/utils';
import { 
  Star, 
  Zap,
  TrendingUp,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';

interface ModelCardProps {
  model: Model;
  onSelect: (id: string) => void;
}

export const ModelCard: React.FC<ModelCardProps> = ({ model, onSelect }) => {
  const categoryLabel = CATEGORY_LABELS[model.category] || model.category;

  return (
    <motion.div 
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="bg-[#121214] border border-[#27272a] rounded-[12px] p-5 relative transition-all duration-300 hover:border-[#3b82f6]/50 group cursor-pointer glow-border"
      onClick={() => onSelect(model.id)}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-[1rem] mb-1 group-hover:text-[#3b82f6] transition-colors truncate">{model.name}</div>
          <div className="text-[0.7rem] text-[#52525b] font-mono">{model.author}</div>
        </div>
        <div className="flex items-center gap-2 shrink-0 ml-3">
          <span className="text-[0.6rem] px-2 py-0.5 rounded-full bg-[rgba(59,130,246,0.08)] text-[#60a5fa] font-semibold uppercase tracking-wider border border-[rgba(59,130,246,0.15)]">
            {categoryLabel}
          </span>
          {model.version > 1 && (
            <span className="text-[0.6rem] px-1.5 py-0.5 rounded bg-[#18181b] text-[#52525b] font-mono font-bold">
              v{model.version}
            </span>
          )}
        </div>
      </div>
      
      <p className="text-[0.8rem] text-[#a1a1aa] leading-relaxed mb-4 h-[3.6em] line-clamp-3">
        {model.description}
      </p>

      {/* Tags */}
      {model.tags && model.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {model.tags.map(tag => (
            <span key={tag} className="text-[0.6rem] px-2 py-0.5 rounded-full bg-[#18181b] text-[#71717a] font-medium">
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex justify-between items-center bg-[#09090b] -mx-5 -mb-5 p-4 rounded-b-[12px] border-t border-[#27272a]">
        <div className="font-mono text-[0.875rem] font-bold text-[#f4f4f5]">
          {model.price_per_use > 0 ? `${model.price_per_use.toFixed(2)} GEN` : 'Free'} <span className="text-[0.65rem] text-[#52525b] font-normal">/ run</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-[0.7rem] text-[#a1a1aa]">
            <Zap size={11} className="text-[#f59e0b]" />
            <span className="font-mono font-medium">{model.usage_count.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1 text-[0.7rem]">
            <Star size={11} className="text-[#f59e0b] fill-[#f59e0b]" />
            <span className="font-mono font-bold text-[#f4f4f5]">{model.rating_avg.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
