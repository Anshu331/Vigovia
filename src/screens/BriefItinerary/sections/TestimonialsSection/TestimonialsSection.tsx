import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { InclusionItem } from "../../../../types/itinerary";

interface TestimonialsSectionProps {
  inclusions?: InclusionItem[];
}

const defaultTableData = [
  {
    category: "Flight",
    count: "2",
    details: "All Flights Mentioned",
    status: "Awaiting  Confirmation",
  },
  {
    category: "Tourist  Tax",
    count: "2",
    details:
      "Yotel (singapore), Oakwood (sydney), Mercure (cairns),  \nnovotel (gold Coast), Holiday Inn (melbourne)",
    status: "Awaiting  Confirmation",
  },
  {
    category: "Hotel",
    count: "2",
    details: "Airport To Hotel - Hotel To Attractions - Day Trips If Any",
    status: "Included",
  },
];

export const TestimonialsSection = ({ inclusions }: TestimonialsSectionProps): JSX.Element => {
  const tableData = inclusions && inclusions.length > 0 ? inclusions : defaultTableData;
  return (
    <section className="w-full flex flex-col">
      {/* Desktop Title */}
      <h2 className="hidden md:flex items-center mb-8 [font-family:'Roboto',Helvetica] font-bold text-[34px] tracking-[0] leading-8 whitespace-nowrap">
        <span className="text-black">Inclusion </span>
        <span className="text-[#670098]">Summary</span>
      </h2>

      {/* Mobile Title */}
      <h2 className="md:hidden flex items-center mb-6 [font-family:'Roboto',Helvetica] font-bold text-2xl tracking-[0] leading-7 whitespace-nowrap">
        <span className="text-black">Inclusion </span>
        <span className="text-[#670098]">Summary</span>
      </h2>

      {/* Desktop Table */}
      <div className="hidden md:flex w-full gap-2 mb-4">
        <div className="flex-none w-[193.39px]">
          <Card className="border-0 shadow-none">
            <div className="bg-[#321e5d] rounded-[45px_45px_0px_0px] h-[61px] flex items-center justify-center">
              <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8">
                Category
              </h3>
            </div>
            <CardContent className="bg-[#f9eeff] rounded-[0px_0px_30px_30px] h-[265px] p-0 flex flex-col justify-around items-center">
              {tableData.map((row, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-xl tracking-[0] leading-8"
                >
                  {row.category}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="flex-none w-[138.98px]">
          <Card className="border-0 shadow-none">
            <div className="bg-[#321e5d] rounded-[45px_45px_0px_0px] h-[61px] flex items-center justify-center">
              <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8">
                Count
              </h3>
            </div>
            <CardContent className="bg-[#f9eeff] rounded-[0px_0px_30px_30px] h-[265px] p-0 flex flex-col justify-around items-center">
              {tableData.map((row, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-xl tracking-[0] leading-8"
                >
                  {row.count}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="flex-none w-[592.38px]">
          <Card className="border-0 shadow-none">
            <div className="bg-[#321e5d] rounded-[45px_45px_0px_0px] h-[61px] flex items-center justify-center">
              <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8">
                Details
              </h3>
            </div>
            <CardContent className="bg-[#f9eeff] rounded-[0px_0px_30px_30px] h-[265px] p-0 flex flex-col justify-around items-center px-4">
              {tableData.map((row, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-xl text-center tracking-[0] leading-8 ${index === 1 ? "whitespace-pre-line" : ""}`}
                >
                  {row.details}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="flex-none w-[277.02px]">
          <Card className="border-0 shadow-none">
            <div className="bg-[#321e5d] rounded-[45px_45px_0px_0px] h-[61px] flex items-center justify-center px-4">
              <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8">
                Status / Comments
              </h3>
            </div>
            <CardContent className="bg-[#f9eeff] rounded-[0px_0px_30px_30px] h-[265px] p-0 flex flex-col justify-around items-center">
              {tableData.map((row, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-xl tracking-[0] leading-8"
                >
                  {row.status}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden flex flex-col gap-4 mb-4">
        {tableData.map((row, index) => (
          <div key={`mobile-${index}`} className="bg-[#f9eeff] rounded-lg p-4 border border-[#321e5d]">
            <div className="space-y-2">
              <div>
                <span className="[font-family:'Roboto',Helvetica] font-bold text-black text-sm">Category: </span>
                <span className="[font-family:'Roboto',Helvetica] font-light text-black text-sm">{row.category}</span>
              </div>
              <div>
                <span className="[font-family:'Roboto',Helvetica] font-bold text-black text-sm">Count: </span>
                <span className="[font-family:'Roboto',Helvetica] font-light text-black text-sm">{row.count}</span>
              </div>
              <div>
                <span className="[font-family:'Roboto',Helvetica] font-bold text-black text-sm">Details: </span>
                <span className="[font-family:'Roboto',Helvetica] font-light text-black text-sm whitespace-pre-line">{row.details}</span>
              </div>
              <div>
                <span className="[font-family:'Roboto',Helvetica] font-bold text-black text-sm">Status: </span>
                <span className="[font-family:'Roboto',Helvetica] font-light text-black text-sm">{row.status}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Transfer Policy */}
      <div className="hidden md:block w-full mt-6">
        <p className="[font-family:'Roboto',Helvetica] font-medium text-black text-lg tracking-[0] leading-8 mb-2">
          Transfer Policy(refundable Upon Claim)
        </p>
        <p className="[font-family:'Roboto',Helvetica] font-light text-black text-lg tracking-[0] leading-8">
          If Any Transfer Is Delayed Beyond 15 Minutes, Customers May Book An
          App-based Or Radio Taxi And Claim A Refund For That Specific Leg.
        </p>
      </div>

      {/* Mobile Transfer Policy */}
      <div className="md:hidden w-full mt-6">
        <p className="[font-family:'Roboto',Helvetica] font-medium text-black text-base tracking-[0] leading-6 mb-2">
          Transfer Policy(refundable Upon Claim)
        </p>
        <p className="[font-family:'Roboto',Helvetica] font-light text-black text-sm tracking-[0] leading-6">
          If Any Transfer Is Delayed Beyond 15 Minutes, Customers May Book An
          App-based Or Radio Taxi And Claim A Refund For That Specific Leg.
        </p>
      </div>
    </section>
  );
};
