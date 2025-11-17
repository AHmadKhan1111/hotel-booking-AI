
import React from 'react';
import type { Hotel } from '../types';
import HotelCard from './HotelCard';
import { FireIcon } from './icons/Icons';

interface FeaturedHotelsPageProps {
  hotels: Hotel[];
  isLoading: boolean;
  error: string | null;
  onSelectHotel: (hotel: Hotel) => void;
  favorites: string[];
  onToggleFavorite: (hotelId: string) => void;
  bookedHotelIds: Set<string>;
}

const FeaturedHotelsPage: React.FC<FeaturedHotelsPageProps> = ({ hotels, isLoading, error, onSelectHotel, favorites, onToggleFavorite, bookedHotelIds }) => {
  return (
    <div className="container mx-auto px-4 py-8 sm:py-16">
      <div className="flex items-center mb-8 justify-center">
        <FireIcon className="w-10 h-10 text-orange-500" />
        <h1 className="ml-4 text-4xl font-bold text-gray-800 text-center">Featured Stays & Recommendations</h1>
      </div>
      
      {isLoading ? (
        <div className="text-center py-10">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-teal-500 mx-auto"></div>
          <p className="mt-3 text-gray-600">Loading recommendations...</p>
        </div>
      ) : error ? (
        <p className="text-center text-red-500 bg-red-100 p-4 rounded-lg">{error}</p>
      ) : hotels && hotels.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {hotels.map((hotel) => (
            <HotelCard 
              key={hotel.id} 
              hotel={hotel} 
              onSelectHotel={onSelectHotel}
              isFavorited={favorites.includes(hotel.id)}
              onToggleFavorite={onToggleFavorite}
              isBooked={bookedHotelIds.has(hotel.id)}
            />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600">No featured hotels available at the moment.</p>
      )}
    </div>
  );
};

export default FeaturedHotelsPage;
