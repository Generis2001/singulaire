import React from 'react';
import { Terminal, ShieldCheck, Code, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { VALID_CATEGORIES, CATEGORY_LABELS } from '@/lib/genlayer';

export function DeveloperPortal() {
  const [isDeploying, setIsDeploying] = React.useState(false);
  const [formData, setFormData] = React.useState({ id: '', name: '', description: '', category: 'general', instructions: '', price: '' });

  const handleDeploy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.id || !formData.name || !formData.instructions) { toast.error('Please fill in all required fields'); return; }
    setIsDeploying(true);
    await new Promise(r => setTimeout(r, 2000));
    setIsDeploying(false);
    toast.success(`Model ${formData.name} deployed to Bradbury Testnet!`, { description: `Address: 0x${Math.random().toString(16).slice(2, 42)}` });
    setFormData({ id: '', name: '', description: '', category: 'general', instructions: '', price: '' });
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <div><h1 className="text-3xl font-bold tracking-tight">Developer Portal</h1><p className="text-[#a1a1aa] text-sm mt-1">Deploy verified AI models to the GenLayer network.</p></div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <form onSubmit={handleDeploy} className="space-y-6 bg-[#121214] border border-[#27272a] p-8 rounded-xl shadow-2xl">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-widest text-[#a1a1aa]">Model ID *</Label>
                <Input placeholder="e.g. my-agent-v1" value={formData.id} onChange={e => setFormData(p => ({...p, id: e.target.value}))} className="bg-[#09090b] border-[#27272a]" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-widest text-[#a1a1aa]">Model Name *</Label>
                <Input placeholder="e.g. Oracle Writer" value={formData.name} onChange={e => setFormData(p => ({...p, name: e.target.value}))} className="bg-[#09090b] border-[#27272a]" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-widest text-[#a1a1aa]">Description</Label>
              <Input placeholder="Briefly describe what this model does..." value={formData.description} onChange={e => setFormData(p => ({...p, description: e.target.value}))} className="bg-[#09090b] border-[#27272a]" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-widest text-[#a1a1aa]">Category *</Label>
                <Select value={formData.category} onValueChange={val => setFormData(p => ({...p, category: val}))}>
                  <SelectTrigger className="bg-[#09090b] border-[#27272a]"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-[#121214] border-[#27272a] text-[#f4f4f5]">
                    {VALID_CATEGORIES.map(cat => (
                      <SelectItem key={cat} value={cat}>{CATEGORY_LABELS[cat]}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-widest text-[#a1a1aa]">Price per Use (GEN)</Label>
                <Input type="number" step="0.01" min="0" placeholder="0.00 (free)" value={formData.price} onChange={e => setFormData(p => ({...p, price: e.target.value}))} className="bg-[#09090b] border-[#27272a] font-mono" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-widest text-[#a1a1aa]">System Prompt *</Label>
              <Textarea placeholder="The core logic or personality of your model..." className="min-h-[150px] bg-[#09090b] border-[#27272a] resize-none"
                value={formData.instructions} onChange={e => setFormData(p => ({...p, instructions: e.target.value}))} />
              <p className="text-[0.65rem] text-[#52525b] italic">Authors can update instructions after deployment (triggers version bump).</p>
            </div>
            <Button type="submit" disabled={isDeploying} className="w-full bg-gradient-to-r from-[#3b82f6] to-[#6366f1] hover:from-[#2563eb] hover:to-[#4f46e5] text-white font-bold h-12 uppercase tracking-widest shadow-lg shadow-blue-500/20">
              {isDeploying ? (<><Loader2 size={18} className="mr-2 animate-spin" />Initiating Consensus...</>) : (<>Deploy Model<ShieldCheck size={18} className="ml-2" /></>)}
            </Button>
          </form>
        </div>
        <div className="space-y-6">
          <div className="p-6 bg-[#09090b] border border-[#27272a] rounded-xl space-y-4">
            <div className="flex items-center gap-2 text-[#3b82f6]"><Terminal size={18} /><h3 className="text-sm font-bold uppercase tracking-widest">Guide</h3></div>
            <div className="space-y-3">
              {['Specify a unique ID and name for your agent.', 'Choose a category from the validated taxonomy.', 'Set a price per use (or leave free).', 'Define system instructions for LLM behavior.'].map((text, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#121214] border border-[#27272a] flex items-center justify-center text-[10px] font-bold shrink-0">{i+1}</div>
                  <p className="text-[0.7rem] text-[#a1a1aa] leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="p-6 bg-[#121214] border border-[#27272a] rounded-xl space-y-4">
            <div className="flex items-center gap-2 text-[#f43f5e]"><AlertCircle size={18} /><h3 className="text-sm font-bold uppercase tracking-widest">Pricing</h3></div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs"><span className="text-[#a1a1aa]">Listing Fee</span><span className="font-mono text-[#f4f4f5]">0.001 ETH</span></div>
              <div className="flex justify-between text-xs"><span className="text-[#a1a1aa]">Revenue Split</span><span className="font-mono text-[#f4f4f5]">95% Author</span></div>
              <div className="flex justify-between text-xs"><span className="text-[#a1a1aa]">Protocol Fee</span><span className="font-mono text-[#f4f4f5]">5%</span></div>
            </div>
          </div>
          <div className="p-6 bg-gradient-to-br from-[#121214] to-[#18181b] border border-[#27272a] rounded-xl space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#a1a1aa]">New Features</h3>
            <div className="space-y-2 text-[0.65rem]">
              <div className="flex items-center gap-2 text-[#10b981]"><ShieldCheck size={12} />Model Versioning & Updates</div>
              <div className="flex items-center gap-2 text-[#10b981]"><Code size={12} />Weighted Ratings System</div>
              <div className="flex items-center gap-2 text-[#10b981]"><Code size={12} />Model Forking</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
