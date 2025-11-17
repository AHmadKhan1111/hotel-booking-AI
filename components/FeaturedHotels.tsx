
import React from 'react';
import type { Hotel } from '../types';
import HotelCard from './HotelCard';
import HotelCardSkeleton from './HotelCardSkeleton';
import { FireIcon } from './icons/Icons';

interface FeaturedHotelsProps {
  hotels: Hotel[];
  isLoading: boolean;
  onSelectHotel: (hotel: Hotel) => void;
  favorites: string[];
  onToggleFavorite: (hotelId: string) => void;
  bookedHotelIds: Set<string>;
}

const FeaturedHotels: React.FC<FeaturedHotelsProps> = ({ hotels, isLoading, onSelectHotel, favorites, onToggleFavorite, bookedHotelIds }) => {
  if (!isLoading && (!hotels || hotels.length === 0)) {
    return null;
  }

  return (
    <div className="py-8">
      <div className="flex items-center mb-6">
        <FireIcon className="w-8 h-8 text-orange-500" />
        <h2 className="ml-3 text-3xl font-bold text-gray-800">
            {isLoading ? "Loading Recommendations..." : "Featured Stays & Recommendations"}
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {isLoading ? (
            Array.from({ length: 4 }).map((_, index) => <HotelCardSkeleton key={index} />)
        ) : (
            hotels.map((hotel) => (
                <HotelCard 
                    key={hotel.id} 
                    hotel={hotel} 
                    onSelectHotel={onSelectHotel}
                    variant="featured"
                    isFavorited={favorites.includes(hotel.id)}
                    onToggleFavorite={onToggleFavorite}
                    isBooked={bookedHotelIds.has(hotel.id)}
                />
            ))
        )}
      </div>
    </div>
  );
};

export default FeaturedHotels;
