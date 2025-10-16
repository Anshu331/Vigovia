import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ItineraryData } from '../types/itinerary';

interface ItineraryContextType {
  itineraryData: ItineraryData;
  updateItineraryData: (data: Partial<ItineraryData>) => void;
  resetItineraryData: () => void;
}

const defaultItineraryData: ItineraryData = {
  tripDetails: {
    departureFrom: 'Mumbai',
    departure: '31/10/2025',
    arrival: '01/11/2025',
    destination: 'Singapore',
    numberOfTravelers: '4',
  },
  days: [
    {
      dayNumber: 1,
      date: '27th November',
      title: 'Arrival In Singapore & City Exploration',
      image: '/ellipse-1847.png',
      timeSlots: [
        { time: 'Morning', description: 'Arrive In Singapore. Transfer From Airport To Hotel.' },
        { time: 'Afternoon', description: 'Check Into Your Hotel. \nvisit Marina Bay Sands Sky Park (2-3 Hours). \noptional: Stroll Along Marina Bay Waterfront Promenade Or Helix Bridge.' },
        { time: 'Evening', description: 'Explore Gardens By The Bay, Including Super Tree Grove (3-4 Hours)' },
      ],
    },
  ],
  flights: [
    { date: "Thu 10 Jan'24", flightNumber: 'ax-123', from: 'Delhi (del)', to: 'Singapore (sin)' },
  ],
  hotelBookings: [
    {
      city: 'Singapore',
      checkIn: '24/02/2024',
      checkOut: '24/02/2024',
      nights: '2',
      hotelName: 'Super Townhouse Oak\nvashi Formerly Blue Diamond',
    },
  ],
  hotelNotes: [
    '1. All Hotels Are Tentative And Can Be Replaced With Similar.',
    '2. Breakfast Included For All Hotel Stays.',
    '3. All Hotels Will Be 4* And Above Category',
    'A maximum occupancy of 2 people/room is allowed in most hotels.',
  ],
  scopeOfService: [
    { service: 'Flight Tickets And Hotel Vouchers', detail: 'Delivered 3 Days Post Full Payment' },
    { service: 'Web Check-in', detail: 'Boarding Pass Delivery Via Email/whatsapp' },
    { service: 'Support', detail: 'Chat Support – Response Time: 4 Hours' },
    { service: 'Cancellation Support', detail: 'Provided' },
    { service: 'Trip Support', detail: 'Response Time: 5 Minutes' },
  ],
  importantNotes: [
    {
      point: 'Airlines Standard Policy',
      detail: 'In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable\nComponent Cannot Be Reimbursed At Any  Cost.',
    },
    {
      point: 'Flight/hotel Cancellation',
      detail: 'In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable\nComponent Cannot Be Reimbursed At Any  Cost.',
    },
    {
      point: 'Trip Insurance',
      detail: 'In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable\nComponent Cannot Be Reimbursed At Any  Cost.',
    },
  ],
  inclusions: [
    {
      category: 'Flight',
      count: '2',
      details: 'All Flights Mentioned',
      status: 'Awaiting  Confirmation',
    },
    {
      category: 'Hotel',
      count: '2',
      details: 'Airport To Hotel - Hotel To Attractions - Day Trips If Any',
      status: 'Included',
    },
  ],
  transferPolicy: 'If Any Transfer Is Delayed Beyond 15 Minutes, Customers May Book An App-based Or Radio Taxi And Claim A Refund For That Specific Leg.',
  activities: [
    {
      city: 'Rio De Janeiro',
      activity: 'Sydney Harbour Cruise & Taronga  Zoo',
      type: 'Nature/sightseeing',
      timeRequired: '2-3 Hours',
    },
  ],
  paymentPlan: {
    totalAmount: '₹ 9,00,000 For 3 Pax (inclusive Of Gst)',
    tcs: 'Not Collected',
    installments: [
      { installment: 'Installment 1', amount: ' ₹3,50,000', dueDate: 'Initial Payment' },
      { installment: 'Installment 2', amount: ' ₹4,00,000', dueDate: 'Post Visa Approval' },
      { installment: 'Installment 3', amount: 'Remaining', dueDate: '20 Days Before Departure' },
    ],
  },
  visaDetails: {
    visaType: '123456',
    validity: '123456',
    processingDate: '123456',
  },
  termsAndConditions: 'https://example.com/terms',
};

const ItineraryContext = createContext<ItineraryContextType | undefined>(undefined);

export const ItineraryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [itineraryData, setItineraryData] = useState<ItineraryData>(defaultItineraryData);

  const updateItineraryData = (data: Partial<ItineraryData>) => {
    setItineraryData((prev) => ({ ...prev, ...data }));
  };

  const resetItineraryData = () => {
    setItineraryData(defaultItineraryData);
  };

  return (
    <ItineraryContext.Provider value={{ itineraryData, updateItineraryData, resetItineraryData }}>
      {children}
    </ItineraryContext.Provider>
  );
};

export const useItinerary = () => {
  const context = useContext(ItineraryContext);
  if (context === undefined) {
    throw new Error('useItinerary must be used within an ItineraryProvider');
  }
  return context;
};

