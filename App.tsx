
import React, { useState, useCallback, useEffect, useMemo } from 'react';
import type { Hotel, SearchParams, User, Booking } from './types';
import { fetchHotels, fetchFeaturedHotels } from './services/geminiService';
import * as backendService from './services/backendService';

import Header from './components/Header';
import Hero from './components/Hero';
import HotelList from './components/HotelList';
import HotelDetailModal from './components/HotelDetailModal';
import BookingConfirmation from './components/BookingConfirmation';
import Footer from './components/Footer';
import FeaturedHotels from './components/FeaturedHotels';
import PaymentModal from './components/PaymentModal';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import FeaturedHotelsPage from './components/FeaturedHotelsPage';
import HelpCenterPage from './components/HelpCenterPage';
import FAQPage from './components/FAQPage';
import CancellationPolicyPage from './components/CancellationPolicyPage';
import BookingGuidePage from './components/BookingGuidePage';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import TermsOfServicePage from './components/TermsOfServicePage';
import CookiePolicyPage from './components/CookiePolicyPage';
import AuthModal from './components/AuthModal';
import Profile from './components/Profile';
import EditBookingModal from './components/EditBookingModal';
import { ExclamationTriangleIcon } from './components/icons/Icons';

export type View = 'SEARCH' | 'RESULTS' | 'CONFIRMATION' | 'ABOUT' | 'FEATURED' | 'CONTACT' | 'HELP_CENTER' | 'FAQ' | 'CANCELLATION' | 'BOOKING_GUIDE' | 'PRIVACY' | 'TERMS' | 'COOKIE' | 'PROFILE';

