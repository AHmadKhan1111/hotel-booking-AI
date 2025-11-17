import React from 'react';

const CookiePolicyPage: React.FC = () => {
    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 py-16 sm:py-24">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl text-center">Cookie Policy</h1>
                     <p className="mt-4 text-sm text-gray-500 text-center">Last Updated: {new Date().toLocaleDateString()}</p>
                    <p className="mt-4 text-lg text-gray-600 text-center">
                        This is a sample Cookie Policy for a demonstration application. This site does not currently use tracking or analytics cookies.
                    </p>

                    <div className="mt-12 prose prose-lg max-w-none">
                        <h2>What Are Cookies?</h2>
                        <p>
                            Cookies are small text files that are stored on your computer or mobile device when you visit a website. They are widely used to make websites work, or work more efficiently, as well as to provide information to the owners of the site.
                        </p>

                        <h2>How We Would Use Cookies</h2>
                        <p>
                            If this were a production application, we would use cookies for several purposes:
                        </p>
                        <ul>
                            <li><strong>Essential Cookies:</strong> These cookies are necessary for the website to function and cannot be switched off in our systems. They are usually only set in response to actions made by you which amount to a request for services, such as setting your privacy preferences, logging in, or filling in forms.</li>
                            <li><strong>Performance and Analytics Cookies:</strong> These cookies would allow us to count visits and traffic sources so we can measure and improve the performance of our site. They would help us to know which pages are the most and least popular and see how visitors move around the site.</li>
                            <li><strong>Functionality Cookies:</strong> These cookies enable the website to provide enhanced functionality and personalization. For example, they might be used to remember your recent searches.</li>
                        </ul>

                        <h2>Your Choices Regarding Cookies</h2>
                        <p>
                            Most web browsers allow some control of most cookies through the browser settings. You can set your browser to block or alert you about these cookies, but some parts of the site will not then work. To find out more about cookies, including how to see what cookies have been set and how to manage and delete them, visit <a href="https://www.allaboutcookies.org" target="_blank" rel="noopener noreferrer">www.allaboutcookies.org</a>.
                        </p>

                        <h2>Changes to This Policy</h2>
                        <p>
                            We may update our Cookie Policy from time to time. We will notify you of any changes by posting the new Cookie Policy on this page.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CookiePolicyPage;
