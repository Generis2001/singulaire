import React from 'react';
import { useAccount, useConnect, useDisconnect, useBalance, useEnsName } from 'wagmi';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { Wallet, LogOut, Copy, ExternalLink, ChevronDown, Check, X, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

/* ── Inline SVG Wallet Logos ────────────────────────────────────────── */

const MetaMaskLogo = () => (
  <svg width="28" height="28" viewBox="0 0 212 189" xmlns="http://www.w3.org/2000/svg">
    <g fill="none" fillRule="evenodd">
      <polygon fill="#CDBDB2" points="60.75 173.25 88.313 180.563 88.313 171 90.563 168.75 106.313 168.75 106.313 180 106.313 187.875 89.438 187.875 68.625 178.875"/>
      <polygon fill="#CDBDB2" points="105.75 173.25 132.75 180.563 132.75 171 135 168.75 150.75 168.75 150.75 180 150.75 187.875 131.625 187.875 110.813 178.875" transform="matrix(-1 0 0 1 256.5 0)"/>
      <polygon fill="#393939" points="90.563 152.438 88.313 171 91.125 168.75 120.375 168.75 123.75 171 121.5 152.438 117 149.625 94.5 150.188"/>
      <polygon fill="#F89C35" points="75.375 27 88.875 58.5 95.063 150.188 117 150.188 123.75 58.5 136.125 27"/>
      <polygon fill="#F89D35" points="16.313 96.188 0.563 141.75 39.938 139.5 65.25 139.5 65.25 119.813 64.125 79.313 58.5 83.813"/>
      <polygon fill="#D87C30" points="46.125 101.25 92.25 102.375 87.188 126 65.25 120.375"/>
      <polygon fill="#EA8D3A" points="46.125 101.813 65.25 119.813 65.25 137.813"/>
      <polygon fill="#F89D35" points="65.25 120.375 87.75 126 95.063 150.188 90 153 65.25 138.375"/>
      <polygon fill="#EB8F35" points="65.25 138.375 60.75 173.25 90.563 152.438"/>
      <polygon fill="#EA8E3A" points="92.25 102.375 95.063 150.188 86.625 125.719"/>
      <polygon fill="#D87C30" points="39.375 138.938 65.25 138.375 60.75 173.25"/>
      <polygon fill="#EB8F35" points="12.938 188.438 60.75 173.25 39.375 138.938 0.563 141.75"/>
      <polygon fill="#E8821E" points="88.875 58.5 64.688 78.75 46.125 101.25 92.25 102.938"/>
      <polygon fill="#DFCEC3" points="60.75 173.25 90.563 152.438 88.313 170.438 88.313 180.563 68.063 176.625"/>
      <polygon fill="#DFCEC3" points="121.5 173.25 150.75 152.438 148.5 170.438 148.5 180.563 128.25 176.625" transform="matrix(-1 0 0 1 272.25 0)"/>
      <polygon fill="#393939" points="70.313 112.5 64.125 125.438 86.063 119.813" transform="matrix(-1 0 0 1 150.188 0)"/>
      <polygon fill="#E88F35" points="12.375 0.563 88.875 58.5 75.938 27"/>
      <path d="M12.375,0.563 L2.25,31.5 L7.875,65.25 L3.375,67.5 L9,72.563 L3.938,76.5 L9.563,81.563 L5.063,85.5 L16.313,96.188 L58.5,83.813 C79.125,67.313 89.25,58.875 88.875,58.5 C88.5,58.125 63.375,38.813 12.375,0.563 Z" fill="#8E5A30"/>
      <g transform="matrix(-1 0 0 1 211.5 0)">
        <polygon fill="#F89D35" points="16.313 96.188 0.563 141.75 39.938 139.5 65.25 139.5 65.25 119.813 64.125 79.313 58.5 83.813"/>
        <polygon fill="#D87C30" points="46.125 101.25 92.25 102.375 87.188 126 65.25 120.375"/>
        <polygon fill="#EA8D3A" points="46.125 101.813 65.25 119.813 65.25 137.813"/>
        <polygon fill="#F89D35" points="65.25 120.375 87.75 126 95.063 150.188 90 153 65.25 138.375"/>
        <polygon fill="#EB8F35" points="65.25 138.375 60.75 173.25 90 152.438"/>
        <polygon fill="#EA8E3A" points="92.25 102.375 95.063 150.188 86.625 125.719"/>
        <polygon fill="#D87C30" points="39.375 138.938 65.25 138.375 60.75 173.25"/>
        <polygon fill="#EB8F35" points="12.938 188.438 60.75 173.25 39.375 138.938 0.563 141.75"/>
        <polygon fill="#E8821E" points="88.875 58.5 64.688 78.75 46.125 101.25 92.25 102.938"/>
        <polygon fill="#393939" points="70.313 112.5 64.125 125.438 86.063 119.813" transform="matrix(-1 0 0 1 150.188 0)"/>
        <polygon fill="#E88F35" points="12.375 0.563 88.875 58.5 75.938 27"/>
        <path d="M12.375,0.563 L2.25,31.5 L7.875,65.25 L3.375,67.5 L9,72.563 L3.938,76.5 L9.563,81.563 L5.063,85.5 L16.313,96.188 L58.5,83.813 C79.125,67.313 89.25,58.875 88.875,58.5 C88.5,58.125 63.375,38.813 12.375,0.563 Z" fill="#8E5A30"/>
      </g>
    </g>
  </svg>
);

const ZerionLogo = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="32" height="32" rx="8" fill="#2962EF"/>
    <path d="M8 10.5C8 9.67 8.67 9 9.5 9H22.12C23.28 9 23.95 10.35 23.22 11.25L12.8 23H22.5C23.33 23 24 22.33 24 21.5V21C24 20.45 24.45 20 25 20C25.55 20 26 20.45 26 21V21.5C26 23.43 24.43 25 22.5 25H9.88C8.72 25 8.05 23.65 8.78 22.75L19.2 11H9.5C8.67 11 8 10.33 8 9.5V10.5Z" fill="white"/>
  </svg>
);

