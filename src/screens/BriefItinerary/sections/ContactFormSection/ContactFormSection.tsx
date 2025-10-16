import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { PaymentPlan } from "../../../../types/itinerary";

interface ContactFormSectionProps {
  paymentPlan?: PaymentPlan;
}

const defaultPaymentRows = [
  {
    label: "Total Amount",
    value: (
      <>
        <span className="font-bold">₹ 9,00,000</span>
        <span className="font-light"> For 3 Pax (inclusive Of Gst)</span>
      </>
    ),
  },
  {
    label: "Tcs",
    value: "Not Collected",
  },
];

const defaultInstallments = [
  {
    installment: "Installment 1",
    amount: " ₹3,50,000",
    dueDate: "Initial Payment",
  },
  {
    installment: "Installment 2",
    amount: " ₹4,00,000",
    dueDate: "Post Visa Approval",
  },
  {
    installment: "Installment 3",
    amount: "Remaining",
    dueDate: "20 Days Before Departure",
  },
];

export const ContactFormSection = ({ paymentPlan }: ContactFormSectionProps): JSX.Element => {
  const paymentRows = paymentPlan ? [
    {
      label: "Total Amount",
      value: (
        <>
          <span className="font-bold">{paymentPlan.totalAmount}</span>
          <span className="font-light"> For 3 Pax (inclusive Of Gst)</span>
        </>
      ),
    },
    {
      label: "Tcs",
      value: paymentPlan.tcs,
    },
  ] : defaultPaymentRows;
  
  const installments = paymentPlan?.installments && paymentPlan.installments.length > 0 ? paymentPlan.installments : defaultInstallments;
  return (
    <section className="w-full">
      {/* Desktop Title */}
      <h2 className="hidden md:flex mb-8 items-center [font-family:'Roboto',Helvetica] font-bold text-[34px] tracking-[0] leading-8 whitespace-nowrap">
        <span className="text-black">Payment </span>
        <span className="text-[#670098]">Plan</span>
      </h2>

      {/* Mobile Title */}
      <h2 className="md:hidden mb-6 flex items-center [font-family:'Roboto',Helvetica] font-bold text-2xl tracking-[0] leading-7 whitespace-nowrap">
        <span className="text-black">Payment </span>
        <span className="text-[#670098]">Plan</span>
      </h2>

      {/* Desktop Payment Rows */}
      <div className="hidden md:block mb-8 space-y-6">
        {paymentRows.map((row, index) => (
          <div key={index} className="flex items-center gap-0">
            <div className="w-[319px] h-[70px] bg-[#321e5d] rounded-[10px] flex items-center px-[61px]">
              <div className="h-8 flex items-center justify-center [font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8 whitespace-nowrap">
                {row.label}
              </div>
            </div>
            <div className="flex-1 h-[70px] bg-[#f9eeff] rounded-[10px] flex items-center px-[61px]">
              <div className="h-8 flex items-center justify-center [font-family:'Roboto',Helvetica] font-normal text-black text-[26px] tracking-[0] leading-8 whitespace-nowrap">
                {row.value}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Payment Rows */}
      <div className="md:hidden mb-6 space-y-4">
        {paymentRows.map((row, index) => (
          <div key={index} className="border border-[#321e5d] rounded-lg overflow-hidden">
            <div className="bg-[#321e5d] px-4 py-3 text-center">
              <div className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg tracking-[0] leading-6">
                {row.label}
              </div>
            </div>
            <div className="bg-[#f9eeff] px-4 py-3 text-center">
              <div className="[font-family:'Roboto',Helvetica] font-normal text-black text-base tracking-[0] leading-6">
                {row.value}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Installment Grid */}
      <div className="hidden md:grid grid-cols-3 gap-4">
        <Card className="border-0 shadow-none">
          <div className="w-full h-[61px] bg-[#321e5d] rounded-[45px_45px_0px_0px] flex items-center justify-center">
            <div className="h-8 flex items-center justify-center [font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8">
              Installment
            </div>
          </div>
          <CardContent className="p-0 bg-[#f9eeff] rounded-[0px_0px_30px_30px] h-[273px] flex flex-col justify-around items-center py-9">
            {installments.map((item, index) => (
              <div
                key={index}
                className="h-8 flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-xl tracking-[0] leading-8"
              >
                {item.installment}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-0 shadow-none">
          <div className="w-full h-[61px] bg-[#321e5d] rounded-[45px_45px_0px_0px] flex items-center justify-center">
            <div className="h-8 flex items-center justify-center [font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8">
              Amount
            </div>
          </div>
          <CardContent className="p-0 bg-[#f9eeff] rounded-[0px_0px_30px_30px] h-[273px] flex flex-col justify-around items-center py-9">
            {installments.map((item, index) => (
              <div
                key={index}
                className="h-8 flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-xl tracking-[0] leading-8"
              >
                {item.amount}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-0 shadow-none">
          <div className="w-full h-[61px] bg-[#321e5d] rounded-[45px_45px_0px_0px] flex items-center justify-center">
            <div className="h-8 flex items-center justify-center [font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8">
              Due Date
            </div>
          </div>
          <CardContent className="p-0 bg-[#f9eeff] rounded-[0px_0px_30px_30px] h-[273px] flex flex-col justify-around items-center py-9">
            {installments.map((item, index) => (
              <div
                key={index}
                className="h-8 flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-xl tracking-[0] leading-8"
              >
                {item.dueDate}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Mobile Installment Cards */}
      <div className="md:hidden flex flex-col gap-4">
        {installments.map((item, index) => (
          <div key={index} className="bg-[#f9eeff] rounded-lg p-4 border border-[#321e5d]">
            <div className="space-y-2">
              <div>
                <span className="[font-family:'Roboto',Helvetica] font-bold text-black text-sm">Installment: </span>
                <span className="[font-family:'Roboto',Helvetica] font-light text-black text-sm">{item.installment}</span>
              </div>
              <div>
                <span className="[font-family:'Roboto',Helvetica] font-bold text-black text-sm">Amount: </span>
                <span className="[font-family:'Roboto',Helvetica] font-light text-black text-sm">{item.amount}</span>
              </div>
              <div>
                <span className="[font-family:'Roboto',Helvetica] font-bold text-black text-sm">Due Date: </span>
                <span className="[font-family:'Roboto',Helvetica] font-light text-black text-sm">{item.dueDate}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
