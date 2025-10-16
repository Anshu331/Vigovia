import React from "react";
import { DayItinerary } from "../../../../types/itinerary";

interface MainContentSectionProps {
  dayData?: DayItinerary;
}

const defaultTimeSlots = [
  {
    time: "Morning",
    activity: "Arrive In Singapore. Transfer From Airport To Hotel.",
    width: "w-[76px]",
    activityWidth: "w-[598px]",
    gap: "gap-[51px]",
    top: "top-[23px]",
  },
  {
    time: "Afternoon",
    activity:
      "Check Into Your Hotel. \nvisit Marina Bay Sands Sky Park (2-3 Hours). \noptional: Stroll Along Marina Bay Waterfront Promenade Or Helix Bridge.",
    width: "w-[91px]",
    activityWidth: "w-[618px]",
    gap: "gap-9",
    top: "top-[92px]",
  },
  {
    time: "Evening",
    activity:
      "Explore Gardens By The Bay, Including Super Tree Grove (3-4 Hours)",
    width: "w-[71px]",
    activityWidth: "w-[618px]",
    gap: "gap-14",
    top: "top-[251px]",
  },
];

export const MainContentSection = ({ dayData }: MainContentSectionProps): JSX.Element => {
  const timeSlots = dayData?.timeSlots ? dayData.timeSlots.map((slot, index) => ({
    time: slot.time,
    activity: slot.description,
    width: defaultTimeSlots[index]?.width || "w-[91px]",
    activityWidth: defaultTimeSlots[index]?.activityWidth || "w-[618px]",
    gap: "gap-9",
    top: defaultTimeSlots[index]?.top || `top-[${23 + index * 69}px]`,
  })) : defaultTimeSlots;
  const dayNumber = dayData?.dayNumber || 2;
  const date = dayData?.date || "27th November";
  const title = dayData?.title || "City Tour & Cultural Experiences";
  const image = dayData?.image || "/ellipse-1848.png";
  return (
    <section className="relative w-full">
      {/* Desktop Layout - absolute positioning */}
      <div className="hidden md:block relative w-full min-h-[328px]">
        <div className="absolute top-0 left-0 w-[73px] h-[308px] bg-[#321e5d] rounded-[30px]" />

        <img
          className="absolute top-[29px] left-[415px] w-5 h-[248px]"
          alt="Timeline connector"
          src="/group-1618874052-1.png"
        />

        <div className="absolute top-[145px] left-1 h-8 flex items-center justify-center -rotate-90 [font-family:'Roboto',Helvetica] font-bold text-white text-[26px] tracking-[0] leading-8 whitespace-nowrap">
          Day {dayNumber}
        </div>

        <div className="absolute top-[257px] left-[171px] h-8 flex items-center justify-center [font-family:'Roboto',Helvetica] font-bold text-black text-[26px] tracking-[0] leading-8 whitespace-nowrap">
          {date}
        </div>

        <div className="absolute top-[305px] left-28 w-[299px] h-[23px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-normal text-black text-xl text-center tracking-[0] leading-[23px]">
          {title}
        </div>

        {timeSlots.map((slot, index) => (
          <div
            key={index}
            className={`absolute ${slot.top} left-[468px] flex gap-9 items-start`}
          >
            <div
              className={`flex items-start justify-start w-[91px] [font-family:'Roboto',Helvetica] font-bold text-black text-xl tracking-[0] leading-8 whitespace-nowrap`}
            >
              {slot.time}
            </div>

            <div className="flex gap-2 items-start flex-1">
              <div className="flex-shrink-0 text-black text-xl leading-8 mt-0">•</div>
              <div
                className={`[font-family:'Roboto',Helvetica] font-light text-black text-xl tracking-[0] leading-8 ${index === 1 ? "whitespace-pre-line" : ""} flex-1`}
              >
                {slot.activity}
              </div>
            </div>
          </div>
        ))}

        <img
          className="absolute top-[17px] left-[154px] w-[216px] h-[216px] object-cover rounded-full"
          alt="Day landmark"
          src={image}
        />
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
          {timeSlots.map((slot, index) => (
            <div key={index} className="flex flex-col gap-2">
              <div className="[font-family:'Roboto',Helvetica] font-bold text-black text-base tracking-[0] leading-6">
                {slot.time}
              </div>
              <div className="flex gap-2 items-start">
                <div className="flex-shrink-0 text-black text-sm leading-6 mt-0">•</div>
                <div className="[font-family:'Roboto',Helvetica] font-light text-black text-sm tracking-[0] leading-6 whitespace-pre-line flex-1">
                  {slot.activity}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
