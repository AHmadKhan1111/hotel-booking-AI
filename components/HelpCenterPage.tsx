import React from 'react';
import { MagnifyingGlassIcon, UserCircleIcon, CreditCardIcon, CalendarDaysIcon, ExclamationTriangleIcon } from './icons/Icons';

const HelpCenterPage: React.FC = () => {
    return (
        <div className="bg-white">
            <div className="bg-gray-50">
                <div className="container mx-auto px-4 py-16 text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">How can we help?</h1>
                    <div className="mt-6 max-w-2xl mx-auto">
                        <div className="relative">
                            <input
                                type="search"
                                placeholder="Search for answers..."
                                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full shadow-sm focus:ring-teal-500 focus:border-teal-500"
                            />
                            <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-gray-400"/>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16 sm:py-24">
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Browse Help Topics</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    
                    <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
                        <UserCircleIcon className="w-12 h-12 text-teal-600 mx-auto"/>
                        <h3 className="mt-4 text-xl font-semibold text-gray-800">Account & Profile</h3>
                        <p className="mt-2 text-gray-600">Manage your account, settings, and personal information.</p>
                    </div>

                    <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
                        <CreditCardIcon className="w-12 h-12 text-teal-600 mx-auto"/>
                        <h3 className="mt-4 text-xl font-semibold text-gray-800">Payments & Pricing</h3>
                        <p className="mt-2 text-gray-600">Understand payment methods, pricing, and receipts.</p>
                    </div>

                    <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
                        <CalendarDaysIcon className="w-12 h-12 text-teal-600 mx-auto"/>
                        <h3 className="mt-4 text-xl font-semibold text-gray-800">Booking & Reservations</h3>
                        <p className="mt-2 text-gray-600">Find help with your bookings, changes, and special requests.</p>
                    </div>

                    <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
                        <ExclamationTriangleIcon className="w-12 h-12 text-teal-600 mx-auto"/>
                        <h3 className="mt-4 text-xl font-semibold text-gray-800">Cancellations</h3>
                        <p className="mt-2 text-gray-600">Learn about our cancellation policies and how to cancel.</p>
                    </div>
                    
                </div>
            </div>
        </div>
    );
};

export default HelpCenterPage;