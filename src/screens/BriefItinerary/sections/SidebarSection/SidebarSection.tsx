import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { DayItinerary } from "../../../../types/itinerary";

interface SidebarSectionProps {
  dayData?: DayItinerary;
}

const defaultTimelineData = [
  {
    time: "Morning",
    description: "Arrive In Singapore. Transfer From Airport To Hotel.",
  },
  {
    time: "Afternoon",
    description:
      "Check Into Your Hotel. \nvisit Marina Bay Sands Sky Park (2-3 Hours). \noptional: Stroll Along Marina Bay Waterfront Promenade Or Helix Bridge.",
  },
  {
    time: "Evening",
    description:
      "Explore Gardens By The Bay, Including Super Tree Grove (3-4 Hours)",
  },
];

export const SidebarSection = ({ dayData }: SidebarSectionProps): JSX.Element => {
  const timelineData = dayData?.timeSlots || defaultTimelineData;
  const dayNumber = dayData?.dayNumber || 1;
  const date = dayData?.date || "27th November";
  const title = dayData?.title || "Arrival In Singapore & City Exploration";
  const image = dayData?.image || "/ellipse-1847.png";
  return (
    <section className="w-full">
      <Card className="relative overflow-visible border-none shadow-none">
        <CardContent className="p-0">
          {/* Desktop Layout - matching Day 2, 3, 4 structure */}
          <div className="hidden md:flex gap-6 relative">
            <div className="flex-shrink-0 w-[73px] h-[308px] bg-[#321e5d] rounded-[30px] flex items-center justify-center">
              <div className="[writing-mode:vertical-rl] rotate-180 [font-family:'Roboto',Helvetica] font-bold text-white text-[26px] tracking-[0] leading-8 whitespace-nowrap">
                Day {dayNumber}
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 flex-shrink-0">
              <img
                className="w-[216px] h-[216px] rounded-full object-cover"
                alt="Day landmark"
                src={image}
              />
              <div className="[font-family:'Roboto',Helvetica] font-bold text-black text-[26px] tracking-[0] leading-8 whitespace-nowrap">
                {date}
              </div>
              <div className="w-[299px] [font-family:'Roboto',Helvetica] font-normal text-black text-xl text-center tracking-[0] leading-[23px]">
                {title}
              </div>
            </div>

            <div className="relative flex-1 pl-12">
              <img
                className="absolute left-0 top-0 w-5 h-[241px]"
                alt="Timeline"
                src="/group-1618874052.png"
              />

              <div className="flex flex-col gap-8">
                {timelineData.map((item, index) => (
                  <div key={index} className="flex gap-9 items-start">
                    <div className="flex-shrink-0 w-[91px] [font-family:'Roboto',Helvetica] font-bold text-black text-xl tracking-[0] leading-8 whitespace-nowrap">
                      {item.time}
                    </div>
                    <div className="flex gap-2 items-start flex-1">
                      <div className="flex-shrink-0 text-black text-xl leading-8 mt-0">•</div>
                      <div className="[font-family:'Roboto',Helvetica] font-light text-black text-xl tracking-[0] leading-8 whitespace-pre-line flex-1">
                        {item.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="flex md:hidden flex-col gap-4">
            <div className="w-full h-[50px] bg-[#321e5d] rounded-[20px] flex items-center justify-center">
              <div className="[font-family:'Roboto',Helvetica] font-bold text-white text-xl tracking-[0] leading-7">
                Day {dayNumber}
              </div>
            </div>

            <div className="flex flex-col items-center gap-4">
              <img
                className="w-[160px] h-[160px] rounded-full object-cover"
                alt="Day landmark"
                src={image}
              />
              <h2 className="[font-family:'Roboto',Helvetica] font-bold text-black text-xl tracking-[0] leading-7 text-center">
                {date}
              </h2>
              <p className="[font-family:'Roboto',Helvetica] font-normal text-black text-base tracking-[0] leading-[22px] text-center">
                {title}
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {timelineData.map((item, index) => (
                <div key={index} className="flex flex-col gap-2">
                  <div className="[font-family:'Roboto',Helvetica] font-bold text-black text-base tracking-[0] leading-6">
                    {item.time}
                  </div>
                  <div className="flex gap-2 items-start">
                    <div className="flex-shrink-0 text-black text-sm leading-6 mt-0">•</div>
                    <div className="[font-family:'Roboto',Helvetica] font-light text-black text-sm tracking-[0] leading-6 whitespace-pre-line flex-1">
                      {item.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
