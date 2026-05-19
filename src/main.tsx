import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { wagmiConfig } from './lib/wagmi';
import App from './App.tsx';
import './index.css';

const queryClient = new QueryClient();

// Polyfills and defensive guards for common Web3/extension conflicts
if (typeof window !== 'undefined') {
  // Ensure global is defined for some libraries
  (window as any).global = window;

  // Defensive guard for Object.defineProperty to handle "Cannot redefine property" errors
  // from conflicting extensions like Zerion or MetaMask in the preview environment.
  const originalDefineProperty = Object.defineProperty;
  Object.defineProperty = function(obj: any, prop: string, descriptor: PropertyDescriptor) {
    try {
      return originalDefineProperty(obj, prop, descriptor);
    } catch (e: any) {
      // If it's a "Cannot redefine property" or "Invalid property descriptor" error, log it and ignore
      if (e.message?.includes('redefine property') || e.message?.includes('descriptor')) {
        console.warn(`[GenLayer Compat] Suppressed object property conflict: ${prop}`);
        return obj;
      }
      throw e;
    }
  };

  // Defensive guard for window.ethereum to prevent "Cannot set property ethereum" errors
  // when libraries try to inject a proxy but the browser/extension has already set it.
  try {
    const existingEthereum = (window as any).ethereum;
    if (existingEthereum && !Object.getOwnPropertyDescriptor(window, 'ethereum')?.writable) {
      console.log('[GenLayer Compat] Wrapping existing ethereum provider');
      // No-op if it's not writable, or we could attempt to shim if needed.
    }
  } catch (e) {
    console.warn('[GenLayer Compat] Error checking window.ethereum', e);
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </WagmiProvider>
  </StrictMode>,
);
