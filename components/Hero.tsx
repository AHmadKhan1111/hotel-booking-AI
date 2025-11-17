import React, { useState } from 'react';
import type { SearchParams } from '../types';
import { CalendarIcon, MapPinIcon, UserGroupIcon, MagnifyingGlassIcon } from './icons/Icons';

interface HeroProps {
  onSearch: (params: SearchParams) => void;
  isLoading: boolean;
}

const Hero: React.FC<HeroProps> = ({ onSearch, isLoading }) => {
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [destination, setDestination] = useState<string>('New York');
  const [checkIn, setCheckIn] = useState<string>(today);
  const [checkOut, setCheckOut] = useState<string>(tomorrow);
  const [guests, setGuests] = useState<number>(2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ destination, checkIn, checkOut, guests });
  };

  return (
    <div className="relative bg-gray-800">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover"
          src="https://picsum.photos/seed/hero-background/1920/1080"
          alt="Luxury hotel lobby"
        />
        <div className="absolute inset-0 bg-gray-900 bg-opacity-60" aria-hidden="true" />
      </div>
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          Find Your Perfect Stay
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
          Search deals on hotels, homes, and much more...
        </p>
        <form onSubmit={handleSubmit} className="mt-8 max-w-4xl mx-auto bg-white p-4 rounded-lg shadow-2xl flex flex-col md:flex-row items-center gap-4">
          <div className="w-full flex-grow flex flex-col sm:flex-row gap-4">
            <div className="w-full sm:w-1/3 relative">
              <MapPinIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"/>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Destination"
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 bg-white text-gray-900"
                required
              />
            </div>
            <div className="w-full sm:w-1/3 relative">
              <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"/>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                min={today}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 bg-white text-gray-900"
                required
              />
            </div>
            <div className="w-full sm:w-1/3 relative">
              <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"/>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                min={checkIn}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 bg-white text-gray-900"
                required
              />
            </div>
          </div>
          <div className="w-full md:w-auto relative">
            <UserGroupIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"/>
            <input
              type="number"
              value={guests}
              onChange={(e) => setGuests(parseInt(e.target.value))}
              min="1"
              className="w-full md:w-32 pl-10 pr-3 py-3 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 bg-white text-gray-900"
              required
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full md:w-auto flex justify-center items-center bg-teal-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-teal-700 transition duration-150 ease-in-out disabled:bg-teal-400 disabled:cursor-not-allowed"
          >
             {isLoading ? (
                <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Searching...
                </>
             ) : (
                <>
                    <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
                    Search
                </>
             )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Hero;