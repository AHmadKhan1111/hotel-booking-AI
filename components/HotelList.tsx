
import React, { useState, useMemo, useEffect } from 'react';
import type { Hotel } from '../types';
import HotelCard from './HotelCard';
import HotelCardSkeleton from './HotelCardSkeleton';
import MapView from './MapView';
import { ListBulletIcon, MapIcon, MagnifyingGlassIcon, AdjustmentsHorizontalIcon, StarIcon, ChevronDownIcon } from './icons/Icons';

interface HotelListProps {
  hotels: Hotel[];
  isLoading: boolean;
  onSelectHotel: (hotel: Hotel) => void;
  favorites: string[];
  onToggleFavorite: (hotelId: string) => void;
  bookedHotelIds: Set<string>;
}

type ViewType = 'list' | 'map';

const HotelList: React.FC<HotelListProps> = ({ hotels, isLoading, onSelectHotel, favorites, onToggleFavorite, bookedHotelIds }) => {
  const [sortBy, setSortBy] = useState('default');
  const [view, setView] = useState<ViewType>('list');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [showAllAmenities, setShowAllAmenities] = useState(false);

  // Filter states
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [selectedAmenities, setSelectedAmenities] = useState<Set<string>>(new Set());

  // Derive filter options from hotel data
  const { allAmenities, minPrice, maxPrice } = useMemo(() => {
    if (isLoading || hotels.length === 0) {
      return { allAmenities: [], minPrice: 0, maxPrice: 1000 };
    }
    const amenities = new Set<string>();
    let min = Infinity;
    let max = -Infinity;
    hotels.forEach(hotel => {
      hotel.amenities.forEach(a => amenities.add(a));
      if (hotel.pricePerNight < min) min = hotel.pricePerNight;
      if (hotel.pricePerNight > max) max = hotel.pricePerNight;
    });
    return {
      allAmenities: Array.from(amenities).sort(),
      minPrice: Math.floor(min),
      maxPrice: Math.ceil(max)
    };
  }, [hotels, isLoading]);

  // Reset filters when a new search is performed (hotels array changes)
  useEffect(() => {
    setPriceRange({ min: '', max: '' });
    setSelectedRating(0);
    setSelectedAmenities(new Set());
  }, [hotels]);


  const handleAmenityChange = (amenity: string) => {
    setSelectedAmenities(prev => {
      const newSet = new Set(prev);
      if (newSet.has(amenity)) {
        newSet.delete(amenity);
      } else {
        newSet.add(amenity);
      }
      return newSet;
    });
  };

  const handleClearFilters = () => {
    setPriceRange({ min: '', max: '' });
    setSelectedRating(0);
    setSelectedAmenities(new Set());
  };

  const filteredHotels = useMemo(() => {
    if (isLoading) return [];
    return hotels.filter(hotel => {
      // Rating filter
      if (selectedRating > 0 && hotel.rating < selectedRating) {
        return false;
      }
      // Price filter
      const min = priceRange.min === '' ? -Infinity : Number(priceRange.min);
      const max = priceRange.max === '' ? Infinity : Number(priceRange.max);
      if (hotel.pricePerNight < min || hotel.pricePerNight > max) {
        return false;
      }
      // Amenity filter
      if (selectedAmenities.size > 0) {
        for (const amenity of selectedAmenities) {
          if (!hotel.amenities.includes(amenity)) {
            return false;
          }
        }
      }
      return true;
    });
  }, [hotels, selectedRating, priceRange, selectedAmenities, isLoading]);


  const sortedAndFilteredHotels = useMemo(() => {
    const sortableHotels = [...filteredHotels];
    switch (sortBy) {
      case 'price_asc':
        return sortableHotels.sort((a, b) => a.pricePerNight - b.pricePerNight);
      case 'price_desc':
        return sortableHotels.sort((a, b) => b.pricePerNight - a.pricePerNight);
      case 'rating_desc':
        return sortableHotels.sort((a, b) => b.rating - a.rating);
      default:
        return sortableHotels;
    }
  }, [filteredHotels, sortBy]);

  const renderSkeletons = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {Array.from({ length: 8 }).map((_, index) => (
            <HotelCardSkeleton key={index} />
        ))}
    </div>
  );

  const amenitiesToShow = showAllAmenities ? allAmenities : allAmenities.slice(0, 6);

  return (
    <div>
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <h2 className="text-2xl font-bold text-gray-800">
                {isLoading ? "Searching for Hotels..." : `${sortedAndFilteredHotels.length} Hotels Found`}
            </h2>
            <div className="flex items-center space-x-2 sm:space-x-4">
                <button
                    onClick={() => setIsFilterOpen(!isFilterOpen)}
                    className="flex items-center px-4 py-2 border rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                >
                    <AdjustmentsHorizontalIcon className="w-5 h-5 mr-2" />
                    Filters
                </button>
                <div className="flex items-center">
                    <label htmlFor="sort-hotels" className="mr-2 text-sm font-medium text-gray-700 whitespace-nowrap">Sort by:</label>
                    <select
                        id="sort-hotels"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 text-sm"
                        disabled={isLoading}
                    >
                        <option value="default">Recommended</option>
                        <option value="price_asc">Price: Low to High</option>
                        <option value="price_desc">Price: High to Low</option>
                        <option value="rating_desc">Rating: High to Low</option>
                    </select>
                </div>
                <div className="flex items-center bg-gray-200 rounded-lg p-1">
                    <button
                        onClick={() => setView('list')}
                        aria-label="List view"
                        className={`p-2 rounded-md transition-colors ${view === 'list' ? 'bg-white shadow' : 'text-gray-500 hover:bg-gray-300'}`}
                        disabled={isLoading}
                    >
                        <ListBulletIcon className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => setView('map')}
                        aria-label="Map view"
                        className={`p-2 rounded-md transition-colors ${view === 'map' ? 'bg-white shadow' : 'text-gray-500 hover:bg-gray-300'}`}
                        disabled={isLoading}
                    >
                        <MapIcon className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
      </div>
      
      {isFilterOpen && (
        <div className="bg-gray-50 p-4 rounded-lg mb-6 border">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Price Range Filter */}
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Price Range ($/night)</h4>
              <div className="flex items-center space-x-2">
                <input type="number" placeholder={`Min (${minPrice})`} value={priceRange.min} onChange={e => setPriceRange(p => ({...p, min: e.target.value}))} className="w-full border-gray-300 rounded-md shadow-sm text-sm" />
                <span>-</span>
                <input type="number" placeholder={`Max (${maxPrice})`} value={priceRange.max} onChange={e => setPriceRange(p => ({...p, max: e.target.value}))} className="w-full border-gray-300 rounded-md shadow-sm text-sm" />
              </div>
            </div>
            {/* Star Rating Filter */}
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Star Rating</h4>
              <div className="flex space-x-2">
                {[5, 4, 3].map(rating => (
                    <button key={rating} onClick={() => setSelectedRating(rating)} className={`flex-1 flex items-center justify-center px-2 py-1 border rounded-md text-sm ${selectedRating === rating ? 'bg-teal-600 text-white border-teal-600' : 'bg-white hover:border-gray-400'}`}>
                        {rating} <StarIcon className="w-4 h-4 ml-1 text-yellow-400"/>+
                    </button>
                ))}
              </div>
            </div>
            {/* Amenities Filter */}
            <div className="lg:col-span-2">
              <h4 className="font-semibold text-gray-700 mb-2">Amenities</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {amenitiesToShow.map(amenity => (
                  <label key={amenity} className="flex items-center space-x-2 text-sm">
                    <input type="checkbox" checked={selectedAmenities.has(amenity)} onChange={() => handleAmenityChange(amenity)} className="rounded text-teal-600 focus:ring-teal-500" />
                    <span>{amenity}</span>
                  </label>
                ))}
              </div>
              {allAmenities.length > 6 && (
                <button onClick={() => setShowAllAmenities(!showAllAmenities)} className="text-teal-600 text-sm font-semibold mt-2 flex items-center">
                    {showAllAmenities ? 'Show Less' : 'Show More'}
                    <ChevronDownIcon className={`w-4 h-4 ml-1 transition-transform ${showAllAmenities ? 'rotate-180' : ''}`} />
                </button>
              )}
            </div>
          </div>
          <div className="mt-4 pt-4 border-t flex justify-end">
            <button onClick={handleClearFilters} className="text-sm font-semibold text-gray-600 hover:text-teal-600">Clear All Filters</button>
          </div>
        </div>
      )}

      {isLoading ? (
        renderSkeletons()
      ) : sortedAndFilteredHotels.length > 0 ? (
        view === 'list' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {sortedAndFilteredHotels.map((hotel) => (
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
          <MapView 
              hotels={sortedAndFilteredHotels} 
              onSelectHotel={onSelectHotel} 
              favorites={favorites} 
              onToggleFavorite={onToggleFavorite} 
          />
        )
      ) : (
        <div className="text-center py-16 px-4 border-2 border-dashed rounded-lg">
            <MagnifyingGlassIcon className="w-12 h-12 mx-auto text-gray-400" />
            <h3 className="mt-2 text-lg font-medium text-gray-900">No Hotels Found</h3>
            <p className="mt-1 text-sm text-gray-500">We couldn't find any hotels matching your filters. Try adjusting your search.</p>
        </div>
      )}
    </div>
  );
};

export default HotelList;
