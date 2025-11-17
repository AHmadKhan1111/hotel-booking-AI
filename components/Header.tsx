
import React, { useState, useRef, useEffect } from 'react';
import type { View } from '../App';
import type { User } from '../types';
import { BuildingOffice2Icon, UserCircleIcon, ChevronDownIcon } from './icons/Icons';

interface HeaderProps {
    onNavigate: (view: View) => void;
    currentUser: User | null;
    onSignInClick: () => void;
    onSignUpClick: () => void;
    onSignOut: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentUser, onSignInClick, onSignUpClick, onSignOut }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('SEARCH')}>
            <BuildingOffice2Icon className="h-8 w-8 text-teal-600" />
            <span className="ml-3 text-2xl font-bold text-gray-900 tracking-tight">
              Hotel Booking <span className="text-teal-600">AI</span>
            </span>
          </div>
          
          <div className="flex items-center space-x-8">
            <nav className="hidden md:flex items-center space-x-6">
                <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('SEARCH'); }} className="text-sm font-medium text-gray-600 hover:text-teal-600 transition">Home</a>
                <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('FEATURED'); }} className="text-sm font-medium text-gray-600 hover:text-teal-600 transition">Featured</a>
                <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('ABOUT'); }} className="text-sm font-medium text-gray-600 hover:text-teal-600 transition">About Us</a>
                <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('CONTACT'); }} className="text-sm font-medium text-gray-600 hover:text-teal-600 transition">Contact</a>
            </nav>
            <div className="flex items-center">
                {currentUser ? (
                    <div className="relative" ref={menuRef}>
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="flex items-center space-x-2 focus:outline-none">
                            <UserCircleIcon className="h-8 w-8 text-gray-500" />
                            <span className="hidden sm:inline font-medium text-gray-700">{currentUser.name}</span>
                            <ChevronDownIcon className={`w-4 h-4 text-gray-500 transition-transform ${isMenuOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {isMenuOpen && (
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 ring-1 ring-black ring-opacity-5">
                                <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('PROFILE'); setIsMenuOpen(false); }} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Profile</a>
                                <div className="border-t border-gray-100"></div>
                                <a href="#" onClick={(e) => { e.preventDefault(); onSignOut(); setIsMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Sign Out</a>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="flex items-center space-x-2">
                        <button onClick={onSignInClick} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-teal-600 transition">Sign In</button>
                        <button onClick={onSignUpClick} className="px-4 py-2 text-sm font-medium text-white bg-teal-600 rounded-md hover:bg-teal-700 transition">Sign Up</button>
                    </div>
                )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
