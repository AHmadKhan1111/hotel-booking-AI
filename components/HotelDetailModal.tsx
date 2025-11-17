
import React, { useState, useEffect, useMemo } from 'react';
import type { Hotel, SearchParams } from '../types';
import Calendar from './Calendar';
import LocationMapModal from './LocationMapModal'; // Import the new component
import { XMarkIcon, StarIcon, MapPinIcon, SparklesIcon, ChatBubbleLeftRightIcon, CalendarIcon, UserGroupIcon, ArrowPathIcon, CheckCircleIcon, ExclamationTriangleIcon, HeartIcon, CheckBadgeIcon } from './icons/Icons';

interface HotelDetailModalProps {
  hotel: Hotel;
  onClose: () => void;
  onBookNow: (searchParams: SearchParams) => void;
  isFavorited: boolean;
  onToggleFavorite: (hotelId: string) => void;
  isBooked: boolean;
}

const HotelDetailModal: React.FC<HotelDetailModalProps> = ({ hotel, onClose, onBookNow, isFavorited, onToggleFavorite, isBooked }) => {
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [guests, setGuests] = useState(2);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [dateSelectionHint, setDateSelectionHint] = useState('Select check-in date');
  const [availabilityStatus, setAvailabilityStatus] = useState<'idle' | 'checking' | 'available' | 'limited' | 'unavailable'>('idle');
  const [isMapModalOpen, setIsMapModalOpen] = useState(false); // State for the new map modal


  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);
  
  const totalPrice = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const startDate = new Date(checkIn);
    const endDate = new Date(checkOut);
    if (endDate <= startDate) return 0;

    const nights = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24));
    return nights * hotel.pricePerNight;
  }, [checkIn, checkOut, hotel.pricePerNight]);
  
  useEffect(() => {
    // Don't run check if dates are invalid
    if (!checkIn || !checkOut || new Date(checkOut) <= new Date(checkIn)) {
        setAvailabilityStatus('idle');
        return;
    }

    setAvailabilityStatus('checking');
    const timer = setTimeout(() => {
        const random = Math.random();
        if (random < 0.05) { // 5% chance of being unavailable
            setAvailabilityStatus('unavailable');
        } else if (random < 0.3) { // 25% chance of limited availability
            setAvailabilityStatus('limited');
        } else { // 70% chance of being available
            setAvailabilityStatus('available');
        }
    }, 1200); // Simulate network delay

    return () => clearTimeout(timer);
  }, [checkIn, checkOut]);


  const handleDateSelect = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    if (dateSelectionHint.includes('in')) {
      setCheckIn(dateString);
      setCheckOut(''); // Reset checkout
      setDateSelectionHint('Select check-out date');
    } else {
      setCheckOut(dateString);
      setDateSelectionHint('Select check-in date');
      setIsCalendarOpen(false); // Close calendar after selection is complete
    }
  };

  const handleBookClick = () => {
    if (totalPrice <= 0) {
        alert('Please select valid check-in and check-out dates.');
        return;
    }
    const searchParams: SearchParams = {
      destination: hotel.city,
      checkIn,
      checkOut,
      guests,
    };
    onBookNow(searchParams);
  };

  return (
    <>
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" 
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition z-10">
          <XMarkIcon className="w-8 h-8" />
        </button>
        
        <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative">
                <img src={hotel.imageUrl} alt={hotel.name} className="w-full h-64 lg:h-full object-cover rounded-t-lg lg:rounded-l-lg lg:rounded-t-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                    <h2 className="text-3xl font-bold">{hotel.name}</h2>
                     <div className="flex items-center mt-1">
                        <MapPinIcon className="w-5 h-5 mr-1.5" />
                        <span className="text-lg">{hotel.city}</span>
                        <button 
                            onClick={() => setIsMapModalOpen(true)}
                            className="ml-3 text-xs font-semibold text-white bg-white/20 px-2 py-1 rounded-md hover:bg-white/30 transition-colors"
                        >
                            View on Map
                        </button>
                    </div>
                </div>
            </div>

            <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                        <div className="flex items-center bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">
                            <StarIcon className="w-5 h-5 mr-1.5" />
                            <span className="font-bold text-lg">{hotel.rating.toFixed(1)}</span>
                        </div>
                         <button
                            onClick={() => onToggleFavorite(hotel.id)}
                            aria-label={isFavorited ? "Unfavorite this hotel" : "Favorite this hotel"}
                            className="ml-4 bg-white/70 backdrop-blur-sm p-2 rounded-full text-gray-600 hover:text-red-500 hover:bg-white transition-colors z-10"
                        >
                            <HeartIcon className={`w-6 h-6 ${isFavorited ? 'fill-red-500 text-red-500' : 'fill-none'}`} />
                        </button>
                    </div>
                    <div>
                        <span className="text-2xl font-bold text-gray-900">${hotel.pricePerNight}</span>
                        <span className="text-sm text-gray-500">/night</span>
                    </div>
                </div>
                
                <p className="text-gray-600 mb-6">{hotel.description}</p>
                
                <div className="mb-6">
                    <h3 className="font-bold text-gray-800 mb-3 flex items-center"><SparklesIcon className="w-5 h-5 mr-2 text-teal-500" />Amenities</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2">
                        {hotel.amenities.map(amenity => (
                             <div key={amenity} className="flex items-center text-sm text-gray-700">
                                <CheckCircleIcon className="w-4 h-4 mr-2 text-green-500 flex-shrink-0" />
                                <span>{amenity}</span>
                            </div>
                        ))}
                    </div>
                </div>
                
                <div className="mb-6">
                    <h3 className="font-bold text-gray-800 mb-3 flex items-center"><ChatBubbleLeftRightIcon className="w-5 h-5 mr-2 text-teal-500" />Guest Reviews</h3>
                    <div className="space-y-4 max-h-40 overflow-y-auto pr-2">
                        {hotel.reviews.map((review, index) => (
                            <div key={index} className="border-l-4 border-teal-200 pl-4">
                                <div className="flex items-center justify-between">
                                    <span className="font-semibold text-gray-800">{review.author}</span>
                                    <div className="flex items-center text-yellow-500">
                                        <StarIcon className="w-4 h-4 mr-1" />
                                        <span>{review.rating}/5</span>
                                    </div>

                                </div>
                                <p className="italic text-gray-600 text-sm">"{review.comment}"</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-lg text-gray-800">Book Your Stay</h3>
                        {isBooked && (
                            <div className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center">
                                <CheckBadgeIcon className="w-4 h-4 mr-1" /> You've booked here before
                            </div>
                        )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Check-in / Check-out</label>
                            <button onClick={() => setIsCalendarOpen(!isCalendarOpen)} className="mt-1 w-full bg-white border border-gray-300 rounded-md shadow-sm pl-3 pr-10 py-2 text-left focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 sm:text-sm">
                                <CalendarIcon className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
                                <span className="pl-6">{checkIn || 'Select'} - {checkOut || 'Select'}</span>
                            </button>
                            {isCalendarOpen && (
                                <div className="absolute top-full left-0 mt-2 z-20">
                                <Calendar 
                                    checkIn={checkIn}
                                    checkOut={checkOut}
                                    onDateSelect={handleDateSelect}
                                    selectionHint={dateSelectionHint}
                                />
                                </div>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Guests</label>
                            <div className="relative mt-1">
                                <UserGroupIcon className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
                                <input 
                                    type="number" 
                                    min="1"
                                    value={guests}
                                    onChange={(e) => setGuests(parseInt(e.target.value))}
                                    className="w-full pl-10 border border-gray-300 rounded-md shadow-sm py-2 focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 h-10 flex items-center justify-center">
                        {availabilityStatus === 'checking' && (
                            <div className="flex items-center text-gray-500">
                                <ArrowPathIcon className="w-5 h-5 mr-2 animate-spin" />
                                <span>Checking availability...</span>
                            </div>
                        )}
                        {availabilityStatus === 'available' && (
                            <div className="flex items-center text-green-600">
                                <CheckCircleIcon className="w-5 h-5 mr-2" />
                                <span className="font-semibold">Available for your selected dates!</span>
                            </div>
                        )}
                        {availabilityStatus === 'limited' && (
                            <div className="flex items-center text-orange-600">
                                <ExclamationTriangleIcon className="w-5 h-5 mr-2" />
                                <span className="font-semibold">Hurry! Limited rooms left.</span>
                            </div>
                        )}
                        {availabilityStatus === 'unavailable' && (
                            <div className="flex items-center text-red-600">
                                <XMarkIcon className="w-5 h-5 mr-2" />
                                <span className="font-semibold">Sold out for these dates. Please try others.</span>
                            </div>
                        )}
                    </div>
                    
                    {totalPrice > 0 && (
                        <div className="mt-4 pt-4 border-t flex justify-between items-center">
                            <span className="text-lg font-semibold text-gray-800">Total Price:</span>
                            <span className="text-2xl font-bold text-teal-600">${totalPrice.toFixed(2)}</span>
                        </div>
                    )}
                    <button 
                        onClick={handleBookClick}
                        disabled={totalPrice <= 0 || availabilityStatus === 'checking' || availabilityStatus === 'unavailable'}
                        className="mt-4 w-full bg-teal-600 text-white font-bold py-3 rounded-lg hover:bg-teal-700 transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        {'Proceed to Payment'}
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
    {isMapModalOpen && (
      <LocationMapModal hotel={hotel} onClose={() => setIsMapModalOpen(false)} />
    )}
    </>
  );
};

export default HotelDetailModal;
