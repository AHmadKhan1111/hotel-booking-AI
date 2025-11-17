import React from 'react';
import type { Booking, Hotel } from '../types';
import { ArrowLeftIcon, CalendarDaysIcon, PencilIcon, TrashIcon } from './icons/Icons';

interface RecentBookingsPageProps {
  bookings: Booking[];
  allHotels: Hotel[];
  onEdit: (booking: Booking) => void;
  onDelete: (bookingId: string) => void;
  onBack: () => void;
}

const RecentBookingsPage: React.FC<RecentBookingsPageProps> = ({ bookings, allHotels, onEdit, onDelete, onBack }) => {

  const handleDelete = (bookingId: string) => {
    if (window.confirm('Are you sure you want to delete this booking? This action cannot be undone.')) {
      onDelete(bookingId);
    }
  };
  
  const bookingsWithDetails = React.useMemo(() => {
    return bookings
      .map(booking => {
        const hotel = allHotels.find(h => h.id === booking.hotelId);
        return hotel ? { ...booking, hotel } : null;
      })
      .filter((booking): booking is { hotel: Hotel; id: string; hotelId: string; checkIn: string; checkOut: string; } => booking !== null)
      .sort((a, b) => new Date(b.checkIn).getTime() - new Date(a.checkIn).getTime());
  }, [bookings, allHotels]);


  return (
    <div className="container mx-auto px-4 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center text-sm font-medium text-gray-600 hover:text-teal-600 mb-6 group">
            <ArrowLeftIcon className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
            Back to Search
        </button>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">My Bookings</h1>

        {bookingsWithDetails.length > 0 ? (
          <div className="space-y-6">
            {bookingsWithDetails.map(booking => (
              <div key={booking.id} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col sm:flex-row">
                <img src={booking.hotel.imageUrl} alt={booking.hotel.name} className="w-full sm:w-48 h-48 sm:h-auto object-cover" />
                <div className="p-6 flex flex-col flex-grow">
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">{booking.hotel.name}</h2>
                    <p className="text-sm text-gray-500">{booking.hotel.city}</p>
                    <div className="mt-4 text-sm text-gray-700 space-y-2">
                      <p><strong>Check-in:</strong> {booking.checkIn}</p>
                      <p><strong>Check-out:</strong> {booking.checkOut}</p>
                    </div>
                  </div>
                  <div className="mt-4 sm:mt-auto pt-4 border-t border-gray-100 flex items-center space-x-4">
                    <button 
                      onClick={() => onEdit(booking)} 
                      className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md font-semibold text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <PencilIcon className="w-4 h-4 mr-2" />
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(booking.id)} 
                      className="inline-flex items-center px-3 py-2 bg-red-100 text-red-700 rounded-md font-semibold text-sm hover:bg-red-200"
                    >
                      <TrashIcon className="w-4 h-4 mr-2" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-4 border-2 border-dashed rounded-lg">
            <CalendarDaysIcon className="w-12 h-12 mx-auto text-gray-400" />
            <h3 className="mt-2 text-lg font-medium text-gray-900">No Bookings Found</h3>
            <p className="mt-1 text-sm text-gray-500">You haven't booked any stays yet.</p>
            <button onClick={onBack} className="mt-6 inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700">
              Find Your Next Stay
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentBookingsPage;