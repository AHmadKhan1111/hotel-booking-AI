
import React, { useState, useMemo } from 'react';
import type { Hotel } from '../types';
import MapHotelCard from './MapHotelCard';
import { MapPinIcon } from './icons/Icons';

interface MapViewProps {
  hotels: Hotel[];
  onSelectHotel: (hotel: Hotel) => void;
  favorites: string[];
  onToggleFavorite: (hotelId: string) => void;
}

const MapView: React.FC<MapViewProps> = ({ hotels, onSelectHotel, favorites, onToggleFavorite }) => {
  const [hoveredHotelId, setHoveredHotelId] = useState<string | null>(null);

  const bounds = useMemo(() => {
    if (hotels.length === 0) return null;
    const lats = hotels.map(h => h.location.lat);
    const lngs = hotels.map(h => h.location.lng);
    return {
      minLat: Math.min(...lats),
      maxLat: Math.max(...lats),
      minLng: Math.min(...lngs),
      maxLng: Math.max(...lngs),
    };
  }, [hotels]);

  const convertLatLngToPosition = (lat: number, lng: number) => {
    if (!bounds || hotels.length <= 1) return { top: '50%', left: '50%' };
    
    // Add padding to prevent markers on the exact edge
    const latRange = (bounds.maxLat - bounds.minLat) || 0.1;
    const lngRange = (bounds.maxLng - bounds.minLng) || 0.1;

    // Use a 10% padding
    const paddedLatRange = latRange * 1.2;
    const paddedLngRange = lngRange * 1.2;
    
    const latCenter = (bounds.maxLat + bounds.minLat) / 2;
    const lngCenter = (bounds.maxLng + bounds.minLng) / 2;

    const paddedMinLat = latCenter - paddedLatRange / 2;
    const paddedMinLng = lngCenter - paddedLngRange / 2;

    const topPercent = 100 - ((lat - paddedMinLat) / paddedLatRange) * 100;
    const leftPercent = ((lng - paddedMinLng) / paddedLngRange) * 100;
    
    // Clamp values to be safely within the map view
    const clampedTop = Math.max(2, Math.min(98, topPercent));
    const clampedLeft = Math.max(2, Math.min(98, leftPercent));

    return { top: `${clampedTop}%`, left: `${clampedLeft}%` };
  };

  return (
    <div className="flex flex-col md:flex-row h-[75vh] bg-white rounded-lg shadow-lg overflow-hidden border">
      {/* Map Section */}
      <div className="w-full md:w-3/5 h-1/2 md:h-full relative bg-gray-200">
        <img
            src={`https://source.unsplash.com/1600x900/?map,${hotels[0]?.city || 'world'}`}
            alt="Map background"
            className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/10"></div>
        {hotels.map(hotel => {
          const { top, left } = convertLatLngToPosition(hotel.location.lat, hotel.location.lng);
          const isHovered = hotel.id === hoveredHotelId;

          return (
            <div
              key={hotel.id}
              className="absolute transform -translate-x-1/2 -translate-y-full"
              style={{ top, left, zIndex: isHovered ? 10 : 1 }}
              onMouseEnter={() => setHoveredHotelId(hotel.id)}
              onMouseLeave={() => setHoveredHotelId(null)}
            >
              <button 
                onClick={() => onSelectHotel(hotel)}
                className={`flex items-center font-bold py-1 px-2 rounded-full shadow-lg transition-all duration-200 ${isHovered ? 'bg-teal-600 text-white scale-110' : 'bg-white text-gray-800'}`}
              >
                ${hotel.pricePerNight}
                <MapPinIcon className={`w-4 h-4 ml-1 ${isHovered ? 'text-white' : 'text-teal-500'}`} />
              </button>
            </div>
          );
        })}
      </div>

      {/* List Section */}
      <div className="w-full md:w-2/5 h-1/2 md:h-full overflow-y-auto bg-gray-50 border-l">
        <div className="p-4 space-y-3">
          {hotels.map(hotel => (
            <MapHotelCard
              key={hotel.id}
              hotel={hotel}
              onSelectHotel={onSelectHotel}
              isFavorited={favorites.includes(hotel.id)}
              onToggleFavorite={onToggleFavorite}
              onMouseEnter={() => setHoveredHotelId(hotel.id)}
              onMouseLeave={() => setHoveredHotelId(null)}
              isHovered={hotel.id === hoveredHotelId}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MapView;
