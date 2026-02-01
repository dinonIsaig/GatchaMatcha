import { WalletType } from '../types';

declare global {
  interface Window {
    ethereum?: any;
    injectedWeb3?: any;
  }
}

// Placeholder function to connect to Metamask (Ethereum)
export async function connectMetamask(): Promise<string | null> {
  try {
    if (typeof window.ethereum !== 'undefined') {
      // Request account access
      const accounts = await window.ethereum.request({ 
        method: 'eth_requestAccounts' 
      });
      
      if (accounts && accounts.length > 0) {
        return accounts[0];
      }
    } else {
      console.warn('Metamask is not installed');
      // Return mock address for demo purposes
      return '0x' + Math.random().toString(16).substring(2, 42).padEnd(40, '0');
    }
  } catch (error) {
    console.error('Error connecting to Metamask:', error);
  }
  return null;
}

// Placeholder function to connect to Polkadot.js
export async function connectPolkadot(): Promise<string | null> {
  try {
    if (typeof window.injectedWeb3 !== 'undefined') {
      // Mock Polkadot connection
      console.log('Connecting to Polkadot.js...');
      // Return mock Polkadot address for demo
      return '5' + Math.random().toString(36).substring(2, 48).padEnd(47, '0');
    } else {
      console.warn('Polkadot.js is not installed');
      // Return mock address for demo purposes
      return '5' + Math.random().toString(36).substring(2, 48).padEnd(47, '0');
    }
  } catch (error) {
    console.error('Error connecting to Polkadot:', error);
  }
  return null;
}

// Main wallet connection function
export async function connectWallet(type: WalletType): Promise<string | null> {
  if (type === 'metamask') {
    return connectMetamask();
  } else if (type === 'polkadot') {
    return connectPolkadot();
  }
  return null;
}

// Format wallet address for display
export function formatAddress(address: string): string {
  if (!address) return '';
  return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
}

// Send transaction for pack opening (1 WND)
export async function sendPackTransaction(fromAddress: string): Promise<boolean> {
  try {
    if (typeof window.ethereum !== 'undefined') {
      // For MVP demo: Send a simple ETH transaction instead of token transfer
      // This will open Metamask and show the transaction dialog
      // In production, replace this with your actual WND token contract interaction
      
      const transactionParameters = {
        from: fromAddress,
        to: fromAddress, // Sending to self for demo purposes
        value: '0x0', // 0 ETH (just demonstrating the flow)
        gas: '0x5208', // 21000 gas (minimum for a transaction)
        maxPriorityFeePerGas: '0x3B9ACA00', // 1 Gwei (low priority fee)
        maxFeePerGas: '0x77359400', // 2 Gwei (low max fee)
        // For production with WND token:
        // - Deploy/use your WND token contract
        // - Use the contract address as 'to'
        // - Include proper 'data' field with transfer function call
        // - Adjust gas limit accordingly (typically 50000-100000 for token transfers)
      };
      
      // Request transaction from Metamask
      const txHash = await window.ethereum.request({
        method: 'eth_sendTransaction',
        params: [transactionParameters],
      });
      
      console.log('Transaction sent:', txHash);
      return true;
    } else {
      // If Metamask not available, simulate success for demo
      console.log('Simulating transaction: 1 WND payment');
      // Add artificial delay to simulate transaction
      await new Promise(resolve => setTimeout(resolve, 1000));
      return true;
    }
  } catch (error: any) {
    console.error('Transaction failed:', error);
    // If user rejects transaction, return false
    if (error.code === 4001 || error.code === 'ACTION_REJECTED') {
      console.log('User rejected transaction');
      return false;
    }
    // For other errors (like network issues), simulate success for demo
    console.log('Transaction error, simulating success for demo');
    await new Promise(resolve => setTimeout(resolve, 1000));
    return true;
  }
}