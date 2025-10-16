export interface TimeSlot {
  time: string;
  description: string;
}

export interface DayItinerary {
  dayNumber: number;
  date: string;
  title: string;
  image: string;
  timeSlots: TimeSlot[];
}

export interface TripDetails {
  departureFrom: string;
  departure: string;
  arrival: string;
  destination: string;
  numberOfTravelers: string;
}

export interface Flight {
  date: string;
  flightNumber: string;
  from: string;
  to: string;
}

export interface HotelBooking {
  city: string;
  checkIn: string;
  checkOut: string;
  nights: string;
  hotelName: string;
}

export interface ServiceItem {
  service: string;
  detail: string;
}

export interface ImportantNote {
  point: string;
  detail: string;
}

export interface InclusionItem {
  category: string;
  count: string;
  details: string;
  status: string;
}

export interface Activity {
  city: string;
  activity: string;
  type: string;
  timeRequired: string;
}

export interface PaymentPlan {
  totalAmount: string;
  tcs: string;
  installments: Installment[];
}

export interface Installment {
  installment: string;
  amount: string;
  dueDate: string;
}

export interface VisaDetails {
  visaType: string;
  validity: string;
  processingDate: string;
}

export interface ItineraryData {
  tripDetails: TripDetails;
  days: DayItinerary[];
  flights: Flight[];
  hotelBookings: HotelBooking[];
  hotelNotes: string[];
  scopeOfService: ServiceItem[];
  importantNotes: ImportantNote[];
  inclusions: InclusionItem[];
  transferPolicy: string;
  activities: Activity[];
  paymentPlan: PaymentPlan;
  visaDetails: VisaDetails;
  termsAndConditions: string;
}

