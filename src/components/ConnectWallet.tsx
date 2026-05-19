import React from 'react';
import { useAccount, useConnect, useDisconnect, useBalance, useEnsName } from 'wagmi';
import { WALLET_OPTIONS } from '@/lib/wagmi';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { Wallet, LogOut, Copy, ExternalLink, ChevronDown, Check, X, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export function ConnectWallet() {
  const [showModal, setShowModal] = React.useState(false);
  const [showDropdown, setShowDropdown] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const { address, isConnected, connector } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({ address });
  const { data: ensName } = useEnsName({ address });

  const shortAddress = address
    ? `${address.slice(0, 6)}...${address.slice(-4)}`
    : '';

  const handleConnect = (walletId: string) => {
    const wallet = WALLET_OPTIONS.find(w => w.id === walletId);

    if (wallet?.connectorId === 'walletConnect') {
      const wcConnector = connectors.find(c => c.id === 'walletConnect');
      if (wcConnector) {
        connect({ connector: wcConnector }, {
          onSuccess: () => { setShowModal(false); toast.success('Wallet connected!'); },
          onError: (err) => { toast.error('Connection failed', { description: err.message }); },
        });
      }
      return;
    }

    // For injected wallets (MetaMask, Zerion, OKX), use the injected connector
    const injectedConnector = connectors.find(c => c.id === 'injected');
    if (injectedConnector) {
      connect({ connector: injectedConnector }, {
        onSuccess: () => { setShowModal(false); toast.success(`Connected via ${wallet?.name || 'wallet'}!`); },
        onError: (err) => {
          if (err.message?.includes('provider not found') || err.message?.includes('No provider')) {
            toast.error(`${wallet?.name || 'Wallet'} not detected`, {
              description: 'Please install the browser extension first.',
            });
          } else {
            toast.error('Connection failed', { description: err.message });
          }
        },
      });
    }
  };

  const handleCopyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      toast.success('Address copied!');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDisconnect = () => {
    disconnect();
    setShowDropdown(false);
    toast.info('Wallet disconnected');
  };

  // ─── Connected State ─────────────────────────────────────────────────
  if (isConnected && address) {
    return (
      <div className="relative">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="bg-[#09090b] border border-[#27272a] px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm hover:border-[#3b82f6]/40 transition-colors cursor-pointer"
        >
          <div className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
          <span className="text-[0.75rem] font-mono text-[#3b82f6] font-bold">
            {ensName || shortAddress}
          </span>
          {balance && (
            <span className="text-[0.75rem] font-mono text-[#a1a1aa] border-l border-[#27272a] pl-2">
              {parseFloat(balance.formatted).toFixed(4)} {balance.symbol}
            </span>
          )}
          <ChevronDown size={12} className={cn("text-[#52525b] transition-transform", showDropdown && "rotate-180")} />
        </button>

        {/* Dropdown */}
        <AnimatePresence>
          {showDropdown && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)} />
              <motion.div
                initial={{ opacity: 0, y: -5, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -5, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-64 bg-[#121214] border border-[#27272a] rounded-xl shadow-2xl shadow-black/50 z-50 overflow-hidden"
              >
                <div className="p-4 border-b border-[#27272a]">
                  <div className="text-[0.6rem] font-bold uppercase tracking-[0.15em] text-[#52525b] mb-2">Connected Wallet</div>
                  <div className="font-mono text-xs text-[#f4f4f5] break-all">{address}</div>
                  {connector && (
                    <div className="text-[0.6rem] text-[#52525b] mt-1">via {connector.name}</div>
                  )}
                </div>
                <div className="p-2">
                  <button
                    onClick={handleCopyAddress}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[#a1a1aa] hover:bg-[rgba(255,255,255,0.03)] hover:text-[#f4f4f5] transition-colors"
                  >
                    {copied ? <Check size={14} className="text-[#10b981]" /> : <Copy size={14} />}
                    <span>{copied ? 'Copied!' : 'Copy Address'}</span>
                  </button>
                  <a
                    href={`https://etherscan.io/address/${address}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[#a1a1aa] hover:bg-[rgba(255,255,255,0.03)] hover:text-[#f4f4f5] transition-colors"
                  >
                    <ExternalLink size={14} />
                    <span>View on Etherscan</span>
                  </a>
                  <button
                    onClick={handleDisconnect}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[#ef4444] hover:bg-[rgba(239,68,68,0.06)] transition-colors"
                  >
                    <LogOut size={14} />
                    <span>Disconnect</span>
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // ─── Disconnected State ──────────────────────────────────────────────
  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="bg-gradient-to-r from-[#3b82f6] to-[#6366f1] hover:from-[#2563eb] hover:to-[#4f46e5] text-white px-4 py-1.5 rounded-full flex items-center gap-2 text-[0.8rem] font-bold shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
      >
        <Wallet size={14} />
        <span>Connect Wallet</span>
      </button>

      {/* Connect Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 command-palette-overlay flex items-center justify-center"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-[400px] bg-[#121214] border border-[#27272a] rounded-2xl shadow-2xl shadow-black/50 overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-[#27272a]">
                <div>
                  <h3 className="text-lg font-bold text-[#f4f4f5]">Connect Wallet</h3>
                  <p className="text-[0.7rem] text-[#52525b] mt-0.5">Select a wallet to connect to Singulaire</p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-1.5 rounded-lg hover:bg-[rgba(255,255,255,0.05)] text-[#52525b] hover:text-[#a1a1aa] transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Wallet Options */}
              <div className="p-4 space-y-2">
                {WALLET_OPTIONS.map((wallet, i) => (
                  <motion.button
                    key={wallet.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => handleConnect(wallet.id)}
                    disabled={isPending}
                    className={cn(
                      "w-full flex items-center gap-4 p-4 rounded-xl border border-[#27272a] hover:border-[#3b82f6]/40 hover:bg-[rgba(59,130,246,0.04)] transition-all text-left group",
                      isPending && "opacity-50 cursor-not-allowed"
                    )}
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#09090b] border border-[#27272a] flex items-center justify-center text-xl group-hover:border-[#3b82f6]/30 transition-colors">
                      {wallet.icon}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-[#f4f4f5] group-hover:text-[#3b82f6] transition-colors">
                        {wallet.name}
                      </div>
                      <div className="text-[0.65rem] text-[#52525b]">{wallet.description}</div>
                    </div>
                    {isPending ? (
                      <Loader2 size={16} className="animate-spin text-[#3b82f6]" />
                    ) : (
                      <ChevronDown size={16} className="text-[#27272a] -rotate-90 group-hover:text-[#3b82f6] transition-colors" />
                    )}
                  </motion.button>
                ))}
              </div>

              {/* Footer */}
              <div className="px-5 py-3 border-t border-[#27272a] bg-[#09090b]">
                <p className="text-[0.6rem] text-[#3f3f46] text-center">
                  By connecting, you agree to the Terms of Service and acknowledge the Privacy Policy.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
