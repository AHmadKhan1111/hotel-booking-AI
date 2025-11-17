import type { Hotel, SearchParams, User, AuthCredentials, SignUpData } from '../types';

// --- API Function Simulation ---

const simulateNetworkDelay = (delay = 500) => new Promise(res => setTimeout(res, delay));

// FIX: Added simulated authentication functions and user store to resolve missing export errors.
// In a real app, this would be a database.
const users: (User & { passwordHash: string })[] = [
    { id: 'user-1', name: 'Test User', email: 'user@example.com', passwordHash: 'hashed_password123' }
];

export const signUp = async (signUpData: SignUpData): Promise<User> => {
    await simulateNetworkDelay();
    const { name, email, password } = signUpData;
    if (users.find(u => u.email === email)) {
        throw new Error("An account with this email already exists.");
    }
    const newUser: User & { passwordHash: string } = {
        id: `user-${Date.now()}`,
        name,
        email,
        // In a real app, never store plain text passwords. Hash and salt them securely.
        passwordHash: `hashed_${password}`
    };
    users.push(newUser);
    console.log('Simulated sign up, current users:', users);
    
    // Don't return password hash to the client
    const { passwordHash, ...userToReturn } = newUser;
    return userToReturn;
};

export const signIn = async (credentials: AuthCredentials): Promise<User> => {
    await simulateNetworkDelay();
    const { email, password } = credentials;
    const user = users.find(u => u.email === email);
    
    // In a real app, you would compare hashed passwords securely.
    if (!user || user.passwordHash !== `hashed_${password}`) {
        throw new Error("Invalid email or password.");
    }
    console.log('Simulated sign in for:', user.email);

    const { passwordHash, ...userToReturn } = user;
    return userToReturn;
};


/**
 * Simulates sending a booking confirmation email.
 * @param email The user's email.
 * @param bookingDetails The details of the booking.
 */
export const sendBookingConfirmationEmail = async (email: string, bookingDetails: { hotel: Hotel, searchParams: SearchParams }): Promise<void> => {
    await simulateNetworkDelay(100);
    const { hotel, searchParams } = bookingDetails;
    console.log(`
        ========================================
        SIMULATING SENDING BOOKING CONFIRMATION EMAIL
        ========================================
        To: ${email}
        Subject: Your Booking at ${hotel.name} is Confirmed!

        Hi there,

        Your booking has been successfully confirmed.
        
        Hotel: ${hotel.name}, ${hotel.city}
        Check-in: ${searchParams.checkIn}
        Check-out: ${searchParams.checkOut}
        Guests: ${searchParams.guests}

        Thank you for booking with us!
        ========================================
    `);
    // In a real app, this would use an email service API.
};
