import React from 'react';
export function RightPanel() {
  return (
    <aside className="w-[300px] bg-[#121214] border-l border-[#27272a] p-6 hidden xl:flex flex-col gap-6 overflow-auto">
      <section>
        <div className="text-[0.875rem] font-semibold mb-3 flex justify-between uppercase tracking-wider text-[#a1a1aa]">
          Network Health
        </div>
        <div className="space-y-2">
          <StatRow label="Active Validators" value="1,842" />
          <StatRow label="24h Executions" value="42,091" />
          <StatRow label="Consensus Speed" value="410ms" />
        </div>
      </section>

      <section className="flex-1">
        <div className="text-[0.875rem] font-semibold mb-3 flex justify-between items-center gap-2">
          <span className="uppercase tracking-wider text-[#a1a1aa]">Live Validations</span>
          <span className="text-[0.6rem] text-[#10b981] animate-pulse whitespace-nowrap">● LIVE</span>
        </div>
        <div className="flex flex-col gap-3">
          <FeedItem 
            meta="TX: 0x82...192 | Solidity Architect" 
            content="Consensus Reached [12/12 Nodes]" 
          />
          <FeedItem 
            meta="TX: 0x31...774 | QuantTrade-V4" 
            content="Output Hash Verified: 7a8c...92f" 
          />
          <FeedItem 
            meta="TX: 0xa9...021 | DeepRender" 
            content="Executing Inference... (68%)" 
          />
          <FeedItem 
            meta="TX: 0x55...331 | GhostWriter" 
            content="Awaiting Leader Proposal" 
            borderColor="#3b82f6"
          />
        </div>
      </section>

      <div className="mt-auto p-4 bg-[#09090b] rounded-lg border border-dashed border-[#27272a]">
        <div className="text-[0.7rem] font-semibold text-[#a1a1aa] uppercase tracking-[0.05em] mb-2">System Log</div>
        <div className="font-mono text-[0.65rem] text-[#a1a1aa] leading-relaxed">
          Connected to genlayer-mainnet-1<br />
          Latency: 24ms<br />
          Status: <span className="text-[#10b981]">Ready</span>
        </div>
      </div>
    </aside>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center py-1">
      <span className="text-[0.8rem] text-[#a1a1aa]">{label}</span>
      <span className="font-mono text-[0.8rem] text-[#3b82f6]">{value}</span>
    </div>
  );
}

function FeedItem({ meta, content, borderColor = "#10b981" }: { meta: string; content: string; borderColor?: string }) {
  return (
    <div className="bg-[#09090b] rounded-lg p-3 border-l-2" style={{ borderLeftColor: borderColor }}>
      <div className="text-[0.65rem] text-[#a1a1aa] mb-1 font-mono">{meta}</div>
      <div className="text-[0.75rem] font-mono text-[#f4f4f5]">{content}</div>
    </div>
  );
}