const App: React.FC = () => {
  const [view, setView] = useState<View>('SEARCH');
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [featuredHotels, setFeaturedHotels] = useState<Hotel[]>([]);
  const [allHotels, setAllHotels] = useState<Map<string, Hotel>>(new Map());
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isFetchingFeatured, setIsFetchingFeatured] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [featuredError, setFeaturedError] = useState<string | null>(null);
  const [bookingDetails, setBookingDetails] = useState<{ hotel: Hotel, searchParams: SearchParams } | null>(null);
  const [detailsForPayment, setDetailsForPayment] = useState<{ hotel: Hotel, searchParams: SearchParams } | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState<boolean>(false);

  // Auth and User State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalInitialTab, setAuthModalInitialTab] = useState<'signin' | 'signup'>('signin');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);

  const addHotelsToMasterList = useCallback((newHotels: Hotel[]) => {
      setAllHotels(prev => {
          const newMap = new Map(prev);
          newHotels.forEach(hotel => {
              if (!newMap.has(hotel.id)) {
                  newMap.set(hotel.id, hotel);
              }
          });
          return newMap;
      });
  }, []);

  const loadFeatured = useCallback(async () => {
    setIsFetchingFeatured(true);
    setFeaturedError(null);
    try {
        const results = await fetchFeaturedHotels();
        setFeaturedHotels(results);
        addHotelsToMasterList(results);
    } catch (err) {
        if (err instanceof Error) {
            setFeaturedError(err.message);
        } else {
            setFeaturedError('An unknown error occurred while loading recommendations.');
        }
        console.error(err);
    } finally {
        setIsFetchingFeatured(false);
    }
  }, [addHotelsToMasterList]);

  useEffect(() => {
    loadFeatured();
  }, [loadFeatured]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleSearch = useCallback(async (searchParams: SearchParams) => {
    setIsLoading(true);
    setError(null);
    setHotels([]);
    setView('RESULTS');
    try {
      const results = await fetchHotels(searchParams);
      setHotels(results);
      addHotelsToMasterList(results);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred. Please try again.');
      }
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [addHotelsToMasterList]);

  const handleSelectHotel = (hotel: Hotel) => {
    setSelectedHotel(hotel);
  };

  const handleCloseModal = () => {
    setSelectedHotel(null);
  };

  const handleProceedToPayment = (hotel: Hotel, searchParams: SearchParams) => {
    setDetailsForPayment({ hotel, searchParams });
    setSelectedHotel(null);
    setIsPaymentModalOpen(true);
  };

  const handlePaymentSuccess = async (email: string) => {
    if (detailsForPayment) {
      setBookingDetails(detailsForPayment);
      await backendService.sendBookingConfirmationEmail(email, detailsForPayment);
      
      if (currentUser) {
          const newBooking: Booking = {
              id: `booking-${Date.now()}`,
              hotelId: detailsForPayment.hotel.id,
              checkIn: detailsForPayment.searchParams.checkIn,
              checkOut: detailsForPayment.searchParams.checkOut,
          };
          setBookings(prev => [...prev, newBooking]);
      }
      
      setView('CONFIRMATION');
    }
    setIsPaymentModalOpen(false);
    setDetailsForPayment(null);
  };
  
  const handleNavigate = (targetView: View) => {
    window.scrollTo(0, 0);
    if (targetView === 'SEARCH') {
        setHotels([]);
        setSelectedHotel(null);
        setBookingDetails(null);
        setError(null);
    }
    setView(targetView);
  };

  const handleSignInClick = () => {
      setAuthModalInitialTab('signin');
      setIsAuthModalOpen(true);
  };
  const handleSignUpClick = () => {
      setAuthModalInitialTab('signup');
      setIsAuthModalOpen(true);
  };
  const handleSignInSuccess = (user: User) => {
      setCurrentUser(user);
      setIsAuthModalOpen(false);
  };
  const handleSignOut = async () => {
      setCurrentUser(null);
      setFavorites([]);
      setBookings([]);
      setView('SEARCH');
      console.log("User signed out.");
  };

  const handleToggleFavorite = (hotelId: string) => {
      if (!currentUser) {
          handleSignInClick();
          return;
      }
      setFavorites(prev => 
          prev.includes(hotelId)
              ? prev.filter(id => id !== hotelId)
              : [...prev, hotelId]
      );
  };
  
  const handleUpdateUser = (updatedUser: User) => {
      setCurrentUser(updatedUser);
  };

  const handleDeleteAccount = () => {
      if (window.confirm("Are you sure? This action is permanent and cannot be undone.")) {
          handleSignOut();
      }
  };

  const handleUpdateBooking = (updatedBooking: Booking) => {
      setBookings(bookings.map(b => b.id === updatedBooking.id ? updatedBooking : b));
      setEditingBooking(null);
  };

  const handleDeleteBooking = (bookingId: string) => {
      setBookings(bookings.filter(b => b.id !== bookingId));
  };

  const bookedHotelIds = useMemo(() => new Set(bookings.map(b => b.hotelId)), [bookings]);
  const favoriteHotels = useMemo(() => favorites.map(id => Array.from(allHotels.values()).find(h => h.id === id)).filter(Boolean) as Hotel[], [favorites, allHotels]);
  const editingBookingHotel = useMemo(() => editingBooking ? allHotels.get(editingBooking.hotelId) : null, [editingBooking, allHotels]);

  const renderView = () => {
    switch(view) {
        case 'SEARCH':
            return (
                <>
                    <Hero onSearch={handleSearch} isLoading={isLoading} />
                    <div className="container mx-auto px-4 py-8">
                    {featuredError ? (
                        <div className="text-center py-16 px-4 border-2 border-dashed border-red-300 rounded-lg bg-red-50">
                            <ExclamationTriangleIcon className="w-12 h-12 mx-auto text-red-400" />
                            <h3 className="mt-2 text-lg font-medium text-red-900">Failed to Load Recommendations</h3>
                            <p className="mt-1 text-sm text-red-700 max-w-md mx-auto">{featuredError}</p>
                            <div className="mt-6">
                                <button
                                    type="button"
                                    onClick={loadFeatured}
                                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
                                >
                                    Try Again
                                </button>
                            </div>
                        </div>
                    ) : (
                        <FeaturedHotels 
                            hotels={featuredHotels} 
                            onSelectHotel={handleSelectHotel}
                            isLoading={isFetchingFeatured}
                            favorites={favorites}
                            onToggleFavorite={handleToggleFavorite}
                            bookedHotelIds={bookedHotelIds}
                        />
                    )}
                    </div>
                </>
            );
        case 'RESULTS':
            return (
                <div className="container mx-auto px-4 py-8">
                    {error && (
                         <div className="bg-red-50 border-l-4 border-red-400 text-red-800 p-4 rounded-md my-4 flex items-start" role="alert">
                            <ExclamationTriangleIcon className="h-6 w-6 mr-3 flex-shrink-0" />
                            <div>
                                <p className="font-bold">Search Error</p>
                                <p>{error}</p>
                            </div>
                        </div>
                    )}
                    <HotelList 
                        hotels={hotels} 
                        isLoading={isLoading}
                        onSelectHotel={handleSelectHotel} 
                        favorites={favorites}
                        onToggleFavorite={handleToggleFavorite}
                        bookedHotelIds={bookedHotelIds}
                    />
                </div>
            );
        case 'CONFIRMATION':
            return bookingDetails ? <BookingConfirmation bookingDetails={bookingDetails} onNewSearch={() => handleNavigate('SEARCH')} /> : null;
        case 'PROFILE':
             return currentUser ? (
                <Profile 
                    user={currentUser}
                    onUpdate={handleUpdateUser}
                    onDelete={handleDeleteAccount}
                    onBack={() => handleNavigate('SEARCH')}
                    favoriteHotels={favoriteHotels}
                    favorites={favorites}
                    onSelectHotel={handleSelectHotel}
                    onToggleFavorite={handleToggleFavorite}
                    bookedHotelIds={Array.from(bookedHotelIds)}
                    bookings={bookings}
                    allHotels={Array.from(allHotels.values())}
                    onEditBooking={setEditingBooking}
                    onDeleteBooking={handleDeleteBooking}
                />
            ) : null;
        case 'ABOUT':
            return <AboutPage />;
        case 'FEATURED':
            return (
                <FeaturedHotelsPage
                    hotels={featuredHotels}
                    isLoading={isFetchingFeatured}
                    error={featuredError}
                    onSelectHotel={handleSelectHotel}
                    favorites={favorites}
                    onToggleFavorite={handleToggleFavorite}
                    bookedHotelIds={bookedHotelIds}
                />
            );
        case 'CONTACT':
            return <ContactPage />;
        case 'HELP_CENTER':
            return <HelpCenterPage />;
        case 'FAQ':
            return <FAQPage />;
        case 'CANCELLATION':
            return <CancellationPolicyPage />;
        case 'BOOKING_GUIDE':
            return <BookingGuidePage />;
        case 'PRIVACY':
            return <PrivacyPolicyPage />;
        case 'TERMS':
            return <TermsOfServicePage />;
        case 'COOKIE':
            return <CookiePolicyPage />;
        default:
            return null;
    }
  }

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      <Header 
        onNavigate={handleNavigate}
        currentUser={currentUser}
        onSignInClick={handleSignInClick}
        onSignUpClick={handleSignUpClick}
        onSignOut={handleSignOut}
      />
      <main className="flex-grow">
        {renderView()}

        {selectedHotel && (
          <HotelDetailModal
            hotel={selectedHotel}
            onClose={handleCloseModal}
            onBookNow={(searchParams) => handleProceedToPayment(selectedHotel, searchParams)}
            isFavorited={favorites.includes(selectedHotel.id)}
            onToggleFavorite={handleToggleFavorite}
            isBooked={bookedHotelIds.has(selectedHotel.id)}
          />
        )}
        
        {isPaymentModalOpen && detailsForPayment && (
            <PaymentModal
                bookingDetails={detailsForPayment}
                onClose={() => setIsPaymentModalOpen(false)}
                onPaymentSuccess={handlePaymentSuccess}
            />
        )}

        {isAuthModalOpen && (
            <AuthModal 
                onClose={() => setIsAuthModalOpen(false)}
                onSignIn={handleSignInSuccess}
                initialTab={authModalInitialTab}
            />
        )}

        {editingBooking && editingBookingHotel && (
            <EditBookingModal 
                booking={editingBooking}
                hotel={editingBookingHotel}
                onClose={() => setEditingBooking(null)}
                onSave={handleUpdateBooking}
            />
        )}

      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
