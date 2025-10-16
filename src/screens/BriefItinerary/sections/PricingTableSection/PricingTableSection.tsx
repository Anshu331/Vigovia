import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { ImportantNote } from "../../../../types/itinerary";

interface PricingTableSectionProps {
  notes?: ImportantNote[];
}

const defaultPoints = [
  { label: "Airlines Standard Policy" },
  { label: "Flight/hotel Cancellation" },
  { label: "Trip Insurance" },
  { label: "Hotel Check-in & Check Out" },
  { label: "Visa Rejection" },
];

const defaultDetails = [
  "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable\nComponent Cannot Be Reimbursed At Any  Cost.",
  "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable\nComponent Cannot Be Reimbursed At Any  Cost.",
  "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable\nComponent Cannot Be Reimbursed At Any  Cost.",
  "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable\nComponent Cannot Be Reimbursed At Any  Cost.",
  "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable\nComponent Cannot Be Reimbursed At Any  Cost.",
];

export const PricingTableSection = ({ notes }: PricingTableSectionProps): JSX.Element => {
  const points = notes && notes.length > 0 ? notes.map(n => ({ label: n.point })) : defaultPoints;
  const details = notes && notes.length > 0 ? notes.map(n => n.detail) : defaultDetails;
  return (
    <section className="w-full flex flex-col gap-8">
      {/* Desktop Title */}
      <h2 className="hidden md:flex items-center [font-family:'Roboto',Helvetica] font-bold text-[34px] tracking-[0] leading-8 whitespace-nowrap">
        <span className="text-black">Important</span>
        <span className="text-[#670098]"> Notes</span>
      </h2>

      {/* Mobile Title */}
      <h2 className="md:hidden flex items-center [font-family:'Roboto',Helvetica] font-bold text-2xl tracking-[0] leading-7 whitespace-nowrap">
        <span className="text-black">Important</span>
        <span className="text-[#670098]"> Notes</span>
      </h2>

      {/* Desktop Layout */}
      <div className="hidden md:flex w-full gap-4">
        <Card className="flex-shrink-0 w-[341px] border-0 shadow-none bg-transparent">
          <div className="w-full h-[61px] bg-[#321e5d] rounded-[45px_45px_0px_0px] flex items-center justify-center">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8">
              Point
            </h3>
          </div>
          <CardContent className="bg-[#f9eeff] rounded-[0px_0px_30px_30px] p-0 min-h-[450px]">
            <div className="flex flex-col pt-[52px] pb-8">
              {points.map((point, index) => (
                <div
                  key={index}
                  className="h-[90px] flex items-center justify-center px-4"
                >
                  <p className="[font-family:'Roboto',Helvetica] font-light text-black text-xl tracking-[0] leading-8 text-center">
                    {point.label}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="flex-1 border-0 shadow-none bg-transparent">
          <div className="w-full h-[61px] bg-[#321e5d] rounded-[45px_45px_0px_0px] flex items-center justify-center">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8">
              Details
            </h3>
          </div>
          <CardContent className="bg-[#f9eeff] rounded-[0px_0px_30px_30px] p-0 min-h-[450px]">
            <div className="flex flex-col pt-[44px] pb-8">
              {details.map((detail, index) => (
                <div
                  key={index}
                  className="h-[90px] flex items-center justify-center px-4"
                >
                  <p className="[font-family:'Roboto',Helvetica] font-light text-black text-xl text-center tracking-[0] leading-[25px] whitespace-pre-line">
                    {detail}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden flex flex-col gap-4">
        {points.map((point, index) => (
          <div key={index} className="bg-[#f9eeff] rounded-lg p-4 border border-[#321e5d]">
            <div className="[font-family:'Roboto',Helvetica] font-bold text-black text-sm mb-2">
              {point.label}
            </div>
            <div className="[font-family:'Roboto',Helvetica] font-light text-black text-sm leading-5">
              {details[index]}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
