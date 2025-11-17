
import React from 'react';
import type { Hotel, SearchParams } from '../types';
import { CheckCircleIcon, CalendarDaysIcon, UserGroupIcon, MapPinIcon } from './icons/Icons';

interface BookingConfirmationProps {
  bookingDetails: {
    hotel: Hotel;
    searchParams: SearchParams;
  };
  onNewSearch: () => void;
}

const BookingConfirmation: React.FC<BookingConfirmationProps> = ({ bookingDetails, onNewSearch }) => {
  const { hotel, searchParams } = bookingDetails;
  
  const nights = Math.max(1, Math.ceil((new Date(searchParams.checkOut).getTime() - new Date(searchParams.checkIn).getTime()) / (1000 * 3600 * 24)));
  const totalPrice = nights * hotel.pricePerNight;

  return (
    <div className="container mx-auto px-4 py-12 sm:py-16">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-2xl p-8 text-center">
        <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto" />
        <h1 className="mt-4 text-3xl font-extrabold text-gray-900">Booking Confirmed!</h1>
        <p className="mt-2 text-gray-600">
          Your booking at <span className="font-semibold text-teal-600">{hotel.name}</span> has been successfully simulated.
        </p>
        <p className="text-sm text-gray-500 mt-1">An email confirmation would be sent to you in a real application.</p>

        <div className="mt-8 text-left border-t pt-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Booking Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                    <img src={hotel.imageUrl} alt={hotel.name} className="rounded-lg w-full h-40 object-cover shadow-md" />
                </div>
                <div className="space-y-3">
                    <p className="flex items-center text-gray-700"><MapPinIcon className="w-5 h-5 mr-3 text-teal-500" /> <span className="font-semibold">{hotel.name}</span>, {hotel.city}</p>
                    <p className="flex items-center text-gray-700"><CalendarDaysIcon className="w-5 h-5 mr-3 text-teal-500" /> {searchParams.checkIn} to {searchParams.checkOut} ({nights} {nights > 1 ? 'nights' : 'night'})</p>
                    <p className="flex items-center text-gray-700"><UserGroupIcon className="w-5 h-5 mr-3 text-teal-500" /> {searchParams.guests} {searchParams.guests > 1 ? 'Guests' : 'Guest'}</p>
                </div>
            </div>
             <div className="mt-6 bg-gray-100 p-4 rounded-lg flex justify-between items-center">
                <span className="text-lg font-semibold text-gray-800">Total Price:</span>
                <span className="text-2xl font-bold text-teal-600">${totalPrice.toFixed(2)}</span>
            </div>
        </div>

        <button
          onClick={onNewSearch}
          className="mt-8 w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
        >
          Make a New Search
        </button>
      </div>
    </div>
  );
};

export default BookingConfirmation;