import { Pack } from '../types';

export const packs: Pack[] = [
  {
    id: 'naruto-pack',
    name: 'Naruto Pack',
    theme: 'Naruto Shippuden',
    image: 'images/naruto.png',
    cards: [
      {
        id: 'naruto-1',
        name: 'Naruto Baryon Mode',
        rarity: 'Legendary',
        image: 'images/baryon.png',
        packType: 'naruto-pack'
      },
      {
        id: 'naruto-2',
        name: 'Jinchūriki Mode',
        rarity: 'Epic',
        image: 'images/jinchuriki.png',
        packType: 'naruto-pack'
      },
      {
        id: 'naruto-3',
        name: 'Nine-Tails',
        rarity: 'Legendary',
        image: 'images/nine-tails.png',
        packType: 'naruto-pack'
      },
      {
        id: 'naruto-4',
        name: 'Leaf Village',
        rarity: 'Rare',
        image: 'images/leaf-village.png',
        packType: 'naruto-pack'
      },
      {
        id: 'naruto-5',
        name: 'Naruto in Training',
        rarity: 'Common',
        image: 'images/naruto-student.png',
        packType: 'naruto-pack'
      }
    ]
  },
  {
    id: 'onepiece-pack',
    name: 'One Piece Pack',
    theme: 'Pirate Legends',
    image: 'images/one-piece.png',
    cards: [
      {
        id: 'onepiece-1',
        name: 'Sun God Nika',
        rarity: 'Legendary',
        image: 'images/sun-god-nika.png',
        packType: 'onepiece-pack'
      },
      {
        id: 'onepiece-2',
        name: 'Three Sword Style',
        rarity: 'Epic',
        image: 'images/three-sword.png',
        packType: 'onepiece-pack'
      },
      {
        id: 'onepiece-3',
        name: 'Whitebeard',
        rarity: 'Legendary',
        image: 'images/whitebeard.png',
        packType: 'onepiece-pack'
      },
      {
        id: 'onepiece-4',
        name: 'Grand Line Navigator',
        rarity: 'Rare',
        image: 'images/nami.png',
        packType: 'onepiece-pack'
      },
      {
        id: 'onepiece-5',
        name: 'Arlong',
        rarity: 'Common',
        image: 'images/arlong.png',
        packType: 'onepiece-pack'
      }
    ]
  },
  {
    id: 'bleach-pack',
    name: 'Bleach Pack',
    theme: 'Soul Reapers',
    image: 'images/bleach.png',
    cards: [
      {
        id: 'bleach-1',
        name: 'Ichigo Kurosaki',
        rarity: 'Legendary',
        image: 'images/ichigo.png',
        packType: 'bleach-pack'
      },
      {
        id: 'bleach-2',
        name: 'Hollow Transformation',
        rarity: 'Epic',
        image: 'image/hollow-form.png',
        packType: 'bleach-pack'
      },
      {
        id: 'bleach-3',
        name: 'Ywach The Almighty',
        rarity: 'Epic',
        image: 'images/yhwach.png',
        packType: 'bleach-pack'
      },
      {
        id: 'bleach-4',
        name: 'Rukia Kuchiki',
        rarity: 'Rare',
        image: 'images/rukia.png',
        packType: 'bleach-pack'
      },
      {
        id: 'bleach-5',
        name: 'Menos',
        rarity: 'Common',
        image: 'images/menos',
        packType: 'bleach-pack'
      }
    ]
  }
];