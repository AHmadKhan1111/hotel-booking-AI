import React, { useState } from 'react';
import { EnvelopeIcon, PhoneIcon, MapPinIcon, CheckCircleIcon } from './icons/Icons';

const ContactPage: React.FC = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate form submission
        setSubmitted(true);
    };

    return (
        <div className="relative bg-white">
            <div className="container mx-auto px-4 py-16 sm:py-24">
                <div className="text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">Contact Us</h1>
                    <p className="mt-4 text-lg leading-8 text-gray-600">We'd love to hear from you. Get in touch with our team.</p>
                </div>

                <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div className="bg-gray-50 p-8 rounded-lg">
                        <h2 className="text-2xl font-bold text-gray-900">Get in Touch Directly</h2>
                        <p className="mt-2 text-gray-600">Find us at our office or drop us a line via email or phone.</p>
                        <div className="mt-8 space-y-6">
                            <div className="flex items-start">
                                <MapPinIcon className="h-6 w-6 text-teal-600 flex-shrink-0 mt-1" />
                                <div className="ml-4">
                                    <h3 className="text-lg font-semibold text-gray-800">Our Office</h3>
                                    <p className="text-gray-600">123 Travel Lane, Wanderlust City, 12345</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <EnvelopeIcon className="h-6 w-6 text-teal-600 flex-shrink-0 mt-1" />
                                <div className="ml-4">
                                    <h3 className="text-lg font-semibold text-gray-800">Email Us</h3>
                                    <a href="mailto:support@hotelbookingai.com" className="text-teal-600 hover:underline">support@hotelbookingai.com</a>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <PhoneIcon className="h-6 w-6 text-teal-600 flex-shrink-0 mt-1" />
                                <div className="ml-4">
                                    <h3 className="text-lg font-semibold text-gray-800">Call Us</h3>
                                    <a href="tel:+1234567890" className="text-teal-600 hover:underline">+1 (234) 567-890</a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-gray-50 p-8 rounded-lg">
                        {submitted ? (
                            <div className="text-center flex flex-col items-center justify-center h-full">
                                <CheckCircleIcon className="w-16 h-16 text-green-500" />
                                <h3 className="mt-4 text-2xl font-bold text-gray-900">Thank you!</h3>
                                <p className="mt-2 text-gray-600">Your message has been sent. We'll get back to you shortly.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                    <input type="text" name="name" id="name" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500" />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                                    <input type="email" name="email" id="email" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500" />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                                    <textarea name="message" id="message" rows={4} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"></textarea>
                                </div>
                                <div>
                                    <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500">
                                        Send Message
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;