const OKXLogo = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="32" height="32" rx="8" fill="black"/>
    <rect x="6" y="6" width="8" height="8" rx="1.5" fill="white"/>
    <rect x="18" y="6" width="8" height="8" rx="1.5" fill="white"/>
    <rect x="6" y="18" width="8" height="8" rx="1.5" fill="white"/>
    <rect x="18" y="18" width="8" height="8" rx="1.5" fill="white"/>
    <rect x="12" y="12" width="8" height="8" rx="1.5" fill="white"/>
  </svg>
);

const WalletConnectLogo = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="32" height="32" rx="8" fill="#3B99FC"/>
    <path d="M10.4 13.2C13.5 10.1 18.5 10.1 21.6 13.2L22 13.6C22.1 13.7 22.1 13.9 22 14L20.8 15.2C20.75 15.25 20.65 15.25 20.6 15.2L20 14.6C17.8 12.4 14.2 12.4 12 14.6L11.4 15.2C11.35 15.25 11.25 15.25 11.2 15.2L10 14C9.9 13.9 9.9 13.7 10 13.6L10.4 13.2ZM24.2 15.8L25.2 16.8C25.3 16.9 25.3 17.1 25.2 17.2L20.4 22C20.3 22.1 20.1 22.1 20 22L16.8 18.8C16.775 18.775 16.725 18.775 16.7 18.8L13.5 22C13.4 22.1 13.2 22.1 13.1 22L8.3 17.2C8.2 17.1 8.2 16.9 8.3 16.8L9.3 15.8C9.4 15.7 9.6 15.7 9.7 15.8L12.9 19C12.925 19.025 12.975 19.025 13 19L16.2 15.8C16.3 15.7 16.5 15.7 16.6 15.8L19.8 19C19.825 19.025 19.875 19.025 19.9 19L23.1 15.8C23.2 15.7 23.4 15.7 23.5 15.8L24.2 15.8Z" fill="white"/>
  </svg>
);

