import React from 'react';

const TermsOfServicePage: React.FC = () => {
    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 py-16 sm:py-24">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl text-center">Terms of Service</h1>
                     <p className="mt-4 text-sm text-gray-500 text-center">Last Updated: {new Date().toLocaleDateString()}</p>
                    <p className="mt-4 text-lg text-gray-600 text-center">
                        The following is a sample Terms of Service for a demonstration application. By using this site, you acknowledge its nature as a portfolio piece.
                    </p>

                    <div className="mt-12 prose prose-lg max-w-none">
                        <h2>1. Acceptance of Terms</h2>
                        <p>
                            By accessing and using Hotel Booking AI (the "Service"), you accept and agree to be bound by the terms and provision of this agreement. This is a demonstration application, and your use of it is for evaluation purposes only.
                        </p>

                        <h2>2. Description of Service</h2>
                        <p>
                           Hotel Booking AI is a web application that uses generative AI to create fictional hotel listings for demonstration purposes. All content, including hotel names, descriptions, prices, reviews, and amenities, is artificially generated and does not represent real establishments or offers.
                        </p>

                        <h2>3. User Conduct</h2>
                        <p>
                            You agree not to use the Service for any unlawful purpose or any purpose prohibited under this clause. You agree not to use the Service in any way that could damage the Service, the reputation of the project, or the general business of its creator.
                        </p>

                        <h2>4. No Real Transactions</h2>
                        <p>
                           Any "booking" or "payment" actions performed on this site are simulations. No real financial transactions will occur, no personal payment data is stored, and no actual reservations are made. The service is provided "as is" without any warranties.
                        </p>

                        <h2>5. Intellectual Property</h2>
                        <p>
                            The technology, design, and code for this Service are the property of its creator. The AI-generated content is for demonstration within this application only.
                        </p>
                        
                        <h2>6. Limitation of Liability</h2>
                        <p>
                           In no event shall the creator of this application be liable for any direct, indirect, incidental, special, or consequential damages resulting from the use or the inability to use the service.
                        </p>
                        
                        <h2>7. Modification of Terms</h2>
                        <p>
                            We reserve the right to change these terms from time to time as we see fit and your continued use of the site will signify your acceptance of any adjustment to these terms.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsOfServicePage;
