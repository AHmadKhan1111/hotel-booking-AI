import React from 'react';

const HotelCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden animate-pulse">
      <div className="relative">
        <div className="w-full h-48 bg-gray-300"></div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <div className="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-300 rounded w-1/2 mb-4"></div>
        
        <div className="h-3 bg-gray-300 rounded w-full mb-2"></div>
        <div className="h-3 bg-gray-300 rounded w-5/6 mb-4"></div>

        <div className="mt-4 pt-4 border-t border-gray-200 flex-grow">
             <div className="h-3 bg-gray-300 rounded w-full mb-2"></div>
             <div className="h-3 bg-gray-300 rounded w-1/2"></div>
        </div>
        
        <div className="mt-auto pt-4 border-t border-gray-200 flex items-center justify-between">
           <div className="h-8 bg-gray-300 rounded w-1/3"></div>
           <div className="h-10 bg-gray-300 rounded w-1/3"></div>
        </div>
      </div>
    </div>
  );
};

export default HotelCardSkeleton;