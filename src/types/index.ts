export type Rarity = 'Common' | 'Rare' | 'Epic' | 'Legendary';

export interface Card {
  id: string;
  name: string;
  rarity: Rarity;
  image: string;
  packType: string;
}

export interface Pack {
  id: string;
  name: string;
  theme: string;
  image: string;
  cards: Card[];
}

export type WalletType = 'metamask' | 'polkadot' | null;
