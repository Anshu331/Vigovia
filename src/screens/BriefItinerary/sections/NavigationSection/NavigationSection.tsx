import React from "react";
import { Flight } from "../../../../types/itinerary";

interface NavigationSectionProps {
  flights?: Flight[];
}

const defaultFlightData = [
  {
    date: "Thu 10 Jan'24",
    flightNumber: "ax-123",
    from: "Delhi (del)",
    to: "Singapore (sin)",
  },
  {
    date: "Thu 10 Jan'24",
    flightNumber: "ax-123",
    from: "Delhi (del)",
    to: "Singapore (sin)",
  },
  {
    date: "Thu 10 Jan'24",
    flightNumber: "ax-123",
    from: "Delhi (del)",
    to: "Singapore (sin)",
  },
  {
    date: "Thu 10 Jan'24",
    flightNumber: "ax-123",
    from: "Delhi (del)",
    to: "Singapore (sin)",
  },
];

export const NavigationSection = ({ flights }: NavigationSectionProps): JSX.Element => {
  const flightData = flights && flights.length > 0 ? flights : defaultFlightData;
  return (
    <section className="w-full flex flex-col">
      {/* Desktop */}
      <h2 className="hidden md:flex items-center mb-8 [font-family:'Roboto',Helvetica] font-bold text-[34px] tracking-[0] leading-8 whitespace-nowrap">
        <span className="text-black">Flight </span>
        <span className="text-[#670098]">Summary</span>
      </h2>

      <div className="w-full mb-4">
        {/* Desktop Table */}
        <div className="hidden md:grid grid-cols-[319px_1fr] w-full gap-2">
          {flightData.map((flight, index) => (
            <React.Fragment key={index}>
              <div className="h-[70px] bg-[#670098] flex items-center px-[43px] border-b border-white rounded-t-lg">
                <div className="h-8 flex items-center justify-center [font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8 whitespace-nowrap">
                  {flight.date}
                </div>
              </div>
              <div className="h-[70px] bg-[#f5f5f5] flex items-center px-[43px] border-b border-white rounded-b-lg">
                <div className="h-8 flex items-center justify-center [font-family:'Roboto',Helvetica] font-normal text-[26px] tracking-[0] leading-8 whitespace-nowrap">
                  <span className="font-bold text-black">
                    Fly Air India ({flight.flightNumber})
                  </span>
                  <span className="font-light text-black">
                    {" "}
                    From {flight.from} To {flight.to}.
                  </span>
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Mobile */}
        <h2 className="flex md:hidden items-center mb-6 [font-family:'Roboto',Helvetica] font-bold text-2xl tracking-[0] leading-7 whitespace-nowrap">
          <span className="text-black">Flight </span>
          <span className="text-[#670098]">Summary</span>
        </h2>

        <div className="md:hidden flex flex-col gap-3">
          {flightData.map((flight, index) => (
            <div key={`mobile-${index}`} className="border border-[#670098] rounded-lg overflow-hidden">
              <div className="bg-[#670098] px-4 py-3 text-center">
                <div className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg tracking-[0] leading-6">
                  {flight.date}
                </div>
              </div>
              <div className="bg-[#f5f5f5] px-4 py-3">
                <div className="[font-family:'Roboto',Helvetica] text-base tracking-[0] leading-6 text-center">
                  <div className="font-bold text-black mb-1">
                    Fly Air India ({flight.flightNumber})
                  </div>
                  <div className="font-light text-black text-sm">
                    From {flight.from} To {flight.to}.
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop Note */}
      <p className="hidden md:flex items-start mt-6 [font-family:'Roboto',Helvetica] font-light text-black text-lg tracking-[0] leading-8">
        Note: All Flights Include Meals, Seat Choice (excluding Xl), And
        20kg/25kg Checked Baggage.
      </p>
      
      {/* Mobile Note */}
      <p className="md:hidden mt-4 [font-family:'Roboto',Helvetica] font-light text-black text-sm tracking-[0] leading-6">
        Note: All Flights Include Meals, Seat Choice (excluding Xl), And
        20kg/25kg Checked Baggage.
      </p>
    </section>
  );
};
