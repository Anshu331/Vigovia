import React from "react";
import { HotelBooking } from "../../../../types/itinerary";

interface FeaturedItemsSectionProps {
  hotels?: HotelBooking[];
}

const defaultHotelBookings = [
  {
    city: "Singapore",
    checkIn: "24/02/2024",
    checkOut: "24/02/2024",
    nights: "2",
    hotelName: "Super Townhouse Oak\nvashi Formerly Blue Diamond",
  },
  {
    city: "Singapore",
    checkIn: "24/02/2024",
    checkOut: "24/02/2024",
    nights: "2",
    hotelName: "Super Townhouse Oak\nvashi Formerly Blue Diamond",
  },
  {
    city: "Singapore",
    checkIn: "24/02/2024",
    checkOut: "24/02/2024",
    nights: "2",
    hotelName: "Super Townhouse Oak\nvashi Formerly Blue Diamond",
  },
  {
    city: "Singapore",
    checkIn: "24/02/2024",
    checkOut: "24/02/2024",
    nights: "2",
    hotelName: "Super Townhouse Oak\nvashi Formerly Blue Diamond",
  },
  {
    city: "Singapore",
    checkIn: "24/02/2024",
    checkOut: "24/02/2024",
    nights: "2",
    hotelName: "Super Townhouse Oak\nvashi Formerly Blue Diamond",
  },
];

const notes = [
  "1. All Hotels Are Tentative And Can Be Replaced With Similar.",
  "2. Breakfast Included For All Hotel Stays.",
  "3. All Hotels Will Be Four Star And Above Category",
  "4. A maximum occupancy of 2 people/room is allowed in most hotels.",
];

export const FeaturedItemsSection = ({ hotels }: FeaturedItemsSectionProps): JSX.Element => {
  const hotelBookings = hotels && hotels.length > 0 ? hotels : defaultHotelBookings;
  return (
    <section className="w-full flex flex-col">
      {/* Desktop Title */}
      <h2 className="hidden md:flex font-bold text-[34px] whitespace-nowrap items-center mb-8 [font-family:'Roboto',Helvetica] tracking-[0] leading-8">
        <span className="text-black">Hotel</span>
        <span className="text-[#670098]"> Bookings</span>
      </h2>

      {/* Mobile Title */}
      <h2 className="md:hidden font-bold text-2xl whitespace-nowrap flex items-center mb-6 [font-family:'Roboto',Helvetica] tracking-[0] leading-7">
        <span className="text-black">Hotel</span>
        <span className="text-[#670098]"> Bookings</span>
      </h2>

      <div className="w-full mb-4">
        {/* Desktop Table */}
        <div className="hidden md:grid grid-cols-5 gap-2">
          <div className="flex flex-col">
            <div className="bg-[#321e5d] rounded-[45px_45px_0px_0px] h-[61px] flex items-center justify-center">
              <span className="[font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8">
                City
              </span>
            </div>
            <div className="bg-[#f9eeff] rounded-[0px_0px_30px_30px] flex flex-col">
              {hotelBookings.map((booking, index) => (
                <div
                  key={`city-${index}`}
                  className="h-[88.4px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-xl tracking-[0] leading-8"
                >
                  {booking.city}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <div className="bg-[#321e5d] rounded-[45px_45px_0px_0px] h-[61px] flex items-center justify-center">
              <span className="[font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8 whitespace-nowrap">
                Check In
              </span>
            </div>
            <div className="bg-[#f9eeff] rounded-[0px_0px_30px_30px] flex flex-col">
              {hotelBookings.map((booking, index) => (
                <div
                  key={`checkin-${index}`}
                  className="h-[88.4px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-xl tracking-[0] leading-8"
                >
                  {booking.checkIn}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <div className="bg-[#321e5d] rounded-[45px_45px_0px_0px] h-[61px] flex items-center justify-center">
              <span className="[font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8 whitespace-nowrap">
                Check Out
              </span>
            </div>
            <div className="bg-[#f9eeff] rounded-[0px_0px_30px_30px] flex flex-col">
              {hotelBookings.map((booking, index) => (
                <div
                  key={`checkout-${index}`}
                  className="h-[88.4px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-xl tracking-[0] leading-8"
                >
                  {booking.checkOut}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <div className="bg-[#321e5d] rounded-[45px_45px_0px_0px] h-[61px] flex items-center justify-center">
              <span className="[font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8">
                Nights
              </span>
            </div>
            <div className="bg-[#f9eeff] rounded-[0px_0px_30px_30px] flex flex-col">
              {hotelBookings.map((booking, index) => (
                <div
                  key={`nights-${index}`}
                  className="h-[88.4px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-xl tracking-[0] leading-8"
                >
                  {booking.nights}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <div className="bg-[#321e5d] rounded-[45px_45px_0px_0px] h-[61px] flex items-center justify-center">
              <span className="[font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8">
                Hotel Name
              </span>
            </div>
            <div className="bg-[#f9eeff] rounded-[0px_0px_30px_30px] flex flex-col">
              {hotelBookings.map((booking, index) => (
                <div
                  key={`hotel-${index}`}
                  className="h-[88.4px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-xl text-center tracking-[0] leading-[25px] px-3"
                >
                  {booking.hotelName.split("\n").map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < booking.hotelName.split("\n").length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden flex flex-col gap-4">
          {hotelBookings.map((booking, index) => (
            <div key={`mobile-${index}`} className="bg-[#f9eeff] rounded-lg p-4 border border-[#321e5d]">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="[font-family:'Roboto',Helvetica] font-bold text-black">City: </span>
                  <span className="[font-family:'Roboto',Helvetica] font-light text-black">{booking.city}</span>
                </div>
                <div>
                  <span className="[font-family:'Roboto',Helvetica] font-bold text-black">Nights: </span>
                  <span className="[font-family:'Roboto',Helvetica] font-light text-black">{booking.nights}</span>
                </div>
                <div>
                  <span className="[font-family:'Roboto',Helvetica] font-bold text-black">Check In: </span>
                  <span className="[font-family:'Roboto',Helvetica] font-light text-black">{booking.checkIn}</span>
                </div>
                <div>
                  <span className="[font-family:'Roboto',Helvetica] font-bold text-black">Check Out: </span>
                  <span className="[font-family:'Roboto',Helvetica] font-light text-black">{booking.checkOut}</span>
                </div>
                <div className="col-span-2">
                  <span className="[font-family:'Roboto',Helvetica] font-bold text-black">Hotel: </span>
                  <span className="[font-family:'Roboto',Helvetica] font-light text-black">{booking.hotelName.replace('\n', ' ')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop Notes */}
      <div className="hidden md:block w-full mt-6 space-y-4">
        {notes.map((note, index) => (
          <p
            key={`note-${index}`}
            className="flex items-center [font-family:'Roboto',Helvetica] font-light text-black text-lg tracking-[0] leading-8"
          >
            {note}
          </p>
        ))}
      </div>

      {/* Mobile Notes */}
      <div className="md:hidden w-full mt-6 space-y-3">
        {notes.map((note, index) => (
          <p
            key={`mobile-note-${index}`}
            className="[font-family:'Roboto',Helvetica] font-light text-black text-sm tracking-[0] leading-6"
          >
            {note}
          </p>
        ))}
      </div>
    </section>
  );
};
