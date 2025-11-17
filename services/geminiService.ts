import { GoogleGenAI, Type } from "@google/genai";
import type { Hotel, SearchParams } from '../types';

/**
 * Checks for the API key and returns an initialized GoogleGenAI instance.
 * Throws a detailed, user-friendly error if the API key is missing.
 */
const getAiInstance = () => {
  const API_KEY = process.env.API_KEY;
  if (!API_KEY) {
    throw new Error("API Key not found. Please set the API_KEY environment variable in your project's secrets. You can obtain a key from Google AI Studio.");
  }
  return new GoogleGenAI({ apiKey: API_KEY });
};

const hotelSchema = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING, description: "A unique ID for the hotel, e.g., hotel-123" },
    name: { type: Type.STRING, description: "The name of the hotel." },
    city: { type: Type.STRING, description: "The city where the hotel is located." },
    pricePerNight: { type: Type.NUMBER, description: "The price per night in USD." },
    rating: { type: Type.NUMBER, description: "The hotel's rating out of 5, e.g., 4.5." },
    amenities: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of key amenities, e.g., 'Free WiFi', 'Swimming Pool'."
    },
    imageUrl: { type: Type.STRING, description: "A placeholder image URL from picsum.photos with a unique seed, e.g., https://picsum.photos/seed/hotelname/800/600" },
    description: { type: Type.STRING, description: "A brief, enticing description of the hotel." },
    reviews: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          author: { type: Type.STRING },
          rating: { type: Type.NUMBER },
          comment: { type: Type.STRING }
        },
        required: ["author", "rating", "comment"]
      },
      description: "A list of 2-3 sample customer reviews."
    },
    location: {
      type: Type.OBJECT,
      description: "An object with the geographical coordinates of the hotel.",
      properties: {
        lat: { type: Type.NUMBER, description: "Latitude, e.g., 40.7128" },
        lng: { type: Type.NUMBER, description: "Longitude, e.g., -74.0060" }
      },
      required: ["lat", "lng"]
    }
  },
  required: ["id", "name", "city", "pricePerNight", "rating", "amenities", "imageUrl", "description", "reviews", "location"]
};

export const fetchHotels = async (params: SearchParams): Promise<Hotel[]> => {
  const { destination, checkIn, checkOut, guests } = params;

  const prompt = `
    Generate a list of 8 fictional but realistic-looking hotels available in ${destination} for ${guests} guest(s) from ${checkIn} to ${checkOut}.
    For each hotel, provide a unique ID, name, city, price per night, a rating between 3.5 and 5.0, a list of 4-6 popular amenities, a detailed description, a unique placeholder image URL from picsum.photos (e.g., https://picsum.photos/seed/unique-hotel-name/800/600), 2-3 sample reviews, and realistic latitude/longitude coordinates within ${destination}.
    Ensure the city for each hotel is exactly ${destination}.
    The response must be a valid JSON array.
  `;

  try {
    const ai = getAiInstance();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: hotelSchema,
        },
      },
    });
    
    const jsonStr = response.text.trim();
    const hotels: Hotel[] = JSON.parse(jsonStr);

    return hotels;

  } catch (error) {
    console.error("Error fetching hotels from Gemini API:", error);
    if (error instanceof Error) {
        // Re-throw the original error, which might be the user-friendly API key error.
        throw error;
    }
    // Fallback for non-Error objects
    throw new Error("An unknown error occurred while generating hotel data.");
  }
};

export const fetchFeaturedHotels = async (): Promise<Hotel[]> => {
  const prompt = `
    Generate a list of 4 featured fictional but realistic-looking hotels in popular global tourist destinations like Paris, Tokyo, Rome, or Bali.
    For each hotel, provide a unique ID, name, city, price per night, a rating between 4.5 and 5.0, a list of 4-6 popular amenities, a detailed description, a unique placeholder image URL from picsum.photos (e.g., https://picsum.photos/seed/unique-hotel-name/800/600), 2-3 sample reviews, and realistic latitude/longitude coordinates within that city.
    The response must be a valid JSON array.
  `;

  try {
    const ai = getAiInstance();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: hotelSchema,
        },
      },
    });
    
    const jsonStr = response.text.trim();
    const hotels: Hotel[] = JSON.parse(jsonStr);

    return hotels;

  } catch (error) {
    console.error("Error fetching featured hotels from Gemini API:", error);
     if (error instanceof Error) {
        // Re-throw the original error, which might be the user-friendly API key error.
        throw error;
    }
    // Fallback for non-Error objects
    throw new Error("An unknown error occurred while generating featured hotel data.");
  }
};