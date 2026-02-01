import { Pack } from '../types';

interface PackCardProps {
  pack: Pack;
  isSelected: boolean;
  onSelect: () => void;
}

export function PackCard({ pack, isSelected, onSelect }: PackCardProps) {
  return (
    <button
      onClick={onSelect}
      className={`relative overflow-hidden rounded-xl transition-all duration-300 transform hover:scale-105 ${
        isSelected 
          ? 'ring-4 ring-pink-500 shadow-2xl shadow-pink-500/50 scale-105' 
          : 'hover:shadow-xl'
      }`}
    >
      <div className="aspect-[3/4] relative">
        <img 
          src={pack.image} 
          alt={pack.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="text-xl font-bold mb-1">{pack.name}</h3>
          <p className="text-sm text-gray-200">{pack.theme}</p>
        </div>
        
        {isSelected && (
          <div className="absolute top-3 right-3 bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Selected
          </div>
        )}
      </div>
    </button>
  );
}
