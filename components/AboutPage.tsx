import React from 'react';
import { BuildingOffice2Icon, UserCircleIcon } from './icons/Icons';

const teamMembers = [
  { name: 'Alex Johnson', title: 'CEO & Founder', imageUrl: 'https://picsum.photos/seed/alex/400/400' },
  { name: 'Maria Garcia', title: 'Chief Technology Officer', imageUrl: 'https://picsum.photos/seed/maria/400/400' },
  { name: 'David Smith', title: 'Head of User Experience', imageUrl: 'https://picsum.photos/seed/david/400/400' },
  { name: 'Sophia Chen', title: 'Lead AI Engineer', imageUrl: 'https://picsum.photos/seed/sophia/400/400' },
];

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-gray-800 py-24 sm:py-32">
        <img src="https://picsum.photos/seed/about-hero/1920/1080" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover object-right md:object-center opacity-50" />
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">About Hotel Booking AI</h1>
          <p className="mt-6 text-lg leading-8 text-gray-300 max-w-2xl mx-auto">Revolutionizing travel through intelligent, personalized booking experiences.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16 sm:py-24">
        {/* Our Mission */}
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-teal-600">Our Mission</h2>
          <p className="mt-4 text-lg text-gray-600">
            Our mission is to harness the power of artificial intelligence to make travel planning seamless, intuitive, and delightful. We believe finding the perfect hotel should be as enjoyable as the trip itself. We're committed to delivering personalized recommendations and unbeatable value to every traveler.
          </p>
        </div>
        
        {/* Our Story */}
        <div className="mt-20 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
            <div className="flex items-start">
                <BuildingOffice2Icon className="h-10 w-10 text-teal-600 flex-shrink-0" />
                <div className="ml-4">
                    <h3 className="text-2xl font-bold text-gray-900">Our Story</h3>
                    <p className="mt-2 text-gray-600">
                        Founded by a team of passionate travelers and tech innovators, Hotel Booking AI was born from a simple observation: hotel booking was broken. Endless scrolling, generic results, and decision fatigue were common. We envisioned a smarter way—a platform that understands your unique preferences and finds your ideal stay in moments, not hours.
                    </p>
                </div>
            </div>
            <div className="flex items-start">
                 <UserCircleIcon className="h-10 w-10 text-teal-600 flex-shrink-0" />
                 <div className="ml-4">
                    <h3 className="text-2xl font-bold text-gray-900">Who We Are</h3>
                    <p className="mt-2 text-gray-600">
                        We are a diverse team of data scientists, engineers, designers, and travel experts united by a single goal: to build the future of travel. We leverage cutting-edge generative AI to analyze millions of data points, ensuring that the options we present are not just available, but perfectly suited to you.
                    </p>
                </div>
            </div>
        </div>

        {/* Team Section */}
        <div className="mt-24">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 text-center">Meet Our Leadership</h2>
          <div className="mt-10 grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((person) => (
              <div key={person.name} className="text-center">
                <img className="mx-auto h-32 w-32 rounded-full object-cover" src={person.imageUrl} alt={person.name} />
                <h3 className="mt-4 text-lg font-semibold text-gray-900">{person.name}</h3>
                <p className="text-teal-600">{person.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;