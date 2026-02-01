import { Card } from '../types';
import { getRarityColor, getRarityBadgeColor } from '../utils/gacha';

interface MyCardsProps {
  cards: Card[];
}

export function MyCards({ cards }: MyCardsProps) {
  if (cards.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🎴</div>
        <p className="text-gray-500 text-lg">No cards yet. Open a pack to get started!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {cards.map((card, index) => (
        <div 
          key={`${card.id}-${index}`}
          className={`relative rounded-lg overflow-hidden border-2 shadow-lg hover:scale-105 transition-transform ${getRarityColor(card.rarity)}`}
        >
          <div className="aspect-[3/4] relative">
            <img 
              src={card.image} 
              alt={card.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            <div className="absolute top-2 right-2">
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${getRarityBadgeColor(card.rarity)}`}>
                {card.rarity}
              </span>
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 p-2 text-white">
              <h4 className="text-sm font-bold drop-shadow-lg line-clamp-2">{card.name}</h4>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