/* ── Wallet Option Config ───────────────────────────────────────────── */

interface WalletOption {
  id: string;
  name: string;
  logo: React.ReactNode;
  description: string;
  connectorMatch: (connectorId: string) => boolean;
}

const WALLET_OPTIONS: WalletOption[] = [
  {
    id: 'metamask',
    name: 'MetaMask',
    logo: <MetaMaskLogo />,
    description: 'Popular browser extension wallet',
    connectorMatch: (id) => id === 'metaMaskSDK' || id === 'metaMask' || id === 'io.metamask',
  },
  {
    id: 'zerion',
    name: 'Zerion',
    logo: <ZerionLogo />,
    description: 'DeFi portfolio & wallet',
    connectorMatch: (id) => id === 'io.zerion.wallet' || id === 'injected',
  },
  {
    id: 'okx',
    name: 'OKX Wallet',
    logo: <OKXLogo />,
    description: 'Multi-chain Web3 wallet',
    connectorMatch: (id) => id === 'com.okex.wallet' || id === 'injected',
  },
  {
    id: 'walletconnect',
    name: 'WalletConnect',
    logo: <WalletConnectLogo />,
    description: 'Scan QR with any mobile wallet',
    connectorMatch: (id) => id === 'walletConnect',
  },
];

/* ── Error Messages ─────────────────────────────────────────────────── */

function getErrorMessage(error: Error, walletName: string): { title: string; description: string } {
  const msg = error.message || '';

  if (msg.includes('wallet must has at least one account') || msg.includes('No accounts found')) {
    return {
      title: `${walletName} has no accounts`,
      description: 'Please open your wallet, create or import an account, and try again.',
    };
  }
  if (msg.includes('User rejected') || msg.includes('user rejected') || msg.includes('User denied')) {
    return {
      title: 'Connection cancelled',
      description: 'You rejected the connection request in your wallet.',
    };
  }
  if (msg.includes('provider not found') || msg.includes('No provider') || msg.includes('Connector not found')) {
    return {
      title: `${walletName} not detected`,
      description: `Please install the ${walletName} browser extension and refresh.`,
    };
  }
  if (msg.includes('Already processing')) {
    return {
      title: 'Connection in progress',
      description: `Check your ${walletName} extension for a pending request.`,
    };
  }
  return {
    title: 'Connection failed',
    description: msg.length > 100 ? msg.slice(0, 100) + '...' : msg,
  };
}

/* ── Component ──────────────────────────────────────────────────────── */

