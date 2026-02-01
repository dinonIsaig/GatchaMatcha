import { Card } from '../types';
import { getRarityColor, getRarityBadgeColor } from '../utils/gacha';
import { motion } from 'motion/react';

interface CardDisplayProps {
  card: Card;
  isNew?: boolean;
}

export function CardDisplay({ card, isNew = false }: CardDisplayProps) {
  return (
    <motion.div
      initial={isNew ? { scale: 0.8, opacity: 0, rotateY: -180 } : false}
      animate={{ scale: 1, opacity: 1, rotateY: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full"
    >
      <div className={`relative rounded-xl overflow-hidden border-4 shadow-2xl ${getRarityColor(card.rarity)}`}>
        <div className="aspect-[3/4] relative">
          <img 
            src={card.image} 
            alt={card.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          
          <div className="absolute top-3 right-3">
            <span className={`px-3 py-1 rounded-full text-sm font-bold ${getRarityBadgeColor(card.rarity)}`}>
              {card.rarity}
            </span>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <h3 className="text-2xl font-bold drop-shadow-lg">{card.name}</h3>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
