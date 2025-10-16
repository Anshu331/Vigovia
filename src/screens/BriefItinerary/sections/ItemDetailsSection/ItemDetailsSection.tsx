import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { ServiceItem } from "../../../../types/itinerary";

interface ItemDetailsSectionProps {
  services?: ServiceItem[];
}

const defaultServiceItems = [
  "Flight Tickets And Hotel Vouchers",
  "Web Check-in",
  "Support",
  "Cancellation Support",
  "Trip Support",
];

const defaultDetailItems = [
  "Delivered 3 Days Post Full Payment",
  "Boarding Pass Delivery Via Email/whatsapp",
  "Chat Support – Response Time: 4 Hours",
  "Provided",
  "Response Time: 5 Minutes",
];

export const ItemDetailsSection = ({ services }: ItemDetailsSectionProps): JSX.Element => {
  const serviceItems = services && services.length > 0 ? services.map(s => s.service) : defaultServiceItems;
  const detailItems = services && services.length > 0 ? services.map(s => s.detail) : defaultDetailItems;
  return (
    <section className="w-full flex flex-col gap-8">
      {/* Desktop Title */}
      <h2 className="hidden md:flex items-center [font-family:'Roboto',Helvetica] font-bold text-[34px] tracking-[0] leading-8 whitespace-nowrap">
        <span className="text-black">Scope Of</span>
        <span className="text-[#670098]"> Service</span>
      </h2>

      {/* Mobile Title */}
      <h2 className="md:hidden flex items-center [font-family:'Roboto',Helvetica] font-bold text-2xl tracking-[0] leading-7 whitespace-nowrap">
        <span className="text-black">Scope Of</span>
        <span className="text-[#670098]"> Service</span>
      </h2>

      <div className="w-full flex flex-col lg:flex-row gap-6 justify-center">
        {/* Desktop Cards */}
        <Card className="hidden md:flex flex-1 max-w-[386px] border-0 shadow-none bg-transparent">
          <div className="flex flex-col w-full">
            <div className="w-full h-[61px] bg-[#321e5d] rounded-[45px_45px_0px_0px] flex items-center justify-center">
              <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8">
                Service
              </h3>
            </div>
            <CardContent className="bg-[#f9eeff] rounded-[0px_0px_30px_30px] pt-8 pb-8 px-6 min-h-[420px] flex flex-col justify-between">
              {serviceItems.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-xl tracking-[0] leading-8 text-center"
                >
                  {item}
                </div>
              ))}
            </CardContent>
          </div>
        </Card>

        <Card className="hidden md:flex flex-1 max-w-[828px] border-0 shadow-none bg-transparent">
          <div className="flex flex-col w-full">
            <div className="w-full h-[61px] bg-[#321e5d] rounded-[45px_45px_0px_0px] flex items-center justify-center">
              <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8">
                Details
              </h3>
            </div>
            <CardContent className="bg-[#f9eeff] rounded-[0px_0px_30px_30px] pt-8 pb-8 px-6 min-h-[420px] flex flex-col justify-between">
              {detailItems.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-xl tracking-[0] leading-8 text-center"
                >
                  {item}
                </div>
              ))}
            </CardContent>
          </div>
        </Card>

        {/* Mobile Layout */}
        <div className="md:hidden flex flex-col gap-4">
          {serviceItems.map((service, index) => (
            <div key={index} className="bg-[#f9eeff] rounded-lg p-4 border border-[#321e5d]">
              <div className="[font-family:'Roboto',Helvetica] font-bold text-black text-sm mb-2">
                {service}
              </div>
              <div className="[font-family:'Roboto',Helvetica] font-light text-black text-sm">
                {detailItems[index]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
