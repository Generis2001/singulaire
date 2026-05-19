import { http, createConfig } from 'wagmi';
import { mainnet, sepolia } from 'wagmi/chains';
import { injected, walletConnect } from 'wagmi/connectors';

// WalletConnect Project ID — get yours at https://cloud.walletconnect.com
// This is a placeholder; replace with your own for production
const WALLETCONNECT_PROJECT_ID = '2a5a2f2b8b5e4a8e9b0d1c2e3f4a5b6c';

// Supported wallets via injected providers:
// MetaMask, Zerion, OKX Web3, Rabby, Coinbase, Brave, etc.
export const wagmiConfig = createConfig({
  chains: [mainnet, sepolia],
  connectors: [
    injected({
      shimDisconnect: true,
    }),
    walletConnect({
      projectId: WALLETCONNECT_PROJECT_ID,
      metadata: {
        name: 'Singulaire',
        description: 'Decentralized AI Model Marketplace on GenLayer',
        url: 'https://singulaire.dev',
        icons: [],
      },
      showQrModal: true,
    }),
  ],
  transports: {
    [mainnet.id]: http(),
    [sepolia.id]: http(),
  },
});

// Wallet metadata for the connect modal UI
export interface WalletOption {
  id: string;
  name: string;
  icon: string; // emoji or SVG
  description: string;
  connectorId?: string;
}

export const WALLET_OPTIONS: WalletOption[] = [
  {
    id: 'metamask',
    name: 'MetaMask',
    icon: '🦊',
    description: 'Popular browser extension wallet',
  },
  {
    id: 'zerion',
    name: 'Zerion',
    icon: '⚡',
    description: 'DeFi portfolio & wallet',
  },
  {
    id: 'okx',
    name: 'OKX Wallet',
    icon: '🔵',
    description: 'Multi-chain Web3 wallet',
  },
  {
    id: 'walletconnect',
    name: 'WalletConnect',
    icon: '🔗',
    description: 'Scan QR with any mobile wallet',
    connectorId: 'walletConnect',
  },
];
