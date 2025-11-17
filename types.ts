// FIX: Added missing User, Booking, AuthCredentials and SignUpData types to resolve import errors.
export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Booking {
  id: string;
  hotelId: string;
  checkIn: string;
  checkOut: string;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface SignUpData extends AuthCredentials {
  name: string;
}

export interface SearchParams {
  destination: string;
  checkIn: string;
  checkOut:string;
  guests: number;
}

export interface Review {
  author: string;
  rating: number;
  comment: string;
}

export interface Hotel {
  id: string;
  name: string;
  city: string;
  pricePerNight: number;
  rating: number;
  amenities: string[];
  imageUrl: string;
  description: string;
  reviews: Review[];
  location: {
    lat: number;
    lng: number;
  };
}
