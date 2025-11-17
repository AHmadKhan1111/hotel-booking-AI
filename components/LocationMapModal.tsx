import React from 'react';
import type { Hotel } from '../types';
import { XMarkIcon, MapPinIcon } from './icons/Icons';

interface LocationMapModalProps {
  hotel: Hotel;
  onClose: () => void;
}

const LocationMapModal: React.FC<LocationMapModalProps> = ({ hotel, onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[60] p-4" 
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg shadow-2xl w-full max-w-2xl relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b">
            <h2 className="text-xl font-bold text-gray-900">{hotel.name} Location</h2>
            <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition">
                <XMarkIcon className="w-6 h-6" />
            </button>
        </div>
        
        <div className="relative w-full h-96 bg-gray-200">
            <img 
                // Using a consistent seed based on coordinates for a unique but stable map-like image
                src={`https://picsum.photos/seed/${hotel.location.lat},${hotel.location.lng}/800/600`} 
                alt={`Map showing location of ${hotel.name}`} 
                className="w-full h-full object-cover"
            />
            {/* You can add a subtle overlay if the map image is too bright */}
            <div className="absolute inset-0 bg-black/10"></div>
            
            {/* Map Marker */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-red-500">
                <MapPinIcon className="w-12 h-12 drop-shadow-lg" />
            </div>
        </div>
      </div>
    </div>
  );
};

export default LocationMapModal;