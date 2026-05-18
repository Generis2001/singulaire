import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  Zap, 
  Wallet, 
  BarChart3, 
  ArrowUpRight, 
  ArrowDownRight, 
  CheckCircle2, 
  Clock,
  ExternalLink,
  ShieldCheck,
  Code,
  Layout
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

const data = [
  { name: 'Mon', usage: 400, gas: 240 },
  { name: 'Tue', usage: 600, gas: 360 },
  { name: 'Wed', usage: 500, gas: 420 },
  { name: 'Thu', usage: 900, gas: 500 },
  { name: 'Fri', usage: 1200, gas: 620 },
  { name: 'Sat', usage: 1100, gas: 580 },
  { name: 'Sun', usage: 1400, gas: 700 },
];

export function Overview() {
  return (
    <div className="p-10 space-y-8 max-w-6xl">
      <div className="space-y-1">
        <h1 className="text-[1.75rem] font-bold tracking-tight">Console Overview</h1>
        <p className="text-[#a1a1aa] font-medium">Monitoring your trustless AI agents on GenLayer.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="GEN Balance" 
          value="1,240.50" 
          change="+12.5%" 
          trend="up" 
          icon={Wallet} 
        />
        <StatsCard 
          title="Total Usage" 
          value="456" 
          change="+18%" 
          trend="up" 
          icon={Zap} 
        />
        <StatsCard 
          title="Active Models" 
          value="12" 
          change="0%" 
          trend="neutral" 
          icon={BarChart3} 
        />
        <StatsCard 
          title="Verification Rate" 
          value="99.9%" 
          change="+0.1%" 
          trend="up" 
          icon={ShieldCheck} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-4">
        <div className="lg:col-span-2 bg-[#121214] border border-[#27272a] rounded-xl overflow-hidden p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-[1rem] font-bold uppercase tracking-wider text-[#f4f4f5]">Throughput</h3>
              <p className="text-[0.7rem] font-medium text-[#a1a1aa]">Inference vs Gas consumed (GEN)</p>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 10, fill: '#a1a1aa'}}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 10, fill: '#a1a1aa'}}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#121214', 
                    borderRadius: '8px', 
                    border: '1px solid #27272a',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
                  }}
                  itemStyle={{ fontSize: '11px', color: '#f4f4f5' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="usage" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorUsage)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#121214] border border-[#27272a] rounded-xl overflow-hidden flex flex-col">
          <div className="p-4 border-b border-[#27272a]">
            <h3 className="text-[0.875rem] font-bold uppercase tracking-wider text-[#f4f4f5]">Recent Logs</h3>
          </div>
          <div className="flex-1 p-0 overflow-auto">
            <ActivityItem title="Interaction" desc="Coder-V1: Executed Audit" time="2m ago" status="success" />
            <ActivityItem title="Consensus" desc="5/5 Nodes Agreed" time="15m ago" status="success" />
            <ActivityItem title="Marketplace" desc="New Model Listed" time="1h ago" status="info" />
            <ActivityItem title="Transaction" desc="0.45 GEN Consumed" time="3h ago" status="success" />
            <ActivityItem title="Sync" desc="Epoch 45 Reached" time="1d ago" status="info" />
          </div>
          <div className="p-4 bg-[#09090b] border-t border-[#27272a]">
            <Button variant="ghost" className="w-full text-[0.65rem] font-bold uppercase tracking-widest text-[#a1a1aa] h-8">
              View History
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatsCard({ title, value, change, trend, icon: Icon }: any) {
  return (
    <div className="bg-[#121214] border border-[#27272a] rounded-xl p-5 hover:border-[#3b82f6] transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 rounded-lg bg-[rgba(59,130,246,0.1)] text-[#3b82f6]">
          <Icon size={20} />
        </div>
        <div className={cn(
          "text-[0.65rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded",
          trend === 'up' ? "bg-[rgba(16,185,129,0.1)] text-[#10b981]" : 
          trend === 'down' ? "bg-[rgba(239,68,68,0.1)] text-[#ef4444]" : 
          "bg-[#09090b] text-[#a1a1aa]"
        )}>
          {change}
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-[0.65rem] font-bold text-[#a1a1aa] uppercase tracking-[0.2em]">{title}</p>
        <h3 className="text-2xl font-bold tracking-tight font-mono text-[#f4f4f5]">{value}</h3>
      </div>
    </div>
  );
}

function ActivityItem({ title, desc, time, status }: any) {
  return (
    <div className="p-4 border-b border-[#27272a] hover:bg-[rgba(255,255,255,0.02)] transition-colors cursor-default">
      <div className="flex justify-between items-center mb-1">
        <div className="flex items-center gap-2">
          <div className={cn(
            "w-1.5 h-1.5 rounded-full",
            status === 'success' ? "bg-[#10b981]" : 
            status === 'error' ? "bg-[#ef4444]" : "bg-[#3b82f6]"
          )} />
          <p className="text-[0.7rem] font-bold uppercase text-[#f4f4f5]">{title}</p>
        </div>
        <span className="text-[0.65rem] font-mono text-[#a1a1aa]">{time}</span>
      </div>
      <p className="text-[0.7rem] text-[#a1a1aa] font-medium">{desc}</p>
    </div>
  );
}
