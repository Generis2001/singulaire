import { http, createConfig } from 'wagmi';
import { mainnet, sepolia } from 'wagmi/chains';
import { injected, metaMask, walletConnect } from 'wagmi/connectors';

// WalletConnect Project ID — get yours at https://cloud.walletconnect.com
const WALLETCONNECT_PROJECT_ID = '2a5a2f2b8b5e4a8e9b0d1c2e3f4a5b6c';

export const wagmiConfig = createConfig({
  chains: [mainnet, sepolia],
  connectors: [
    metaMask({
      dapp: {
        name: 'Singulaire',
        url: 'https://singulaire.vercel.app',
      },
    }),
    injected({
      shimDisconnect: true,
    }),
    walletConnect({
      projectId: WALLETCONNECT_PROJECT_ID,
      metadata: {
        name: 'Singulaire',
        description: 'Decentralized AI Model Marketplace on GenLayer',
        url: 'https://singulaire.vercel.app',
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