export function ConnectWallet() {
  const [showModal, setShowModal] = React.useState(false);
  const [showDropdown, setShowDropdown] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [connectingWallet, setConnectingWallet] = React.useState<string | null>(null);

  const { address, isConnected, connector } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({ address });
  const { data: ensName } = useEnsName({ address });

  const shortAddress = address
    ? `${address.slice(0, 6)}...${address.slice(-4)}`
    : '';

  const handleConnect = (wallet: WalletOption) => {
    setConnectingWallet(wallet.id);

    // Find the best matching connector
    let targetConnector = connectors.find(c => wallet.connectorMatch(c.id));

    // Fallback: for zerion/okx, try injected if specific one not found
    if (!targetConnector && (wallet.id === 'zerion' || wallet.id === 'okx')) {
      targetConnector = connectors.find(c => c.id === 'injected');
    }

    if (!targetConnector) {
      toast.error(`${wallet.name} not detected`, {
        description: `Please install the ${wallet.name} browser extension and refresh the page.`,
      });
      setConnectingWallet(null);
      return;
    }

    connect(
      { connector: targetConnector },
      {
        onSuccess: () => {
          setShowModal(false);
          setConnectingWallet(null);
          toast.success(`Connected via ${wallet.name}!`);
        },
        onError: (error) => {
          setConnectingWallet(null);
          const { title, description } = getErrorMessage(error, wallet.name);
          toast.error(title, { description });
        },
      }
    );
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

  // ─── Connected State ─────────────────────────────────────────────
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
                  <button onClick={handleCopyAddress}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[#a1a1aa] hover:bg-[rgba(255,255,255,0.03)] hover:text-[#f4f4f5] transition-colors">
                    {copied ? <Check size={14} className="text-[#10b981]" /> : <Copy size={14} />}
                    <span>{copied ? 'Copied!' : 'Copy Address'}</span>
                  </button>
                  <a href={`https://etherscan.io/address/${address}`} target="_blank" rel="noopener noreferrer"
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[#a1a1aa] hover:bg-[rgba(255,255,255,0.03)] hover:text-[#f4f4f5] transition-colors">
                    <ExternalLink size={14} /><span>View on Etherscan</span>
                  </a>
                  <button onClick={handleDisconnect}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[#ef4444] hover:bg-[rgba(239,68,68,0.06)] transition-colors">
                    <LogOut size={14} /><span>Disconnect</span>
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // ─── Disconnected State ──────────────────────────────────────────
  return (
    <>
      <button onClick={() => setShowModal(true)}
        className="bg-gradient-to-r from-[#3b82f6] to-[#6366f1] hover:from-[#2563eb] hover:to-[#4f46e5] text-white px-4 py-1.5 rounded-full flex items-center gap-2 text-[0.8rem] font-bold shadow-lg shadow-blue-500/20 transition-all cursor-pointer">
        <Wallet size={14} /><span>Connect Wallet</span>
      </button>

      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 command-palette-overlay flex items-center justify-center"
            onClick={() => { setShowModal(false); setConnectingWallet(null); }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-[400px] bg-[#121214] border border-[#27272a] rounded-2xl shadow-2xl shadow-black/50 overflow-hidden"
              onClick={e => e.stopPropagation()}>

              <div className="flex items-center justify-between p-5 border-b border-[#27272a]">
                <div>
                  <h3 className="text-lg font-bold text-[#f4f4f5]">Connect Wallet</h3>
                  <p className="text-[0.7rem] text-[#52525b] mt-0.5">Select a wallet to connect to Singulaire</p>
                </div>
                <button onClick={() => { setShowModal(false); setConnectingWallet(null); }}
                  className="p-1.5 rounded-lg hover:bg-[rgba(255,255,255,0.05)] text-[#52525b] hover:text-[#a1a1aa] transition-colors">
                  <X size={18} />
                </button>
              </div>

              <div className="p-4 space-y-2">
                {WALLET_OPTIONS.map((wallet, i) => (
                  <motion.button
                    key={wallet.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => handleConnect(wallet)}
                    disabled={connectingWallet !== null}
                    className={cn(
                      "w-full flex items-center gap-4 p-4 rounded-xl border border-[#27272a] hover:border-[#3b82f6]/40 hover:bg-[rgba(59,130,246,0.04)] transition-all text-left group",
                      connectingWallet !== null && "opacity-50 cursor-not-allowed",
                      connectingWallet === wallet.id && "!opacity-100 !border-[#3b82f6]/60 !bg-[rgba(59,130,246,0.08)]"
                    )}>
                    <div className="w-10 h-10 rounded-xl bg-[#09090b] border border-[#27272a] flex items-center justify-center overflow-hidden group-hover:border-[#3b82f6]/30 transition-colors">
                      {wallet.logo}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-[#f4f4f5] group-hover:text-[#3b82f6] transition-colors">
                        {wallet.name}
                      </div>
                      <div className="text-[0.65rem] text-[#52525b]">{wallet.description}</div>
                    </div>
                    {connectingWallet === wallet.id ? (
                      <Loader2 size={16} className="animate-spin text-[#3b82f6]" />
                    ) : (
                      <ChevronDown size={16} className="text-[#27272a] -rotate-90 group-hover:text-[#3b82f6] transition-colors" />
                    )}
                  </motion.button>
                ))}
              </div>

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
