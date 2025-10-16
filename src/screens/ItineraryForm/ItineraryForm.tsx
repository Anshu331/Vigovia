import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useItinerary } from '../../context/ItineraryContext';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { DayItinerary, Flight, HotelBooking, ServiceItem, ImportantNote, InclusionItem, Activity, Installment } from '../../types/itinerary';

export const ItineraryForm = (): JSX.Element => {
  const { itineraryData, updateItineraryData } = useItinerary();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState(0);

  const sections = [
    'Trip Details',
    'Daily Itinerary',
    'Flights',
    'Hotels',
    'Services',
    'Important Notes',
    'Inclusions',
    'Activities',
    'Payment Plan',
    'Visa Details',
  ];

  const handlePreview = () => {
    navigate('/preview');
  };

  // Trip Details Handlers
  const handleTripDetailsChange = (field: string, value: string) => {
    updateItineraryData({
      tripDetails: { ...itineraryData.tripDetails, [field]: value },
    });
  };

  // Days Handlers
  const addDay = () => {
    const newDay: DayItinerary = {
      dayNumber: itineraryData.days.length + 1,
      date: '',
      title: '',
      image: '/ellipse-1847.png',
      timeSlots: [
        { time: 'Morning', description: '' },
        { time: 'Afternoon', description: '' },
        { time: 'Evening', description: '' },
      ],
    };
    updateItineraryData({ days: [...itineraryData.days, newDay] });
  };

  const removeDay = (index: number) => {
    if (itineraryData.days.length === 1) {
      alert('You must have at least one day in your itinerary');
      return;
    }
    const newDays = itineraryData.days.filter((_, i) => i !== index);
    // Renumber days
    const renumberedDays = newDays.map((day, idx) => ({ ...day, dayNumber: idx + 1 }));
    updateItineraryData({ days: renumberedDays });
  };

  const updateDay = (index: number, field: string, value: string) => {
    const newDays = [...itineraryData.days];
    newDays[index] = { ...newDays[index], [field]: value };
    updateItineraryData({ days: newDays });
  };

  const updateTimeSlot = (dayIndex: number, slotIndex: number, value: string) => {
    const newDays = [...itineraryData.days];
    newDays[dayIndex].timeSlots[slotIndex].description = value;
    updateItineraryData({ days: newDays });
  };

  // Flight Handlers
  const addFlight = () => {
    const newFlight: Flight = { date: '', flightNumber: '', from: '', to: '' };
    updateItineraryData({ flights: [...itineraryData.flights, newFlight] });
  };

  const removeFlight = (index: number) => {
    const newFlights = itineraryData.flights.filter((_, i) => i !== index);
    updateItineraryData({ flights: newFlights });
  };

  const updateFlight = (index: number, field: string, value: string) => {
    const newFlights = [...itineraryData.flights];
    newFlights[index] = { ...newFlights[index], [field]: value };
    updateItineraryData({ flights: newFlights });
  };

  // Hotel Handlers
  const addHotel = () => {
    const newHotel: HotelBooking = { city: '', checkIn: '', checkOut: '', nights: '', hotelName: '' };
    updateItineraryData({ hotelBookings: [...itineraryData.hotelBookings, newHotel] });
  };

  const removeHotel = (index: number) => {
    const newHotels = itineraryData.hotelBookings.filter((_, i) => i !== index);
    updateItineraryData({ hotelBookings: newHotels });
  };

  const updateHotel = (index: number, field: string, value: string) => {
    const newHotels = [...itineraryData.hotelBookings];
    newHotels[index] = { ...newHotels[index], [field]: value };
    updateItineraryData({ hotelBookings: newHotels });
  };

  // Service Handlers
  const addService = () => {
    const newService: ServiceItem = { service: '', detail: '' };
    updateItineraryData({ scopeOfService: [...itineraryData.scopeOfService, newService] });
  };

  const removeService = (index: number) => {
    const newServices = itineraryData.scopeOfService.filter((_, i) => i !== index);
    updateItineraryData({ scopeOfService: newServices });
  };

  const updateService = (index: number, field: 'service' | 'detail', value: string) => {
    const newServices = [...itineraryData.scopeOfService];
    newServices[index] = { ...newServices[index], [field]: value };
    updateItineraryData({ scopeOfService: newServices });
  };

  // Important Notes Handlers
  const addNote = () => {
    const newNote: ImportantNote = { point: '', detail: '' };
    updateItineraryData({ importantNotes: [...itineraryData.importantNotes, newNote] });
  };

  const removeNote = (index: number) => {
    const newNotes = itineraryData.importantNotes.filter((_, i) => i !== index);
    updateItineraryData({ importantNotes: newNotes });
  };

  const updateNote = (index: number, field: 'point' | 'detail', value: string) => {
    const newNotes = [...itineraryData.importantNotes];
    newNotes[index] = { ...newNotes[index], [field]: value };
    updateItineraryData({ importantNotes: newNotes });
  };

  // Inclusion Handlers
  const addInclusion = () => {
    const newInclusion: InclusionItem = { category: '', count: '', details: '', status: '' };
    updateItineraryData({ inclusions: [...itineraryData.inclusions, newInclusion] });
  };

  const removeInclusion = (index: number) => {
    const newInclusions = itineraryData.inclusions.filter((_, i) => i !== index);
    updateItineraryData({ inclusions: newInclusions });
  };

  const updateInclusion = (index: number, field: keyof InclusionItem, value: string) => {
    const newInclusions = [...itineraryData.inclusions];
    newInclusions[index] = { ...newInclusions[index], [field]: value };
    updateItineraryData({ inclusions: newInclusions });
  };

  // Activity Handlers
  const addActivity = () => {
    const newActivity: Activity = { city: '', activity: '', type: '', timeRequired: '' };
    updateItineraryData({ activities: [...itineraryData.activities, newActivity] });
  };

  const removeActivity = (index: number) => {
    const newActivities = itineraryData.activities.filter((_, i) => i !== index);
    updateItineraryData({ activities: newActivities });
  };

  const updateActivity = (index: number, field: keyof Activity, value: string) => {
    const newActivities = [...itineraryData.activities];
    newActivities[index] = { ...newActivities[index], [field]: value };
    updateItineraryData({ activities: newActivities });
  };

  // Payment Plan Handlers
  const handlePaymentChange = (field: 'totalAmount' | 'tcs', value: string) => {
    updateItineraryData({
      paymentPlan: { ...itineraryData.paymentPlan, [field]: value },
    });
  };

  const addInstallment = () => {
    const newInstallment: Installment = { installment: '', amount: '', dueDate: '' };
    updateItineraryData({
      paymentPlan: {
        ...itineraryData.paymentPlan,
        installments: [...itineraryData.paymentPlan.installments, newInstallment],
      },
    });
  };

  const removeInstallment = (index: number) => {
    const newInstallments = itineraryData.paymentPlan.installments.filter((_, i) => i !== index);
    updateItineraryData({
      paymentPlan: { ...itineraryData.paymentPlan, installments: newInstallments },
    });
  };

  const updateInstallment = (index: number, field: keyof Installment, value: string) => {
    const newInstallments = [...itineraryData.paymentPlan.installments];
    newInstallments[index] = { ...newInstallments[index], [field]: value };
    updateItineraryData({
      paymentPlan: { ...itineraryData.paymentPlan, installments: newInstallments },
    });
  };

  // Visa Details Handler
  const handleVisaChange = (field: keyof typeof itineraryData.visaDetails, value: string) => {
    updateItineraryData({
      visaDetails: { ...itineraryData.visaDetails, [field]: value },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex flex-col items-center gap-4 mb-6">
            <div className="text-5xl [text-shadow:1.31px_1.75px_0.92px_#00000087] [font-family:'Red_Rose',Helvetica] font-normal">
              <span className="text-[#321e5d]">vi</span>
              <span className="text-[#936fe0]">go</span>
              <span className="text-[#321e5d]">via</span>
            </div>
            <div className="[font-family:'Red_Hat_Text',Helvetica] font-medium text-[#321e5d] text-sm">
              PLAN.PACK.GO
            </div>
          </div>
          <h1 className="text-4xl font-bold text-[#321e5d] mb-2">Itinerary Builder</h1>
          <p className="text-lg text-gray-600">Create your perfect travel itinerary</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Navigation - Desktop */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <Card className="sticky top-8 shadow-lg">
              <CardContent className="p-4">
                <nav className="space-y-2">
                  {sections.map((section, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveSection(index)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all font-medium ${
                        activeSection === index
                          ? 'bg-[#541b9b] text-white shadow-md'
                          : 'hover:bg-purple-100 text-gray-700'
                      }`}
                    >
                      {index + 1}. {section}
                    </button>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Mobile Section Selector */}
          <div className="lg:hidden w-full">
            <select
              value={activeSection}
              onChange={(e) => setActiveSection(Number(e.target.value))}
              className="w-full px-4 py-3 border-2 border-[#541b9b] rounded-lg font-medium text-lg"
            >
              {sections.map((section, index) => (
                <option key={index} value={index}>
                  {index + 1}. {section}
                </option>
              ))}
            </select>
          </div>

          {/* Main Form Content */}
          <div className="flex-1">
            <Card className="shadow-lg">
              <CardContent className="p-6 md:p-8">
                {/* Trip Details Section */}
                {activeSection === 0 && (
                  <div className="space-y-6">
                    <h2 className="text-3xl font-bold text-[#321e5d] mb-6 border-b-2 border-[#541b9b] pb-2">
                      ✈️ Trip Details
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Departure From *</label>
                        <input
                          type="text"
                          value={itineraryData.tripDetails.departureFrom}
                          onChange={(e) => handleTripDetailsChange('departureFrom', e.target.value)}
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                          placeholder="e.g., Mumbai"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Destination *</label>
                        <input
                          type="text"
                          value={itineraryData.tripDetails.destination}
                          onChange={(e) => handleTripDetailsChange('destination', e.target.value)}
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                          placeholder="e.g., Singapore"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Departure Date *</label>
                        <input
                          type="text"
                          value={itineraryData.tripDetails.departure}
                          onChange={(e) => handleTripDetailsChange('departure', e.target.value)}
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                          placeholder="DD/MM/YYYY"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Arrival Date *</label>
                        <input
                          type="text"
                          value={itineraryData.tripDetails.arrival}
                          onChange={(e) => handleTripDetailsChange('arrival', e.target.value)}
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                          placeholder="DD/MM/YYYY"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-bold text-gray-700 mb-2">Number of Travelers *</label>
                        <input
                          type="text"
                          value={itineraryData.tripDetails.numberOfTravelers}
                          onChange={(e) => handleTripDetailsChange('numberOfTravelers', e.target.value)}
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                          placeholder="e.g., 4"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Daily Itinerary Section */}
                {activeSection === 1 && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center mb-6 border-b-2 border-[#541b9b] pb-2">
                      <h2 className="text-3xl font-bold text-[#321e5d]">📅 Daily Itinerary</h2>
                      <Button onClick={addDay} className="bg-[#541b9b] hover:bg-[#541b9b]/90">
                        + Add Day
                      </Button>
                    </div>

                    <div className="space-y-6">
                      {itineraryData.days.map((day, dayIndex) => (
                        <Card key={dayIndex} className="border-2 border-[#321e5d]/30 shadow-md">
                          <CardContent className="p-6">
                            <div className="flex justify-between items-center mb-6">
                              <h3 className="text-2xl font-bold text-[#321e5d]">Day {day.dayNumber}</h3>
                              {itineraryData.days.length > 1 && (
                                <Button
                                  onClick={() => removeDay(dayIndex)}
                                  variant="destructive"
                                  size="sm"
                                >
                                  ✕ Remove
                                </Button>
                              )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                              <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Date *</label>
                                <input
                                  type="text"
                                  value={day.date}
                                  onChange={(e) => updateDay(dayIndex, 'date', e.target.value)}
                                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                  placeholder="e.g., 27th November"
                                />
                              </div>

                              <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Title *</label>
                                <input
                                  type="text"
                                  value={day.title}
                                  onChange={(e) => updateDay(dayIndex, 'title', e.target.value)}
                                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                  placeholder="e.g., City Exploration"
                                />
                              </div>
                            </div>

                            <div className="space-y-4">
                              {day.timeSlots.map((slot, slotIndex) => (
                                <div key={slotIndex}>
                                  <label className="block text-sm font-bold text-gray-700 mb-2">
                                    {slot.time} Activities
                                  </label>
                                  <textarea
                                    value={slot.description}
                                    onChange={(e) => updateTimeSlot(dayIndex, slotIndex, e.target.value)}
                                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                    rows={3}
                                    placeholder={`Enter ${slot.time.toLowerCase()} activities...`}
                                  />
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {/* Flights Section */}
                {activeSection === 2 && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center mb-6 border-b-2 border-[#541b9b] pb-2">
                      <h2 className="text-3xl font-bold text-[#321e5d]">✈️ Flights</h2>
                      <Button onClick={addFlight} className="bg-[#541b9b] hover:bg-[#541b9b]/90">
                        + Add Flight
                      </Button>
                    </div>

                    {itineraryData.flights.map((flight, index) => (
                      <Card key={index} className="border-2 border-[#321e5d]/30 shadow-md">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-[#321e5d]">Flight {index + 1}</h3>
                            <Button
                              onClick={() => removeFlight(index)}
                              variant="destructive"
                              size="sm"
                            >
                              ✕ Remove
                            </Button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Date *</label>
                              <input
                                type="text"
                                value={flight.date}
                                onChange={(e) => updateFlight(index, 'date', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., Thu 10 Jan'24"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Flight Number *</label>
                              <input
                                type="text"
                                value={flight.flightNumber}
                                onChange={(e) => updateFlight(index, 'flightNumber', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., ax-123"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">From *</label>
                              <input
                                type="text"
                                value={flight.from}
                                onChange={(e) => updateFlight(index, 'from', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., Delhi (del)"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">To *</label>
                              <input
                                type="text"
                                value={flight.to}
                                onChange={(e) => updateFlight(index, 'to', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., Singapore (sin)"
                              />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {/* Hotels Section */}
                {activeSection === 3 && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center mb-6 border-b-2 border-[#541b9b] pb-2">
                      <h2 className="text-3xl font-bold text-[#321e5d]">🏨 Hotel Bookings</h2>
                      <Button onClick={addHotel} className="bg-[#541b9b] hover:bg-[#541b9b]/90">
                        + Add Hotel
                      </Button>
                    </div>

                    {itineraryData.hotelBookings.map((hotel, index) => (
                      <Card key={index} className="border-2 border-[#321e5d]/30 shadow-md">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-[#321e5d]">Hotel {index + 1}</h3>
                            <Button
                              onClick={() => removeHotel(index)}
                              variant="destructive"
                              size="sm"
                            >
                              ✕ Remove
                            </Button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">City *</label>
                              <input
                                type="text"
                                value={hotel.city}
                                onChange={(e) => updateHotel(index, 'city', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., Singapore"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Number of Nights *</label>
                              <input
                                type="text"
                                value={hotel.nights}
                                onChange={(e) => updateHotel(index, 'nights', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., 2"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Check-in Date *</label>
                              <input
                                type="text"
                                value={hotel.checkIn}
                                onChange={(e) => updateHotel(index, 'checkIn', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="DD/MM/YYYY"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Check-out Date *</label>
                              <input
                                type="text"
                                value={hotel.checkOut}
                                onChange={(e) => updateHotel(index, 'checkOut', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="DD/MM/YYYY"
                              />
                            </div>

                            <div className="md:col-span-2">
                              <label className="block text-sm font-bold text-gray-700 mb-2">Hotel Name *</label>
                              <input
                                type="text"
                                value={hotel.hotelName}
                                onChange={(e) => updateHotel(index, 'hotelName', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., Super Townhouse Oak"
                              />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {/* Services Section */}
                {activeSection === 4 && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center mb-6 border-b-2 border-[#541b9b] pb-2">
                      <h2 className="text-3xl font-bold text-[#321e5d]">🛎️ Scope of Service</h2>
                      <Button onClick={addService} className="bg-[#541b9b] hover:bg-[#541b9b]/90">
                        + Add Service
                      </Button>
                    </div>

                    {itineraryData.scopeOfService.map((item, index) => (
                      <Card key={index} className="border-2 border-[#321e5d]/30 shadow-md">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-[#321e5d]">Service {index + 1}</h3>
                            <Button onClick={() => removeService(index)} variant="destructive" size="sm">
                              ✕ Remove
                            </Button>
                          </div>

                          <div className="grid grid-cols-1 gap-4">
                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Service Name *</label>
                              <input
                                type="text"
                                value={item.service}
                                onChange={(e) => updateService(index, 'service', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., Flight Tickets And Hotel Vouchers"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Details *</label>
                              <textarea
                                value={item.detail}
                                onChange={(e) => updateService(index, 'detail', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                rows={2}
                                placeholder="e.g., Delivered 3 Days Post Full Payment"
                              />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {/* Important Notes Section */}
                {activeSection === 5 && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center mb-6 border-b-2 border-[#541b9b] pb-2">
                      <h2 className="text-3xl font-bold text-[#321e5d]">⚠️ Important Notes</h2>
                      <Button onClick={addNote} className="bg-[#541b9b] hover:bg-[#541b9b]/90">
                        + Add Note
                      </Button>
                    </div>

                    {itineraryData.importantNotes.map((note, index) => (
                      <Card key={index} className="border-2 border-[#321e5d]/30 shadow-md">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-[#321e5d]">Note {index + 1}</h3>
                            <Button onClick={() => removeNote(index)} variant="destructive" size="sm">
                              ✕ Remove
                            </Button>
                          </div>

                          <div className="grid grid-cols-1 gap-4">
                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Point *</label>
                              <input
                                type="text"
                                value={note.point}
                                onChange={(e) => updateNote(index, 'point', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., Airlines Standard Policy"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Details *</label>
                              <textarea
                                value={note.detail}
                                onChange={(e) => updateNote(index, 'detail', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                rows={3}
                                placeholder="Enter detailed information..."
                              />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {/* Inclusions Section */}
                {activeSection === 6 && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center mb-6 border-b-2 border-[#541b9b] pb-2">
                      <h2 className="text-3xl font-bold text-[#321e5d]">📦 Inclusion Summary</h2>
                      <Button onClick={addInclusion} className="bg-[#541b9b] hover:bg-[#541b9b]/90">
                        + Add Inclusion
                      </Button>
                    </div>

                    {itineraryData.inclusions.map((inclusion, index) => (
                      <Card key={index} className="border-2 border-[#321e5d]/30 shadow-md">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-[#321e5d]">Item {index + 1}</h3>
                            <Button onClick={() => removeInclusion(index)} variant="destructive" size="sm">
                              ✕ Remove
                            </Button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Category *</label>
                              <input
                                type="text"
                                value={inclusion.category}
                                onChange={(e) => updateInclusion(index, 'category', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., Flight"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Count *</label>
                              <input
                                type="text"
                                value={inclusion.count}
                                onChange={(e) => updateInclusion(index, 'count', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., 2"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Details *</label>
                              <textarea
                                value={inclusion.details}
                                onChange={(e) => updateInclusion(index, 'details', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                rows={2}
                                placeholder="e.g., All Flights Mentioned"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Status *</label>
                              <input
                                type="text"
                                value={inclusion.status}
                                onChange={(e) => updateInclusion(index, 'status', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., Included"
                              />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {/* Activities Section */}
                {activeSection === 7 && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center mb-6 border-b-2 border-[#541b9b] pb-2">
                      <h2 className="text-3xl font-bold text-[#321e5d]">🎯 Activity Table</h2>
                      <Button onClick={addActivity} className="bg-[#541b9b] hover:bg-[#541b9b]/90">
                        + Add Activity
                      </Button>
                    </div>

                    {itineraryData.activities.map((activity, index) => (
                      <Card key={index} className="border-2 border-[#321e5d]/30 shadow-md">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-[#321e5d]">Activity {index + 1}</h3>
                            <Button onClick={() => removeActivity(index)} variant="destructive" size="sm">
                              ✕ Remove
                            </Button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">City *</label>
                              <input
                                type="text"
                                value={activity.city}
                                onChange={(e) => updateActivity(index, 'city', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., Rio De Janeiro"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Activity *</label>
                              <input
                                type="text"
                                value={activity.activity}
                                onChange={(e) => updateActivity(index, 'activity', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., Sydney Harbour Cruise"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Type *</label>
                              <input
                                type="text"
                                value={activity.type}
                                onChange={(e) => updateActivity(index, 'type', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., Nature/sightseeing"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Time Required *</label>
                              <input
                                type="text"
                                value={activity.timeRequired}
                                onChange={(e) => updateActivity(index, 'timeRequired', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., 2-3 Hours"
                              />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {/* Payment Plan Section */}
                {activeSection === 8 && (
                  <div className="space-y-6">
                    <h2 className="text-3xl font-bold text-[#321e5d] mb-6 border-b-2 border-[#541b9b] pb-2">
                      💰 Payment Plan
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Total Amount *</label>
                        <input
                          type="text"
                          value={itineraryData.paymentPlan.totalAmount}
                          onChange={(e) => handlePaymentChange('totalAmount', e.target.value)}
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                          placeholder="e.g., ₹ 9,00,000 For 3 Pax"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">TCS *</label>
                        <input
                          type="text"
                          value={itineraryData.paymentPlan.tcs}
                          onChange={(e) => handlePaymentChange('tcs', e.target.value)}
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                          placeholder="e.g., Not Collected"
                        />
                      </div>
                    </div>

                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold text-[#321e5d]">Installments</h3>
                      <Button onClick={addInstallment} className="bg-[#541b9b] hover:bg-[#541b9b]/90">
                        + Add Installment
                      </Button>
                    </div>

                    {itineraryData.paymentPlan.installments.map((inst, index) => (
                      <Card key={index} className="border-2 border-[#321e5d]/30 shadow-md">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-center mb-4">
                            <h4 className="text-lg font-bold text-[#321e5d]">Installment {index + 1}</h4>
                            <Button onClick={() => removeInstallment(index)} variant="destructive" size="sm">
                              ✕ Remove
                            </Button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Name *</label>
                              <input
                                type="text"
                                value={inst.installment}
                                onChange={(e) => updateInstallment(index, 'installment', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., Installment 1"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Amount *</label>
                              <input
                                type="text"
                                value={inst.amount}
                                onChange={(e) => updateInstallment(index, 'amount', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., ₹3,50,000"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Due Date *</label>
                              <input
                                type="text"
                                value={inst.dueDate}
                                onChange={(e) => updateInstallment(index, 'dueDate', e.target.value)}
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                                placeholder="e.g., Initial Payment"
                              />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {/* Visa Details Section */}
                {activeSection === 9 && (
                  <div className="space-y-6">
                    <h2 className="text-3xl font-bold text-[#321e5d] mb-6 border-b-2 border-[#541b9b] pb-2">
                      🛂 Visa Details
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Visa Type *</label>
                        <input
                          type="text"
                          value={itineraryData.visaDetails.visaType}
                          onChange={(e) => handleVisaChange('visaType', e.target.value)}
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                          placeholder="e.g., Tourist Visa"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Validity *</label>
                        <input
                          type="text"
                          value={itineraryData.visaDetails.validity}
                          onChange={(e) => handleVisaChange('validity', e.target.value)}
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                          placeholder="e.g., 30 Days"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Processing Date *</label>
                        <input
                          type="text"
                          value={itineraryData.visaDetails.processingDate}
                          onChange={(e) => handleVisaChange('processingDate', e.target.value)}
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#541b9b] focus:outline-none"
                          placeholder="e.g., 10-15 Days"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Navigation Buttons */}
            <div className="mt-6 flex justify-between gap-4">
              <Button
                onClick={() => setActiveSection(Math.max(0, activeSection - 1))}
                disabled={activeSection === 0}
                variant="outline"
                className="px-6"
              >
                ← Previous
              </Button>

              <div className="text-center text-sm text-gray-600">
                Section {activeSection + 1} of {sections.length}
              </div>

              {activeSection < sections.length - 1 ? (
                <Button
                  onClick={() => setActiveSection(Math.min(sections.length - 1, activeSection + 1))}
                  className="bg-[#541b9b] hover:bg-[#541b9b]/90 px-6"
                >
                  Next →
                </Button>
              ) : (
                <Button
                  onClick={handlePreview}
                  className="bg-[#321e5d] hover:bg-[#321e5d]/90 px-8"
                >
                  Preview & Generate PDF →
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
