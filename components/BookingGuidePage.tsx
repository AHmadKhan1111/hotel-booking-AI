import React from 'react';
import { MagnifyingGlassIcon, StarIcon, CreditCardIcon, CheckCircleIcon } from './icons/Icons';

const steps = [
  {
    icon: <MagnifyingGlassIcon className="h-10 w-10 text-white" />,
    title: '1. Search for Your Destination',
    description: 'Start by entering your travel destination, check-in and check-out dates, and the number of guests on our homepage. Our AI will instantly generate a list of suitable hotels for you.'
  },
  {
    icon: <StarIcon className="h-10 w-10 text-white" />,
    title: '2. Explore & Select a Hotel',
    description: 'Browse the search results. You can sort them by price or rating. Click on any hotel card to view more details, including amenities, reviews, and photos.'
  },
  {
    icon: <CreditCardIcon className="h-10 w-10 text-white" />,
    title: '3. Proceed to Payment',
    description: 'In the hotel details view, select your dates and click "Proceed to Payment". Fill in the secure (and simulated) payment form to finalize your booking.'
  },
  {
    icon: <CheckCircleIcon className="h-10 w-10 text-white" />,
    title: '4. Booking Confirmation',
    description: 'Once your payment is successfully processed, you will see a confirmation page with all your booking details. In a real app, you would also receive a confirmation email.'
  }
];

const BookingGuidePage: React.FC = () => {
    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 py-16 sm:py-24">
                <div className="max-w-3xl mx-auto text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">How to Book Your Stay</h1>
                    <p className="mt-4 text-lg text-gray-600">
                        Follow these simple steps to find and book your perfect hotel with Hotel Booking AI.
                    </p>
                </div>

                <div className="mt-20">
                    <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
                        {steps.map((step, index) => (
                            <div key={index} className="text-center">
                                <div className="flex items-center justify-center h-20 w-20 mx-auto bg-teal-600 rounded-full">
                                    {step.icon}
                                </div>
                                <h3 className="mt-6 text-xl font-bold text-gray-900">{step.title}</h3>
                                <p className="mt-2 text-gray-600">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingGuidePage;