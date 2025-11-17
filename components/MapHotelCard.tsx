import React from 'react';
import type { Hotel } from '../types';
import { StarIcon, HeartIcon } from './icons/Icons';

interface MapHotelCardProps {
  hotel: Hotel;
  isFavorited: boolean;
  isHovered: boolean;
  onSelectHotel: (hotel: Hotel) => void;
  onToggleFavorite: (hotelId: string) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const MapHotelCard: React.FC<MapHotelCardProps> = ({ hotel, isFavorited, isHovered, onSelectHotel, onToggleFavorite, onMouseEnter, onMouseLeave }) => {
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(hotel.id);
  };

  return (
    <div
      className={`flex bg-white rounded-lg shadow-sm overflow-hidden transition-all duration-200 cursor-pointer border-2 ${isHovered ? 'border-teal-500 shadow-md' : 'border-transparent'}`}
      onClick={() => onSelectHotel(hotel)}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <img className="w-24 h-full object-cover flex-shrink-0" src={hotel.imageUrl} alt={hotel.name} />
      <div className="p-3 flex flex-col justify-between w-full">
        <div>
          <div className="flex justify-between items-start">
            <h3 className="text-sm font-bold text-gray-900 line-clamp-2 leading-tight">{hotel.name}</h3>
            <button
              onClick={handleFavoriteClick}
              aria-label={isFavorited ? "Unfavorite this hotel" : "Favorite this hotel"}
              className="text-gray-400 hover:text-red-500 transition-colors p-1 -mr-1 -mt-1"
            >
              <HeartIcon className={`w-5 h-5 ${isFavorited ? 'fill-red-500 text-red-500' : 'fill-none'}`} />
            </button>
          </div>
          <div className="flex items-center text-xs text-gray-500 mt-1">
            <StarIcon className="w-3 h-3 mr-1 text-yellow-500" />
            <span>{hotel.rating.toFixed(1)}</span>
            <span className="mx-1">•</span>
            <span>{hotel.reviews.length} reviews</span>
          </div>
        </div>
        <div className="text-right mt-2">
          <span className="text-base font-bold text-gray-900">${hotel.pricePerNight}</span>
          <span className="text-xs text-gray-500">/night</span>
        </div>
      </div>
    </div>
  );
};

export default MapHotelCard;