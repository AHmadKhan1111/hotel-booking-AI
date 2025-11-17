import React, { useState, useMemo } from 'react';
import type { Hotel, Booking } from '../types';
import Calendar from './Calendar';
import { XMarkIcon, CalendarIcon } from './icons/Icons';

interface EditBookingModalProps {
  booking: Booking;
  hotel: Hotel;
  onClose: () => void;
  onSave: (updatedBooking: Booking) => void;
}

const EditBookingModal: React.FC<EditBookingModalProps> = ({ booking, hotel, onClose, onSave }) => {
  const [checkIn, setCheckIn] = useState(booking.checkIn);
  const [checkOut, setCheckOut] = useState(booking.checkOut);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [dateSelectionHint, setDateSelectionHint] = useState('Select check-in date');
  
  const totalPrice = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const startDate = new Date(checkIn);
    const endDate = new Date(checkOut);
    if (endDate <= startDate) return 0;

    const nights = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24));
    return nights * hotel.pricePerNight;
  }, [checkIn, checkOut, hotel.pricePerNight]);

  const handleDateSelect = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    if (dateSelectionHint.includes('in')) {
      setCheckIn(dateString);
      setCheckOut(''); // Reset checkout
      setDateSelectionHint('Select check-out date');
    } else {
      setCheckOut(dateString);
      setDateSelectionHint('Select check-in date');
      setIsCalendarOpen(false);
    }
  };

  const handleSaveChanges = () => {
    if (totalPrice <= 0) {
      alert('Please select valid check-in and check-out dates.');
      return;
    }
    onSave({ ...booking, checkIn, checkOut });
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" 
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg shadow-2xl w-full max-w-lg relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition z-10">
          <XMarkIcon className="w-8 h-8" />
        </button>
        
        <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-900">Edit Booking</h2>
            <p className="mt-1 text-gray-600">Modify your stay at <span className="font-semibold">{hotel.name}</span>.</p>

            <div className="mt-6">
                <div className="relative">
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
            </div>

            {totalPrice > 0 && (
                <div className="mt-6 pt-4 border-t flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-800">New Total Price:</span>
                    <span className="text-2xl font-bold text-teal-600">${totalPrice.toFixed(2)}</span>
                </div>
            )}
            
            <div className="mt-8 flex justify-end space-x-4">
                <button 
                    onClick={onClose}
                    className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md font-semibold hover:bg-gray-300"
                >
                    Cancel
                </button>
                <button 
                    onClick={handleSaveChanges}
                    disabled={totalPrice <= 0}
                    className="px-4 py-2 bg-teal-600 text-white rounded-md font-semibold hover:bg-teal-700 disabled:bg-gray-400"
                >
                    Save Changes
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default EditBookingModal;