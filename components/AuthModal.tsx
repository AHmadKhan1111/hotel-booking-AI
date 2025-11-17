import React, { useState, useEffect } from 'react';
import type { User } from '../types';
import * as backend from '../services/backendService';
import { XMarkIcon, ExclamationTriangleIcon, EyeIcon, EyeSlashIcon, EnvelopeIcon } from './icons/Icons';

interface AuthModalProps {
  onClose: () => void;
  onSignIn: (user: User) => void;
  initialTab?: 'signin' | 'signup';
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose, onSignIn, initialTab }) => {
  const [view, setView] = useState<'signin' | 'signup' | 'forgot' | 'forgot_confirmation'>(initialTab || 'signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  useEffect(() => {
    setError(null);
  }, [view]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      let user: User;
      if (view === 'signup') {
        if (password.length < 6) {
          throw new Error("Password must be at least 6 characters.");
        }
        user = await backend.signUp({ name, email, password });
      } else {
        user = await backend.signIn({ email, password });
      }
      onSignIn(user);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
        if (!email) {
            throw new Error("Please enter your email address.");
        }
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        console.log(`Password reset link simulated for: ${email}`);
        setView('forgot_confirmation');
    } catch (err) {
        if (err instanceof Error) {
            setError(err.message);
        } else {
            setError('An unknown error occurred.');
        }
    } finally {
        setIsLoading(false);
    }
  };

  const handleSwitchTab = (tab: 'signin' | 'signup') => {
    setView(tab);
    setName('');
    setEmail('');
    setPassword('');
  };

  const isSignInFlow = ['signin', 'forgot', 'forgot_confirmation'].includes(view);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-md relative animate-fade-in-up" 
        onClick={(e) => e.stopPropagation()}
        style={{ animation: 'fade-in-up 0.3s ease-out' }}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition">
          <XMarkIcon className="w-6 h-6" />
        </button>
        
        <div className="p-8">
          <div className="flex border-b mb-6">
            <button 
              onClick={() => handleSwitchTab('signin')}
              className={`flex-1 py-3 text-lg font-semibold text-center transition-colors ${isSignInFlow ? 'text-teal-600 border-b-2 border-teal-600' : 'text-gray-500'}`}
            >
              Sign In
            </button>
            <button 
              onClick={() => handleSwitchTab('signup')}
              className={`flex-1 py-3 text-lg font-semibold text-center transition-colors ${view === 'signup' ? 'text-teal-600 border-b-2 border-teal-600' : 'text-gray-500'}`}
            >
              Sign Up
            </button>
          </div>
          
           {view === 'forgot' && (
            <>
              <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Reset Password</h2>
              <p className="text-center text-gray-500 mb-6">Enter your email and we'll send a link to reset your password.</p>
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700" htmlFor="email-forgot">Email Address</label>
                  <input 
                    type="email" 
                    id="email-forgot" 
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                  />
                </div>
                {error && (
                  <div className="bg-red-50 border-l-4 border-red-400 text-red-700 p-3 rounded-md flex" role="alert">
                    <ExclamationTriangleIcon className="h-5 w-5 mr-3 flex-shrink-0" />
                    <p className="text-sm">{error}</p>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:bg-teal-400 disabled:cursor-wait"
                >
                  {isLoading ? 'Sending...' : 'Send Reset Link'}
                </button>
                <div className="text-center text-sm">
                  <a href="#" onClick={(e) => { e.preventDefault(); setView('signin'); }} className="font-medium text-teal-600 hover:text-teal-700">Back to Sign In</a>
                </div>
              </form>
            </>
          )}

          {view === 'forgot_confirmation' && (
             <div className="text-center py-4">
              <EnvelopeIcon className="w-16 h-16 text-teal-500 mx-auto" />
              <h2 className="mt-4 text-2xl font-bold text-gray-900">Check Your Email</h2>
              <p className="mt-2 text-gray-600">If an account exists for <span className="font-semibold">{email}</span>, we've sent a password reset link.</p>
              <button
                onClick={() => setView('signin')}
                className="mt-6 w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-teal-600 hover:bg-teal-700"
              >
                Back to Sign In
              </button>
            </div>
          )}
          
          {(view === 'signin' || view === 'signup') && (
            <>
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
                    {view === 'signin' ? 'Welcome Back!' : 'Create Your Account'}
                </h2>
                <p className="text-center text-gray-500 mb-6">
                    {view === 'signin' ? 'Sign in to continue your journey.' : 'Get started with a free account.'}
                </p>

                <form onSubmit={handleAuthSubmit} className="space-y-4">
                    {view === 'signup' && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700" htmlFor="name">Full Name</label>
                        <input 
                        type="text" 
                        id="name" 
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required 
                        />
                    </div>
                    )}
                    <div>
                    <label className="block text-sm font-medium text-gray-700" htmlFor="email">Email Address</label>
                    <input 
                        type="email" 
                        id="email" 
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required 
                    />
                    </div>
                    <div>
                    <label className="block text-sm font-medium text-gray-700" htmlFor="password">Password</label>
                    <div className="relative mt-1">
                        <input 
                            type={isPasswordVisible ? 'text' : 'password'} 
                            id="password" 
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 pr-10"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required 
                        />
                        <button
                            type="button"
                            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700"
                            aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
                        >
                            {isPasswordVisible ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                        </button>
                    </div>
                    </div>

                    {view === 'signin' && (
                        <div className="text-right">
                            <a 
                                href="#" 
                                onClick={(e) => { e.preventDefault(); setPassword(''); setView('forgot'); }} 
                                className="text-sm font-medium text-teal-600 hover:text-teal-700"
                            >
                                Forgot Password?
                            </a>
                        </div>
                    )}

                    {error && (
                    <div className="bg-red-50 border-l-4 border-red-400 text-red-700 p-3 rounded-md flex" role="alert">
                        <ExclamationTriangleIcon className="h-5 w-5 mr-3 flex-shrink-0" />
                        <p className="text-sm">{error}</p>
                    </div>
                    )}

                    <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:bg-teal-400 disabled:cursor-wait"
                    >
                    {isLoading ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Processing...
                            </>
                        ) : view === 'signin' ? 'Sign In' : 'Create Account'}
                    </button>
                </form>
            </>
          )}
        </div>
      </div>
       <style>{`
            @keyframes fade-in-up {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .animate-fade-in-up {
                animation: fade-in-up 0.3s ease-out;
            }
        `}</style>
    </div>
  );
};

export default AuthModal;
