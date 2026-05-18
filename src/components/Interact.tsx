import React from 'react';
import { MOCK_MODELS, MOCK_REVIEWS, CATEGORY_LABELS } from '@/lib/genlayer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, ArrowLeft, Loader2, ShieldCheck, Terminal, CheckCircle2, Star, MessageSquare, ChevronDown, ChevronUp } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface InteractProps { modelId: string | null; onBack: () => void; }

const CATEGORY_RESPONSES: Record<string, string> = {
  'creative-writing': '[Neural Output] Verification Hash: 9a2b...c88. Content maintains 99.4% style consistency.',
  'code-assistant': '[Ledger Audit] Static analysis complete. No re-entrancy or overflow risks found.',
  'finance': '[Market Analysis] Cross-chain data from 8 DEXs. 3 arbitrage opportunities identified.',
  'education': '[Learning Module] Personalized study path generated. Difficulty: intermediate.',
  'translation': '[Translation Complete] Source auto-detected. Confidence: 97.2%.',
  'data-analysis': '[Analysis Complete] 3 trends identified, 1 anomaly flagged.',
  'legal': '[Contract Review] 2 risky clauses found. Compliance: GDPR ✓, SOC2 ✓.',
};

export function Interact({ modelId, onBack }: InteractProps) {
  const [input, setInput] = React.useState('');
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [messages, setMessages] = React.useState<{ role: 'user' | 'assistant'; content: string; status?: string }[]>([]);
  const [step, setStep] = React.useState<'idle' | 'proposing' | 'committing' | 'revealing' | 'accepted'>('idle');
  const [showRating, setShowRating] = React.useState(false);
  const [ratingScore, setRatingScore] = React.useState(0);
  const [ratingHover, setRatingHover] = React.useState(0);
  const [ratingComment, setRatingComment] = React.useState('');
  const [hasRated, setHasRated] = React.useState(false);

  const model = MOCK_MODELS.find(m => m.id === modelId) || MOCK_MODELS[0];
  const reviews = MOCK_REVIEWS[model.id] || [];

  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsProcessing(true);
    for (const s of ['proposing', 'committing', 'revealing', 'accepted'] as const) {
      setStep(s);
      await new Promise(r => setTimeout(r, 600 + Math.random() * 800));
    }
    const response = CATEGORY_RESPONSES[model.category] || 'Consensus reached across 12 validators.';
    setMessages(prev => [...prev, { role: 'assistant', content: response, status: 'Finalized on Mainnet-1' }]);
    setIsProcessing(false);
    setStep('idle');
  };

  const handleRate = () => {
    if (ratingScore === 0) { toast.error('Please select a rating'); return; }
    setHasRated(true);
    toast.success(`Rated ${model.name} — ${ratingScore}/10`, { description: 'Review submitted to consensus network.' });
  };

  return (
    <div className="h-full flex flex-col p-8 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full bg-[#121214] border border-[#27272a] text-[#a1a1aa] hover:text-[#f4f4f5]">
          <ArrowLeft size={18} />
        </Button>
        <div>
          <h2 className="text-xl font-bold tracking-tight">{model.name}</h2>
          <div className="flex items-center gap-2 text-[0.65rem]">
            <span className="font-bold uppercase tracking-widest text-[#52525b]">{CATEGORY_LABELS[model.category]}</span>
            <div className="w-1 h-1 rounded-full bg-[#10b981]" />
            <span className="font-bold uppercase tracking-widest text-[#3b82f6]">v{model.version}</span>
            <span className="font-mono text-[#f59e0b]">{model.price_per_use > 0 ? `${model.price_per_use} GEN/run` : 'Free'}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-0">
        <div className="lg:col-span-3 flex flex-col bg-[#121214] border border-[#27272a] rounded-xl overflow-hidden shadow-2xl">
          <ScrollArea className="flex-1 p-6">
            <div className="space-y-6">
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 opacity-20 italic">
                  <Terminal size={48} className="text-[#a1a1aa]" />
                  <p className="text-sm font-medium">Enter a command to begin trustless execution...</p>
                </div>
              )}
              {messages.map((msg, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                  className={cn("flex flex-col max-w-[90%] space-y-1.5", msg.role === 'user' ? "ml-auto items-end" : "mr-auto items-start")}>
                  <div className={cn("px-4 py-3 rounded-lg text-sm leading-relaxed font-medium",
                    msg.role === 'user' ? "bg-gradient-to-r from-[#3b82f6] to-[#6366f1] text-white shadow-lg shadow-blue-500/10" : "bg-[#09090b] border border-[#27272a] text-[#f4f4f5]"
                  )}>{msg.content}</div>
                  {msg.status && (
                    <div className="flex items-center gap-1.5 px-1 text-[0.6rem] font-bold text-[#52525b] uppercase tracking-wider font-mono">
                      <CheckCircle2 size={10} className="text-[#10b981]" />{msg.status}
                    </div>
                  )}
                </motion.div>
              ))}
              <AnimatePresence>
                {step !== 'idle' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="mr-auto w-full max-w-sm p-4 bg-[#09090b] border border-[#27272a] rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Loader2 size={14} className="animate-spin text-[#3b82f6]" />
                        <span className="font-bold text-[0.65rem] uppercase tracking-widest">Neural Consensus</span>
                      </div>
                      <span className="text-[0.6rem] font-bold uppercase py-0.5 px-2 bg-[rgba(59,130,246,0.1)] text-[#3b82f6] rounded border border-[rgba(59,130,246,0.2)]">{step}</span>
                    </div>
                    <div className="h-1 w-full bg-[#18181b] rounded-full overflow-hidden">
                      <motion.div className="h-full bg-gradient-to-r from-[#3b82f6] to-[#6366f1]"
                        initial={{ width: "0%" }}
                        animate={{ width: step === 'proposing' ? '25%' : step === 'committing' ? '50%' : step === 'revealing' ? '75%' : '100%' }} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ScrollArea>
          <div className="p-4 bg-[#09090b] border-t border-[#27272a]">
            <div className="relative">
              <Input placeholder={isProcessing ? "Validator processing..." : "Submit task..."} disabled={isProcessing}
                value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()}
                className="h-10 bg-[#121214] border-[#27272a] text-sm rounded-lg pr-12 font-medium focus:ring-[#3b82f6]" />
              <Button size="icon" disabled={isProcessing || !input.trim()} onClick={handleSend}
                className="absolute right-1 top-1 h-8 w-8 rounded-md bg-gradient-to-r from-[#3b82f6] to-[#6366f1] hover:from-[#2563eb] hover:to-[#4f46e5]">
                {isProcessing ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
              </Button>
            </div>
          </div>
        </div>

        {/* Right sidebar: model info + rating */}
        <div className="hidden lg:flex flex-col gap-4 overflow-y-auto">
          <div className="bg-[#121214] border border-[#27272a] rounded-xl p-5 space-y-3">
            <div className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[#52525b]">Model Context</div>
            <p className="text-xs leading-relaxed font-medium text-[#a1a1aa]">"{model.instructions}"</p>
            <div className="flex items-center gap-3 text-[0.65rem] text-[#52525b] font-mono pt-1">
              <span>{model.usage_count.toLocaleString()} runs</span><span>·</span><span>{model.rating_count} reviews</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#3b82f6] to-[#6366f1] rounded-xl p-4 text-white shadow-xl shadow-blue-500/10">
            <ShieldCheck size={18} className="mb-2" />
            <div className="font-bold text-xs uppercase tracking-tight mb-1">On-Chain Verified</div>
            <p className="text-[0.6rem] leading-normal opacity-80">Cryptographically signed on GenLayer. No oracle dependencies.</p>
          </div>

          {/* Rating Panel */}
          <div className="bg-[#121214] border border-[#27272a] rounded-xl overflow-hidden">
            <button onClick={() => setShowRating(!showRating)} className="w-full flex items-center justify-between p-4 hover:bg-[rgba(255,255,255,0.02)] transition-colors">
              <div className="flex items-center gap-2">
                <Star size={14} className="text-[#f59e0b]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#a1a1aa]">Rate This Model</span>
              </div>
              {showRating ? <ChevronUp size={14} className="text-[#52525b]" /> : <ChevronDown size={14} className="text-[#52525b]" />}
            </button>
            <AnimatePresence>
              {showRating && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <div className="p-4 pt-0 space-y-3 border-t border-[#27272a]">
                    {hasRated ? (
                      <div className="flex items-center gap-2 py-3 text-xs text-[#10b981]"><CheckCircle2 size={14} /><span className="font-semibold">Review submitted!</span></div>
                    ) : (<>
                      <div className="flex items-center gap-1 py-2">
                        {[1,2,3,4,5,6,7,8,9,10].map(s => (
                          <button key={s} onMouseEnter={() => setRatingHover(s)} onMouseLeave={() => setRatingHover(0)} onClick={() => setRatingScore(s)}>
                            <Star size={16} className={cn("transition-colors", s <= (ratingHover || ratingScore) ? "text-[#f59e0b] fill-[#f59e0b]" : "text-[#27272a]")} />
                          </button>
                        ))}
                        {ratingScore > 0 && <span className="ml-2 text-xs font-mono font-bold text-[#f59e0b]">{ratingScore}/10</span>}
                      </div>
                      <textarea placeholder="Write a review..." value={ratingComment} onChange={e => setRatingComment(e.target.value)}
                        className="w-full bg-[#09090b] border border-[#27272a] rounded-lg p-2.5 text-xs text-[#f4f4f5] placeholder:text-[#3f3f46] resize-none h-16 focus:outline-none focus:border-[#3b82f6]/50" />
                      <Button onClick={handleRate} disabled={ratingScore === 0} className="w-full h-8 text-[0.65rem] font-bold uppercase tracking-widest bg-[#18181b] hover:bg-[#27272a] text-[#a1a1aa] border border-[#27272a]">Submit Review</Button>
                    </>)}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Existing Reviews */}
          {reviews.length > 0 && (
            <div className="bg-[#121214] border border-[#27272a] rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2">
                <MessageSquare size={12} className="text-[#52525b]" />
                <span className="text-[0.65rem] font-bold uppercase tracking-[0.15em] text-[#52525b]">Reviews ({reviews.length})</span>
              </div>
              {reviews.map((r, i) => (
                <div key={i} className="p-2.5 bg-[#09090b] rounded-lg border border-[#1a1a1e] space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.6rem] font-mono text-[#52525b]">{r.user}</span>
                    <div className="flex items-center gap-1"><Star size={9} className="text-[#f59e0b] fill-[#f59e0b]" /><span className="text-[0.6rem] font-mono font-bold text-[#f59e0b]">{r.score}</span></div>
                  </div>
                  <p className="text-[0.65rem] text-[#a1a1aa] leading-relaxed">{r.comment}</p>
                  <div className="text-[0.55rem] text-[#3f3f46] font-mono">{r.timestamp}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
