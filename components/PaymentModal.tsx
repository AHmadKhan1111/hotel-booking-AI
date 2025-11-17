import React, { useState } from 'react';
import type { Hotel, SearchParams } from '../types';
import { XMarkIcon, ExclamationTriangleIcon, CreditCardIcon, EnvelopeIcon } from './icons/Icons';

interface PaymentModalProps {
    bookingDetails: {
        hotel: Hotel;
        searchParams: SearchParams;
    };
    onClose: () => void;
    onPaymentSuccess: (email: string) => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ bookingDetails, onClose, onPaymentSuccess }) => {
    const { hotel, searchParams } = bookingDetails;

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [email, setEmail] = useState('');

    // State for the simulated card form, pre-filled with test data
    const [cardDetails, setCardDetails] = useState({
        name: 'Test User',
        cardNumber: '4242 4242 4242 4242',
        expiry: '12/25',
        cvc: '123'
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCardDetails(prev => ({ ...prev, [name]: value }));
         if(error) setError(null);
    };

    const nights = Math.max(1, Math.ceil((new Date(searchParams.checkOut).getTime() - new Date(searchParams.checkIn).getTime()) / (1000 * 3600 * 24)));
    const totalPrice = nights * hotel.pricePerNight;

    const handlePayment = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        // Simulate API call to process payment
        setTimeout(() => {
            if (!email || !cardDetails.name || !cardDetails.cardNumber || !cardDetails.expiry || !cardDetails.cvc) {
                setError("Please fill in all fields.");
                setIsLoading(false);
                return;
            }
            // Simulate a card decline for a specific CVC
            if (cardDetails.cvc === '000') {
                 setError("Your card was declined. Please try a different card or CVC.");
                 setIsLoading(false);
                 return;
            }

            console.log("Simulating successful payment...");
            onPaymentSuccess(email);
            // No need to set isLoading to false, as the component will unmount
        }, 1500);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div
                className="bg-white rounded-xl shadow-2xl w-full max-w-lg relative animate-fade-in-up"
                onClick={(e) => e.stopPropagation()}
            >
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition">
                    <XMarkIcon className="w-6 h-6" />
                </button>

                <div className="p-8">
                    <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Complete Your Booking</h2>
                    <p className="text-center text-gray-500 mb-6">Securely confirm your booking for <span className="font-semibold">{hotel.name}</span>.</p>

                    <div className="bg-gray-50 p-4 rounded-lg mb-6">
                        <div className="flex justify-between items-center">
                            <span className="text-lg font-semibold text-gray-800">Total Price:</span>
                            <span className="text-2xl font-bold text-teal-600">${totalPrice.toFixed(2)}</span>
                        </div>
                         <p className="text-sm text-gray-500 mt-1">For {nights} night(s) from {searchParams.checkIn} to {searchParams.checkOut}.</p>
                    </div>

                    <form onSubmit={handlePayment} className="space-y-4">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email for Confirmation</label>
                             <div className="relative mt-1">
                                <input type="email" id="email" name="email" value={email} onChange={e => setEmail(e.target.value)} required className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500" placeholder="you@example.com" />
                                <EnvelopeIcon className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="cardName" className="block text-sm font-medium text-gray-700">Name on Card</label>
                            <input type="text" id="cardName" name="name" value={cardDetails.name} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500" />
                        </div>
                        <div>
                            <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700">Card Number</label>
                            <div className="relative mt-1">
                                <input type="text" id="cardNumber" name="cardNumber" value={cardDetails.cardNumber} onChange={handleInputChange} required className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500" placeholder="0000 0000 0000 0000" />
                                <CreditCardIcon className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="expiry" className="block text-sm font-medium text-gray-700">Expiry (MM/YY)</label>
                                <input type="text" id="expiry" name="expiry" value={cardDetails.expiry} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500" placeholder="MM/YY" />
                            </div>
                            <div>
                                <label htmlFor="cvc" className="block text-sm font-medium text-gray-700">CVC</label>
                                <input type="text" id="cvc" name="cvc" value={cardDetails.cvc} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500" placeholder="123" />
                            </div>
                        </div>
                        
                        {error && (
                            <div className="bg-red-50 border-l-4 border-red-400 text-red-700 p-3 rounded-md flex" role="alert">
                                <ExclamationTriangleIcon className="h-5 w-5 mr-3 flex-shrink-0" />
                                <p className="text-sm">{error}</p>
                            </div>
                        )}
                        
                        <div className="pt-2">
                             <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:bg-teal-400 disabled:cursor-wait"
                            >
                                {isLoading ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Processing...
                                    </>
                                ) : `Pay Securely $${totalPrice.toFixed(2)}`}
                            </button>
                        </div>
                    </form>
                    <p className="text-center text-xs text-gray-400 mt-4">
                        This is a simulated payment process. No real transaction will occur.
                    </p>
                </div>
            </div>
            <style>{`
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.3s ease-out;
                }
            `}</style>
        </div>
    );
};

export default PaymentModal;