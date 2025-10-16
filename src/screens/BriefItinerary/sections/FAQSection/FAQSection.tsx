import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../../components/ui/table";
import { Activity } from "../../../../types/itinerary";

interface FAQSectionProps {
  activities?: Activity[];
}

const defaultTableData = [
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Nature/sightseeing",
    timeRequired: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    timeRequired: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    timeRequired: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    timeRequired: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    timeRequired: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    timeRequired: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    timeRequired: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    timeRequired: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    timeRequired: "2-3 Hours",
  },
];

export const FAQSection = ({ activities }: FAQSectionProps): JSX.Element => {
  const tableData = activities && activities.length > 0 ? activities : defaultTableData;
  return (
    <section className="w-full flex flex-col gap-8">
      {/* Desktop Title */}
      <h2 className="hidden md:flex items-center [font-family:'Roboto',Helvetica] font-bold text-[34px] tracking-[0] leading-8 whitespace-nowrap">
        <span className="text-black">Activity</span>
        <span className="text-[#670098]"> Table</span>
      </h2>

      {/* Mobile Title */}
      <h2 className="md:hidden flex items-center [font-family:'Roboto',Helvetica] font-bold text-2xl tracking-[0] leading-7 whitespace-nowrap">
        <span className="text-black">Activity</span>
        <span className="text-[#670098]"> Table</span>
      </h2>

      {/* Desktop Table */}
      <div className="hidden md:flex w-full gap-4 mb-8">
        <div className="flex-none w-[220px]">
          <div className="bg-[#321e5d] rounded-[45px_45px_0px_0px] h-[61px] flex items-center justify-center">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8">
              City
            </h3>
          </div>
          <div className="bg-[#f9eeff] rounded-[0px_0px_30px_30px] h-[600px] p-4 flex flex-col justify-around items-center">
            {tableData.map((row, index) => (
              <div
                key={index}
                className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-xl tracking-[0] leading-8 text-center px-2 w-full break-words"
              >
                {row.city}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-none w-[550px]">
          <div className="bg-[#321e5d] rounded-[45px_45px_0px_0px] h-[61px] flex items-center justify-center">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8">
              Activity
            </h3>
          </div>
          <div className="bg-[#f9eeff] rounded-[0px_0px_30px_30px] h-[600px] p-4 flex flex-col justify-around items-center">
            {tableData.map((row, index) => (
              <div
                key={index}
                className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-xl text-center tracking-[0] leading-8 px-4 w-full break-words"
              >
                {row.activity}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-none w-[220px]">
          <div className="bg-[#321e5d] rounded-[45px_45px_0px_0px] h-[61px] flex items-center justify-center">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8">
              Type
            </h3>
          </div>
          <div className="bg-[#f9eeff] rounded-[0px_0px_30px_30px] h-[600px] p-4 flex flex-col justify-around items-center">
            {tableData.map((row, index) => (
              <div
                key={index}
                className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-xl tracking-[0] leading-8 text-center px-2"
              >
                {row.type}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-none w-[220px]">
          <div className="bg-[#321e5d] rounded-[45px_45px_0px_0px] h-[61px] flex items-center justify-center">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-[26px] tracking-[0] leading-8">
              Time Required
            </h3>
          </div>
          <div className="bg-[#f9eeff] rounded-[0px_0px_30px_30px] h-[600px] p-4 flex flex-col justify-around items-center">
            {tableData.map((row, index) => (
              <div
                key={index}
                className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-xl tracking-[0] leading-8 text-center px-2"
              >
                {row.timeRequired}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden flex flex-col gap-3">
        {tableData.map((row, index) => (
          <div key={`mobile-${index}`} className="bg-[#f9eeff] rounded-lg p-4 border border-[#321e5d]">
            <div className="space-y-2">
              <div>
                <span className="[font-family:'Roboto',Helvetica] font-bold text-black text-sm">City: </span>
                <span className="[font-family:'Roboto',Helvetica] font-light text-black text-sm">{row.city}</span>
              </div>
              <div>
                <span className="[font-family:'Roboto',Helvetica] font-bold text-black text-sm">Activity: </span>
                <span className="[font-family:'Roboto',Helvetica] font-light text-black text-sm">{row.activity}</span>
              </div>
              <div>
                <span className="[font-family:'Roboto',Helvetica] font-bold text-black text-sm">Type: </span>
                <span className="[font-family:'Roboto',Helvetica] font-light text-black text-sm">{row.type}</span>
              </div>
              <div>
                <span className="[font-family:'Roboto',Helvetica] font-bold text-black text-sm">Time Required: </span>
                <span className="[font-family:'Roboto',Helvetica] font-light text-black text-sm">{row.timeRequired}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
