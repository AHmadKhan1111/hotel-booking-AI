import React from 'react';

const CancellationPolicyPage: React.FC = () => {
    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 py-16 sm:py-24">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl text-center">Cancellation Policy</h1>
                    <p className="mt-4 text-lg text-gray-600 text-center">
                        Please note that as Hotel Booking AI is a demonstration platform, all bookings are simulated and no real cancellations are necessary. The following is a sample policy for illustrative purposes.
                    </p>

                    <div className="mt-12 prose prose-lg max-w-none">
                        <h2>General Policy</h2>
                        <p>
                            Our cancellation policy varies depending on the rate and room type you have booked. Please refer to the specific terms outlined during your booking process. Below are the general guidelines that apply to most reservations.
                        </p>

                        <h3>Flexible Rate Bookings</h3>
                        <ul>
                            <li><strong>Free Cancellation:</strong> You can cancel or modify your booking free of charge up to 48 hours before your scheduled check-in time (3:00 PM local hotel time).</li>
                            <li><strong>Late Cancellation:</strong> If you cancel within 48 hours of check-in, you will be charged for the first night of your stay.</li>
                            <li><strong>No-Show:</strong> In case of a no-show, the full amount of the reservation will be charged.</li>
                        </ul>

                        <h3>Non-Refundable Rate Bookings</h3>
                        <p>
                            These are special, lower-priced rates that are non-refundable and cannot be changed or cancelled. If you choose a non-refundable rate, the full payment will be processed at the time of booking and will not be refunded in case of cancellation, modification, or no-show.
                        </p>

                        <h2>How to Cancel a Booking</h2>
                        <p>
                            In a real application, you would be able to cancel your booking through your user profile or by contacting our customer support team directly. You would need your booking confirmation number and the email address used for the reservation.
                        </p>

                        <h2>Refunds</h2>
                        <p>
                            Any refunds due will be processed to the original payment method within 5-10 business days, depending on your bank or card issuer.
                        </p>

                        <p className="p-4 bg-gray-100 rounded-lg">
                           <strong>Important Note:</strong> This policy is a template. Always check the exact cancellation terms for your specific booking before confirming your reservation.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CancellationPolicyPage;
