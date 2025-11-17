import React from 'react';

const PrivacyPolicyPage: React.FC = () => {
    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 py-16 sm:py-24">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl text-center">Privacy Policy</h1>
                    <p className="mt-4 text-sm text-gray-500 text-center">Last Updated: {new Date().toLocaleDateString()}</p>
                    <p className="mt-4 text-lg text-gray-600 text-center">
                        This is a sample Privacy Policy for a demonstration application. No real user data is collected or stored.
                    </p>

                    <div className="mt-12 prose prose-lg max-w-none">
                        <h2>1. Introduction</h2>
                        <p>
                            Welcome to Hotel Booking AI. We are committed to protecting your privacy. This Privacy Policy explains how we would collect, use, disclose, and safeguard your information if this were a real application.
                        </p>

                        <h2>2. Information We Collect</h2>
                        <p>
                            In a real application, we might collect the following types of information:
                        </p>
                        <ul>
                            <li><strong>Personal Data:</strong> Personally identifiable information, such as your name, email address, and telephone number that you voluntarily give to us when you register with the site.</li>
                            <li><strong>Financial Data:</strong> Financial information, such as data related to your payment method (e.g., valid credit card number, card brand, expiration date) that we would collect when you make a purchase. This data would be securely passed to our payment processor and not stored on our servers.</li>
                            <li><strong>Data From Social Networks:</strong> User information from social networking sites, such as Google, including your name, your social network username, location, gender, birth date, email address, profile picture, and public data for contacts, if you connect your account to such social networks.</li>
                        </ul>

                        <h2>3. How We Use Your Information</h2>
                        <p>
                            Having accurate information permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you to:
                        </p>
                        <ul>
                            <li>Create and manage your account.</li>
                            <li>Email you regarding your account or order.</li>
                            <li>Process payments and refunds.</li>
                            <li>Personalize and improve your experience.</li>
                        </ul>

                        <h2>4. Disclosure of Your Information</h2>
                        <p>
                            We would not share your information with third parties except in specific situations, such as with our third-party payment processors to complete transactions.
                        </p>
                        
                        <h2>5. Security of Your Information</h2>
                        <p>
                            We would use administrative, technical, and physical security measures to help protect your personal information. While we would have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.
                        </p>

                        <h2>6. Contact Us</h2>
                        <p>
                            If you have questions or comments about this Privacy Policy, please contact us through the contact page.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicyPage;
