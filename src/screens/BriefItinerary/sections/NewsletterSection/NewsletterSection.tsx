import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { VisaDetails } from "../../../../types/itinerary";

interface NewsletterSectionProps {
  visaDetails?: VisaDetails;
}

const defaultVisaDetails = [
  {
    label: "Visa Type :",
    value: "123456",
  },
  {
    label: "Validity:",
    value: "123456",
  },
  {
    label: "Processing Date :",
    value: "123456",
  },
];

export const NewsletterSection = ({ visaDetails: visaData }: NewsletterSectionProps): JSX.Element => {
  const visaDetails = visaData ? [
    {
      label: "Visa Type :",
      value: visaData.visaType,
    },
    {
      label: "Validity:",
      value: visaData.validity,
    },
    {
      label: "Processing Date :",
      value: visaData.processingDate,
    },
  ] : defaultVisaDetails;
  return (
    <section className="w-full">
      {/* Desktop Title */}
      <h2 className="hidden md:block font-bold text-[34px] [font-family:'Roboto',Helvetica] tracking-[0] leading-8 mb-8">
        <span className="text-black">Visa</span>
        <span className="text-[#670098]"> Details</span>
      </h2>

      {/* Mobile Title */}
      <h2 className="md:hidden font-bold text-2xl [font-family:'Roboto',Helvetica] tracking-[0] leading-7 mb-6">
        <span className="text-black">Visa</span>
        <span className="text-[#670098]"> Details</span>
      </h2>

      <Card className="bg-white rounded-[30px] border border-solid border-[#541b9b]">
        <CardContent className="p-8">
          {/* Desktop Layout */}
          <div className="hidden md:flex flex-wrap justify-between items-center gap-8">
            {visaDetails.map((detail, index) => (
              <div
                key={index}
                className="flex items-center justify-center [font-family:'Roboto',Helvetica] text-[26px] tracking-[0] leading-8"
              >
                <span className="font-bold text-black">{detail.label} </span>
                <span className="text-black font-normal">{detail.value}</span>
              </div>
            ))}
          </div>

          {/* Mobile Layout */}
          <div className="md:hidden flex flex-col gap-4">
            {visaDetails.map((detail, index) => (
              <div
                key={`mobile-${index}`}
                className="flex items-center justify-start [font-family:'Roboto',Helvetica] text-base tracking-[0] leading-6"
              >
                <span className="font-bold text-black">{detail.label} </span>
                <span className="text-black font-normal">{detail.value}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
