import React from 'react';
import type { Hotel } from '../types';
// FIX: Add HeartIcon and CheckBadgeIcon imports for new features.
import { StarIcon, MapPinIcon, ChatBubbleLeftRightIcon, HeartIcon, CheckBadgeIcon } from './icons/Icons';

// FIX: Added optional props for favorite and booked status.
interface HotelCardProps {
  hotel: Hotel;
  onSelectHotel: (hotel: Hotel) => void;
  variant?: 'default' | 'featured';
  isFavorited?: boolean;
  onToggleFavorite?: (hotelId: string) => void;
  isBooked?: boolean;
}

const HotelCard: React.FC<HotelCardProps> = ({ hotel, onSelectHotel, variant = 'default', isFavorited, onToggleFavorite, isBooked }) => {
  
  // FIX: Added handler for favorite button click.
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click event
    if (onToggleFavorite) {
      onToggleFavorite(hotel.id);
    }
  };

  return (
    <div 
      className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col cursor-pointer"
      onClick={() => onSelectHotel(hotel)}
    >
      <div className="relative">
        <img className="w-full h-48 object-cover" src={hotel.imageUrl} alt={hotel.name} />
        
        {/* FIX: Added favorite button */}
        {onToggleFavorite && (
          <button
            onClick={handleFavoriteClick}
            aria-label={isFavorited ? "Unfavorite this hotel" : "Favorite this hotel"}
            className="absolute top-2 left-2 bg-white/70 backdrop-blur-sm p-1.5 rounded-full text-gray-600 hover:text-red-500 hover:bg-white transition-colors z-10"
          >
            <HeartIcon className={`w-5 h-5 ${isFavorited ? 'fill-red-500 text-red-500' : 'fill-none'}`} />
          </button>
        )}
        
        <div className="absolute top-2 right-2 bg-teal-600 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center">
            <StarIcon className="w-4 h-4 mr-1" />
            {hotel.rating.toFixed(1)}
        </div>

        {/* FIX: Added 'Booked' badge */}
        {isBooked && (
          <div className="absolute bottom-2 left-2 bg-blue-600 text-white px-2 py-1 rounded-md text-xs font-bold flex items-center">
            <CheckBadgeIcon className="w-4 h-4 mr-1" />
            Booked
          </div>
        )}

      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900 truncate">{hotel.name}</h3>
        <div className="flex items-center text-sm text-gray-500 mt-1">
            <MapPinIcon className="w-4 h-4 mr-1" />
            <span>{hotel.city}</span>
        </div>
        <p className="text-xs text-gray-500 mt-2 line-clamp-2">
            {hotel.amenities.join(', ')}
        </p>

        {hotel.reviews && hotel.reviews.length > 0 && (
            <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="flex items-start text-xs text-gray-600">
                    <ChatBubbleLeftRightIcon className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5 text-gray-400" />
                    <p className="italic line-clamp-2">
                        "{hotel.reviews[0].comment}"
                    </p>
                </div>
            </div>
        )}
        
        <div className="mt-auto pt-4 border-t border-gray-200 flex items-center justify-between">
           <div>
             <span className="text-xl font-bold text-gray-900">${hotel.pricePerNight}</span>
            <span className="text-sm text-gray-500">/night</span>
           </div>
            <button 
                className={`px-4 py-2 rounded-md font-semibold text-sm transition duration-150 ease-in-out ${
                    variant === 'featured' 
                        ? 'bg-teal-600 text-white hover:bg-teal-700' 
                        : 'bg-teal-100 text-teal-700 hover:bg-teal-200'
                }`}
            >
                {variant === 'featured' ? 'Book Now' : 'View Details'}
            </button>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
