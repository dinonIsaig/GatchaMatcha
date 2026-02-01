import { Card, Pack, Rarity } from '../types';

// Define rarity weights (higher = more common)
const rarityWeights: Record<Rarity, number> = {
  'Common': 50,
  'Rare': 30,
  'Epic': 15,
  'Legendary': 5
};

// Function to randomly select a card based on rarity weights
export function openPack(pack: Pack): Card {
  // Calculate total weight
  const totalWeight = Object.values(rarityWeights).reduce((sum, weight) => sum + weight, 0);
  
  // Generate random number
  const random = Math.random() * totalWeight;
  
  // Determine rarity based on random number
  let cumulativeWeight = 0;
  let selectedRarity: Rarity = 'Common';
  
  for (const [rarity, weight] of Object.entries(rarityWeights)) {
    cumulativeWeight += weight;
    if (random <= cumulativeWeight) {
      selectedRarity = rarity as Rarity;
      break;
    }
  }
  
  // Filter cards by selected rarity
  const cardsOfRarity = pack.cards.filter(card => card.rarity === selectedRarity);
  
  // If no cards of that rarity, fall back to any card
  if (cardsOfRarity.length === 0) {
    return pack.cards[Math.floor(Math.random() * pack.cards.length)];
  }
  
  // Randomly select a card from the filtered list
  return cardsOfRarity[Math.floor(Math.random() * cardsOfRarity.length)];
}

// Get rarity color for styling
export function getRarityColor(rarity: Rarity): string {
  switch (rarity) {
    case 'Legendary':
      return 'border-yellow-400 shadow-yellow-400/50';
    case 'Epic':
      return 'border-purple-500 shadow-purple-500/50';
    case 'Rare':
      return 'border-blue-500 shadow-blue-500/50';
    case 'Common':
      return 'border-gray-400 shadow-gray-400/50';
    default:
      return 'border-gray-400';
  }
}

// Get rarity badge color
export function getRarityBadgeColor(rarity: Rarity): string {
  switch (rarity) {
    case 'Legendary':
      return 'bg-yellow-400 text-yellow-950';
    case 'Epic':
      return 'bg-purple-500 text-white';
    case 'Rare':
      return 'bg-blue-500 text-white';
    case 'Common':
      return 'bg-gray-400 text-gray-900';
    default:
      return 'bg-gray-400 text-gray-900';
  }
}
