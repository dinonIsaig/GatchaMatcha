import { WalletType } from '../types';
import { formatAddress } from '../utils/wallet';

interface HeaderProps {
  connectedAddress: string | null;
  onConnect: (type: WalletType) => void;
  onDisconnect: () => void;
}

export function Header({ connectedAddress, onConnect, onDisconnect }: HeaderProps) {
  return (
    // Changed background to the specific green hex code
    <header className="bg-[#216c0f] text-white py-6 px-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">GachaMatcha</h1>
          {/* Changed text-purple-100 to text-green-100 to match the new background */}
          <p className="text-green-100 text-sm mt-1">Open packs and collect rare cards!</p>
        </div>
        
        <div className="flex gap-3">
          {connectedAddress ? (
            <div className="flex items-center gap-3">
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/30">
                {/* Changed text-purple-100 to text-green-100 */}
                <div className="text-xs text-green-100 mb-1">Connected</div>
                <div className="font-mono text-sm">{formatAddress(connectedAddress)}</div>
              </div>
              <button
                onClick={onDisconnect}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition-colors"
              >
                Disconnect
              </button>
            </div>
          ) : (
            <>
              <button
                onClick={() => onConnect('metamask')}
                className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105 shadow-lg"
              >
                Connect Metamask
              </button>
              <button
                onClick={() => onConnect('polkadot')}
                className="bg-pink-500 hover:bg-pink-600 px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105 shadow-lg"
              >
                Connect Polkadot.js
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}