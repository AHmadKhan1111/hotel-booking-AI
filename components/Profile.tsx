import React, { useState, useEffect, useMemo } from 'react';
import type { User, Hotel, Booking } from '../types';
import { UserCircleIcon, PencilIcon, TrashIcon, ArrowLeftIcon, HeartIcon, CalendarDaysIcon } from './icons/Icons';
import HotelCard from './HotelCard';

interface ProfileProps {
  user: User;
  onUpdate: (user: User) => void;
  onDelete: () => void;
  onBack: () => void;
  favoriteHotels: Hotel[];
  favorites: string[];
  onSelectHotel: (hotel: Hotel) => void;
  onToggleFavorite: (hotelId: string) => void;
  bookedHotelIds: string[];
  bookings: Booking[];
  allHotels: Hotel[];
  onEditBooking: (booking: Booking) => void;
  onDeleteBooking: (bookingId: string) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onUpdate, onDelete, onBack, favoriteHotels, favorites, onSelectHotel, onToggleFavorite, bookedHotelIds, bookings, allHotels, onEditBooking, onDeleteBooking }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);

  useEffect(() => {
    setName(user.name);
  }, [user]);

  const handleSave = () => {
    onUpdate({ ...user, name });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setName(user.name);
    setIsEditing(false);
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      onDelete();
    }
  };

  const handleDeleteBookingClick = (bookingId: string) => {
    if (window.confirm('Are you sure you want to delete this booking? This action cannot be undone.')) {
        onDeleteBooking(bookingId);
    }
  };
  
  const bookedHotelsWithDetails = useMemo(() => {
    return bookings.map(booking => {
      const hotel = allHotels.find(h => h.id === booking.hotelId);
      return hotel ? { ...booking, hotel } : null;
    // FIX: Added the 'id' property to the type predicate to match the Booking type.
    }).filter((booking): booking is { hotel: Hotel; id: string; hotelId: string; checkIn: string; checkOut: string; } => booking !== null)
      .sort((a, b) => new Date(b.checkIn).getTime() - new Date(a.checkIn).getTime()); // Sort by most recent check-in
  }, [bookings, allHotels]);

  return (
    <div className="container mx-auto px-4 py-12 sm:py-16">
       <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center text-sm font-medium text-gray-600 hover:text-teal-600 mb-6 group">
            <ArrowLeftIcon className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
            Back to Search
        </button>
        <div className="bg-white rounded-xl shadow-2xl p-8">
          <div className="flex flex-col items-center sm:flex-row">
            <UserCircleIcon className="w-24 h-24 text-gray-300" />
            <div className="mt-4 sm:mt-0 sm:ml-6 text-center sm:text-left">
              <h1 className="text-3xl font-extrabold text-gray-900">My Profile</h1>
              <p className="mt-1 text-gray-500">Manage your personal information and account settings.</p>
            </div>
          </div>
          
          <div className="mt-8 border-t pt-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Personal Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-500">Full Name</label>
                {isEditing ? (
                  <input 
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
                  />
                ) : (
                  <p className="text-lg text-gray-800">{user.name}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500">Email Address</label>
                <p className="text-lg text-gray-800">{user.email}</p>
                <p className="text-xs text-gray-400 mt-1">Email address cannot be changed.</p>
              </div>
            </div>
            <div className="mt-6">
              {isEditing ? (
                <div className="flex space-x-4">
                  <button onClick={handleSave} className="px-4 py-2 bg-teal-600 text-white rounded-md font-semibold hover:bg-teal-700">Save Changes</button>
                  <button onClick={handleCancel} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md font-semibold hover:bg-gray-300">Cancel</button>
                </div>
              ) : (
                <button onClick={() => setIsEditing(true)} className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md font-semibold text-gray-700 hover:bg-gray-50">
                  <PencilIcon className="w-4 h-4 mr-2" />
                  Edit Profile
                </button>
              )}
            </div>
          </div>

          <div className="mt-8 border-t pt-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">My Booking History</h2>
              {bookedHotelsWithDetails.length > 0 ? (
                  <div className="space-y-4">
                      {bookedHotelsWithDetails.map(booking => (
                          <div key={booking.id} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col sm:flex-row">
                              <img src={booking.hotel.imageUrl} alt={booking.hotel.name} className="w-full sm:w-48 h-48 sm:h-auto object-cover" />
                              <div className="p-6 flex flex-col flex-grow">
                                  <div>
                                    <h3 className="font-bold text-lg text-gray-900">{booking.hotel.name}</h3>
                                    <p className="text-sm text-gray-500">{booking.hotel.city}</p>
                                    <div className="mt-4 text-sm text-gray-700 space-y-2">
                                        <p><strong>Check-in:</strong> {booking.checkIn}</p>
                                        <p><strong>Check-out:</strong> {booking.checkOut}</p>
                                    </div>
                                  </div>
                                  <div className="mt-4 sm:mt-auto pt-4 border-t border-gray-100 flex items-center space-x-4">
                                      <button 
                                      onClick={() => onEditBooking(booking)} 
                                      className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md font-semibold text-sm text-gray-700 hover:bg-gray-50"
                                      >
                                      <PencilIcon className="w-4 h-4 mr-2" />
                                      Edit
                                      </button>
                                      <button 
                                      onClick={() => handleDeleteBookingClick(booking.id)} 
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
                   <div className="text-center py-8 px-4 border-2 border-dashed rounded-lg">
                      <CalendarDaysIcon className="w-12 h-12 mx-auto text-gray-300" />
                      <h3 className="mt-2 text-sm font-medium text-gray-900">No bookings yet</h3>
                      <p className="mt-1 text-sm text-gray-500">Your past and upcoming bookings will appear here.</p>
                      <div className="mt-6">
                          <button
                          type="button"
                          onClick={onBack}
                          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
                          >
                          Find Your Next Stay
                          </button>
                      </div>
                  </div>
              )}
          </div>
          
          <div className="mt-8 border-t pt-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">My Favorite Hotels</h2>
              {favoriteHotels.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {favoriteHotels.map(hotel => (
                          <HotelCard
                              key={hotel.id}
                              hotel={hotel}
                              onSelectHotel={onSelectHotel}
                              isFavorited={favorites.includes(hotel.id)}
                              onToggleFavorite={onToggleFavorite}
                              isBooked={bookedHotelIds.includes(hotel.id)}
                          />
                      ))}
                  </div>
              ) : (
                  <div className="text-center py-8 px-4 border-2 border-dashed rounded-lg">
                      <HeartIcon className="w-12 h-12 mx-auto text-gray-300" />
                      <h3 className="mt-2 text-sm font-medium text-gray-900">No favorites yet</h3>
                      <p className="mt-1 text-sm text-gray-500">Click the heart on any hotel to save it here.</p>
                      <div className="mt-6">
                          <button
                          type="button"
                          onClick={onBack}
                          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
                          >
                          Start Exploring
                          </button>
                      </div>
                  </div>
              )}
          </div>

          <div className="mt-8 border-t border-red-200 pt-6">
            <h2 className="text-xl font-bold text-red-600">Danger Zone</h2>
            <p className="text-sm text-gray-600 mt-2">Deleting your account is a permanent action. All your data will be removed and you will not be able to recover it.</p>
            <button
                onClick={handleDeleteAccount}
                className="mt-4 inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-md font-semibold hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              <TrashIcon className="w-4 h-4 mr-2" />
              Delete My Account
            </button>
          </div>
        </div>
       </div>
    </div>
  );
};

export default Profile;