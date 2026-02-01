import { useState } from 'react';
import { Header } from './components/Header';
import { PackCard } from './components/PackCard';
import { CardDisplay } from './components/CardDisplay';
import { LoadingAnimation } from './components/LoadingAnimation';
import { MyCards } from './components/MyCards';
import { packs } from './data/packs';
import { connectWallet, sendPackTransaction } from './utils/wallet';
import { openPack as openPackUtil } from './utils/gacha';
import { Card, Pack, WalletType } from './types';

export default function App() {
  const [connectedAddress, setConnectedAddress] = useState<string | null>(null);
  const [selectedPack, setSelectedPack] = useState<Pack | null>(null);
  const [currentCard, setCurrentCard] = useState<Card | null>(null);
  const [myCards, setMyCards] = useState<Card[]>([]);
  const [isOpening, setIsOpening] = useState(false);
  const [showMyCards, setShowMyCards] = useState(false);

  const handleConnectWallet = async (type: WalletType) => {
    const address = await connectWallet(type);
    if (address) {
      setConnectedAddress(address);
    }
  };

  const handleDisconnect = () => {
    setConnectedAddress(null);
  };

  const handleOpenPack = async () => {
    if (!selectedPack || !connectedAddress) return;
    
    setIsOpening(true);
    setCurrentCard(null);
    
    try {
      // First, send the transaction (1 WND payment)
      const txSuccess = await sendPackTransaction(connectedAddress);
      
      if (!txSuccess) {
        // Transaction failed or was rejected
        setIsOpening(false);
        alert('Transaction failed or was cancelled. Please try again.');
        return;
      }
      
      // Simulate loading for 1.5 seconds after transaction
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const newCard = openPackUtil(selectedPack);
      setCurrentCard(newCard);
      setMyCards(prev => [...prev, newCard]);
    } catch (error) {
      console.error('Error opening pack:', error);
      alert('Failed to open pack. Please try again.');
    } finally {
      setIsOpening(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <Header 
        connectedAddress={connectedAddress}
        onConnect={handleConnectWallet}
        onDisconnect={handleDisconnect}
      />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Pack Selection Section */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Choose Your Pack</h2>
            <p className="text-gray-600">Select a pack to open and discover amazing cards!</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {packs.map((pack) => (
              <PackCard
                key={pack.id}
                pack={pack}
                isSelected={selectedPack?.id === pack.id}
                onSelect={() => setSelectedPack(pack)}
              />
            ))}
          </div>
        </section>

        {/* Open Pack Button */}
        {selectedPack && (
          <section className="text-center mb-12">
            <button
              onClick={handleOpenPack}
              disabled={isOpening || !connectedAddress}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-500 text-white px-12 py-4 rounded-full text-xl font-bold shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed"
            >
              {isOpening ? 'Opening...' : `Open ${selectedPack.name} - 1 WND`}
            </button>
            {!connectedAddress && (
              <p className="text-sm text-gray-600 mt-3">Connect your wallet to open packs</p>
            )}
          </section>
        )}

        {/* Loading Animation */}
        {isOpening && (
          <section className="mb-12">
            <LoadingAnimation />
          </section>
        )}

        {/* Card Display */}
        {currentCard && !isOpening && (
          <section className="mb-12">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">You Got:</h2>
            </div>
            <div className="max-w-sm mx-auto">
              <CardDisplay card={currentCard} isNew={true} />
            </div>
          </section>
        )}

        {/* My Cards Section Toggle */}
        <section className="mb-8">
          <div className="text-center">
            <button
              onClick={() => setShowMyCards(!showMyCards)}
              className="bg-white hover:bg-gray-50 text-gray-800 px-6 py-3 rounded-lg font-semibold shadow-md border border-gray-200 transition-colors inline-flex items-center gap-2"
            >
              <span>My Collection</span>
              <span className="bg-purple-600 text-white rounded-full px-2 py-0.5 text-sm">
                {myCards.length}
              </span>
              <span className={`transform transition-transform ${showMyCards ? 'rotate-180' : ''}`}>
                ▼
              </span>
            </button>
          </div>
        </section>

        {/* My Cards Gallery */}
        {showMyCards && (
          <section className="mb-12">
            <div className="bg-white rounded-xl shadow-xl p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                My Cards Collection
              </h2>
              <MyCards cards={myCards} />
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-600 text-sm">
          <p>NFT Gacha - Collect, Trade, and Battle!</p>
          <p className="mt-1 text-xs text-gray-500">
            RRRRR 2026 will return in doomsday.
          </p>
        </div>
      </footer>
    </div>
  );
}