import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const SummarySection = (): JSX.Element => {
  return (
    <section className="relative w-full flex flex-col items-center gap-8 py-8">
      {/* Desktop Logo */}
      <div className="hidden md:block relative w-[265px] h-[130px] overflow-hidden">
        <div className="absolute top-[-11px] left-px w-[346px] h-[126px]">
          <div className="absolute top-[calc(50.00%_-_63px)] left-[calc(50.00%_-_173px)] w-[350px] h-[126px] flex flex-col gap-[5.5px]">
            <div className="-ml-1 h-[99px] w-[345.74px] self-center [text-shadow:1.51px_2.01px_1.06px_#00000087] [font-family:'Red_Rose',Helvetica] font-normal text-transparent text-[79px] tracking-[0] leading-[normal]">
              <span className="text-[#321e5d]">vi</span>
              <span className="text-[#936fe0]">go</span>
              <span className="text-[#321e5d]">via</span>
            </div>

            <div className="ml-[11.6px] w-[127px] h-[22px] text-[16.5px] tracking-[0.25px] [font-family:'Red_Hat_Text',Helvetica] font-medium text-[#321e5d] leading-[normal]">
              PLAN.PACK.GO
            </div>
          </div>

          <img
            className="absolute top-[102px] left-[136px] w-[92px] h-6"
            alt="Group"
            src="/group-111.png"
          />
        </div>

        <img
          className="absolute w-[18.58%] h-[43.37%] top-[54.27%] left-[81.07%]"
          alt="Vector"
          src="/vector.svg"
        />
      </div>

      {/* Mobile Logo */}
      <div className="md:hidden relative w-[200px] h-[98px] overflow-hidden">
        <div className="absolute top-[-8px] left-px w-[260px] h-[95px]">
          <div className="absolute top-[calc(50.00%_-_48px)] left-[calc(50.00%_-_130px)] w-[264px] h-[95px] flex flex-col gap-[4px]">
            <div className="-ml-1 h-[75px] w-[260px] self-center [text-shadow:1.2px_1.5px_0.8px_#00000087] [font-family:'Red_Rose',Helvetica] font-normal text-transparent text-[60px] tracking-[0] leading-[normal]">
              <span className="text-[#321e5d]">vi</span>
              <span className="text-[#936fe0]">go</span>
              <span className="text-[#321e5d]">via</span>
            </div>

            <div className="ml-[9px] w-[96px] h-[17px] text-[12.5px] tracking-[0.19px] [font-family:'Red_Hat_Text',Helvetica] font-medium text-[#321e5d] leading-[normal]">
              PLAN.PACK.GO
            </div>
          </div>

          <img
            className="absolute top-[77px] left-[103px] w-[70px] h-5"
            alt="Group"
            src="/group-111.png"
          />
        </div>

        <img
          className="absolute w-[18.58%] h-[43.37%] top-[54.27%] left-[81.07%]"
          alt="Vector"
          src="/vector.svg"
        />
      </div>

      {/* Desktop Card */}
      <Card className="hidden md:flex w-full h-[289px] rounded-[30px] bg-[linear-gradient(90deg,rgba(75,161,235,1)_0%,rgba(147,111,224,1)_100%)] border-0 shadow-none">
        <CardContent className="relative h-full w-full flex flex-col items-center justify-center p-8">
          {/* Text Content */}
          <div className="flex flex-col items-center text-center text-white mb-6">
            <div className="text-2xl font-medium mb-2 [font-family:'Roboto',Helvetica]">
              Hi, Rahul!
            </div>
            <div className="text-5xl font-bold mb-2 [font-family:'Roboto',Helvetica]">
              Singapore Itinerary
            </div>
            <div className="text-3xl font-medium [font-family:'Roboto',Helvetica]">
              4 Days 3 Nights
            </div>
          </div>
          
          {/* Travel Icons */}
          <div className="flex items-center justify-center">
            <img
              className="w-[230px] h-8"
              alt="Travel Icons"
              src="/group-1618874084.png"
            />
          </div>
        </CardContent>
      </Card>

      {/* Mobile Card */}
      <Card className="md:hidden w-full h-[200px] rounded-[30px] bg-[linear-gradient(90deg,rgba(75,161,235,1)_0%,rgba(147,111,224,1)_100%)] border-0 shadow-none">
        <CardContent className="relative h-full w-full flex flex-col items-center justify-center p-6">
          {/* Text Content */}
          <div className="flex flex-col items-center text-center text-white mb-4">
            <div className="text-lg font-medium mb-1 [font-family:'Roboto',Helvetica]">
              Hi, Rahul!
            </div>
            <div className="text-3xl font-bold mb-1 [font-family:'Roboto',Helvetica]">
              Singapore Itinerary
            </div>
            <div className="text-xl font-medium [font-family:'Roboto',Helvetica]">
              4 Days 3 Nights
            </div>
          </div>
          
          {/* Travel Icons */}
          <div className="flex items-center justify-center">
            <img
              className="w-[180px] h-6"
              alt="Travel Icons"
              src="/group-1618874084.png"
            />
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
