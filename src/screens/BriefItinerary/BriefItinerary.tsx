import React from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Separator } from "../../components/ui/separator";
import { ActionButtonsSection } from "./sections/ActionButtonsSection";
import { ContactFormSection } from "./sections/ContactFormSection";
import { FAQSection } from "./sections/FAQSection";
import { FeaturedItemsSection } from "./sections/FeaturedItemsSection";
import { ItemDetailsSection } from "./sections/ItemDetailsSection";
import { MainContentSection } from "./sections/MainContentSection";
import { NavigationSection } from "./sections/NavigationSection";
import { NewsletterSection } from "./sections/NewsletterSection";
import { PricingTableSection } from "./sections/PricingTableSection";
import { SidebarSection } from "./sections/SidebarSection";
import { SummarySection } from "./sections/SummarySection";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { UserProfileSection } from "./sections/UserProfileSection";
import { ItineraryData } from "../../types/itinerary";

interface BriefItineraryProps {
  data?: ItineraryData;
  staticMode?: boolean; // If true, always show 4 days for sample view
}

const defaultTripDetails = [
  { label: "Departure From", value: "Mumbai" },
  { label: "Departure", value: "31/10/2025" },
  { label: "Arrival", value: "01/11/2025" },
  { label: "Destination", value: "Singapore" },
  { label: "No. Of Travellers", value: "4" },
];

const CompanyFooter = ({ imageSrc }: { imageSrc: string }) => (
  <div className="relative w-full max-w-[1176px] mx-auto px-4">
    <div className="hidden md:flex flex-col md:flex-row justify-between items-start gap-8">
      <div className="flex flex-col gap-3">
        <div className="[font-family:'Roboto',Helvetica] font-bold text-black text-xl tracking-[0] leading-8">
          Vigovia Tech Pvt. Ltd
        </div>
        <div className="[font-family:'Roboto',Helvetica] font-normal text-black text-xl tracking-[0] leading-8 max-w-[374px]">
          Registered Office: Hd-109 Cinnabar Hills, Links Business Park,
          Karnataka, India.
        </div>
      </div>

      <div className="[font-family:'Roboto',Helvetica] font-normal text-black text-xl tracking-[0] leading-normal flex-1 flex flex-wrap gap-2">
        <div className="flex items-center">
          <span className="font-bold">Phone</span>
          <span>: +91-9504061112</span>
        </div>
        <div className="flex items-center">
          <span className="font-bold">Email Id</span>
          <span>: Utkarsh@vigovia.com</span>
        </div>
        <div className="flex items-center">
          <span className="font-bold">Cin</span>
          <span>: U79110ka2024ptc191890</span>
        </div>
      </div>

      <div className="relative w-[230px] h-[113px] overflow-hidden flex-shrink-0">
        <div className="absolute -top-2.5 left-px w-[301px] h-[110px]">
          <div className="absolute top-[calc(50.00%_-_55px)] left-[calc(50.00%_-_150px)] w-[305px] h-[110px] flex flex-col gap-[4.8px]">
            <div className="-ml-1 h-[86px] w-[300.52px] self-center [text-shadow:1.31px_1.75px_0.92px_#00000087] [font-family:'Red_Rose',Helvetica] font-normal text-transparent text-[68.6px] tracking-[0] leading-[normal]">
              <span className="text-[#321e5d]">vi</span>
              <span className="text-[#936fe0]">go</span>
              <span className="text-[#321e5d]">via</span>
            </div>
            <div className="ml-[10.1px] w-[110px] h-[19px] [font-family:'Red_Hat_Text',Helvetica] font-medium text-[#321e5d] text-[14.3px] tracking-[0.21px] leading-[normal]">
              PLAN.PACK.GO
            </div>
          </div>
          <img
            className="absolute top-[89px] left-[118px] w-20 h-[21px]"
            alt="Group"
            src={imageSrc}
          />
        </div>
        <img
          className="absolute w-[18.58%] h-[43.37%] top-[54.27%] left-[81.07%]"
          alt="Vector"
          src="/vector-1.svg"
        />
      </div>
    </div>
    
    {/* Mobile Layout */}
    <div className="flex md:hidden flex-col gap-4">
      <div className="flex flex-col gap-2 text-center">
        <div className="[font-family:'Roboto',Helvetica] font-bold text-black text-base">
          Vigovia Tech Pvt. Ltd
        </div>
        <div className="[font-family:'Roboto',Helvetica] font-normal text-black text-sm leading-6">
          Registered Office: Hd-109 Cinnabar Hills, Links Business Park, Karnataka, India.
        </div>
      </div>

      <div className="[font-family:'Roboto',Helvetica] font-normal text-black text-sm leading-6 text-center">
        <div><span className="font-bold">Phone:</span> +91-9504061112</div>
        <div><span className="font-bold">Email:</span> Utkarsh@vigovia.com</div>
        <div><span className="font-bold">Cin:</span> U79110ka2024ptc191890</div>
      </div>

      <div className="relative w-[180px] h-[90px] overflow-hidden mx-auto flex-shrink-0">
        <div className="absolute -top-2.5 left-px w-[240px] h-[88px]">
          <div className="absolute top-[calc(50.00%_-_44px)] left-[calc(50.00%_-_120px)] w-[240px] h-[88px] flex flex-col gap-[4px]">
            <div className="-ml-1 h-[68px] w-[236px] self-center [text-shadow:1.31px_1.75px_0.92px_#00000087] [font-family:'Red_Rose',Helvetica] font-normal text-transparent text-[54px] tracking-[0] leading-[normal]">
              <span className="text-[#321e5d]">vi</span>
              <span className="text-[#936fe0]">go</span>
              <span className="text-[#321e5d]">via</span>
            </div>
            <div className="ml-[8px] w-[88px] h-[15px] [font-family:'Red_Hat_Text',Helvetica] font-medium text-[#321e5d] text-[11px] tracking-[0.18px] leading-[normal]">
              PLAN.PACK.GO
            </div>
          </div>
          <img
            className="absolute top-[70px] left-[94px] w-14 h-[17px]"
            alt="Group"
            src={imageSrc}
          />
        </div>
        <img
          className="absolute w-[18.58%] h-[43.37%] top-[54.27%] left-[81.07%]"
          alt="Vector"
          src="/vector-1.svg"
        />
      </div>
    </div>
  </div>
);

export const BriefItinerary = ({ data, staticMode = false }: BriefItineraryProps): JSX.Element => {
  const tripDetails = data ? [
    { label: "Departure From", value: data.tripDetails.departureFrom },
    { label: "Departure", value: data.tripDetails.departure },
    { label: "Arrival", value: data.tripDetails.arrival },
    { label: "Destination", value: data.tripDetails.destination },
    { label: "No. Of Travellers", value: data.tripDetails.numberOfTravelers },
  ] : defaultTripDetails;

  return (
    <div className="bg-white w-full min-h-screen flex flex-col">
      <div className="w-full max-w-[1207px] mx-auto px-4">
        <SummarySection />
      </div>

      <section className="relative w-full flex justify-center py-8">
        <Card className="w-full max-w-[1207px] mx-auto rounded-[30px] border-[#541b9b]">
          <CardContent className="p-8">
            {/* Desktop Layout */}
            <div className="hidden md:flex flex-wrap justify-between items-center gap-4">
              {tripDetails.map((detail, index) => (
                <div
                  key={index}
                  className="[font-family:'Roboto',Helvetica] font-normal text-black text-xl tracking-[0] leading-8"
                >
                  <span className="font-bold">{detail.label}: </span>
                  <span>{detail.value}</span>
                </div>
              ))}
            </div>
            {/* Mobile Layout */}
            <div className="flex md:hidden flex-col gap-3">
              {tripDetails.map((detail, index) => (
                <div
                  key={`mobile-${index}`}
                  className="[font-family:'Roboto',Helvetica] font-normal text-black text-base tracking-[0] leading-6"
                >
                  <span className="font-bold">{detail.label}: </span>
                  <span>{detail.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <div className="relative w-full flex justify-center">
        <Separator className="w-full max-w-[1207px]" />
      </div>

      {/* Day 1 - Always show (or default) */}
      <div className="w-full max-w-[1207px] mx-auto px-4 py-8">
        <SidebarSection dayData={data?.days?.[0]} />
      </div>

      {/* Day 2 - Show if exists OR in static mode */}
      {(staticMode || (data?.days && data.days.length > 1)) && (
        <>
          <div className="relative w-full flex justify-center">
            <Separator className="w-full max-w-[1207px]" />
          </div>

          <div className="w-full max-w-[1207px] mx-auto px-4 py-8">
            <MainContentSection dayData={data?.days?.[1]} />
          </div>
        </>
      )}

      {/* Day 3 - Show if exists OR in static mode */}
      {(staticMode || (data?.days && data.days.length > 2)) && (
        <>
          <div className="relative w-full flex justify-center">
            <Separator className="w-full max-w-[1207px]" />
          </div>

          <div className="w-full max-w-[1207px] mx-auto px-4 py-8">
            <UserProfileSection dayData={data?.days?.[2]} />
          </div>
        </>
      )}

      {/* CompanyFooter after Day 3 - Show if Day 3 exists OR in static mode */}
      {(staticMode || (data?.days && data.days.length > 2)) && (
        <>
          <div className="relative w-full flex justify-center">
            <Separator className="w-full max-w-[1207px]" />
          </div>

          <section className="relative w-full py-8">
            <CompanyFooter imageSrc="/group-111-4.png" />
          </section>
        </>
      )}

      {/* Day 4 - Show if exists OR in static mode */}
      {staticMode && (
        <>
          <div className="relative w-full flex justify-center">
            <Separator className="w-full max-w-[1404px]" />
          </div>

          <div className="w-full max-w-[1207px] mx-auto px-4 py-8">
            <ActionButtonsSection dayData={data?.days?.[3]} />
          </div>
        </>
      )}

      {/* Day 4 and beyond in dynamic mode - Only if exists */}
      {!staticMode && data?.days && data.days.length > 3 && data.days.slice(3).map((day, index) => (
        <React.Fragment key={`day-${index + 4}`}>
          <div className="relative w-full flex justify-center">
            <Separator className="w-full max-w-[1404px]" />
          </div>

          <div className="w-full max-w-[1207px] mx-auto px-4 py-8">
            <ActionButtonsSection dayData={day} />
          </div>
        </React.Fragment>
      ))}

      <div className="relative w-full flex justify-center">
        <Separator className="w-full max-w-[1207px]" />
      </div>

      <div className="w-full max-w-[1207px] mx-auto px-4 py-8">
        <NavigationSection flights={data?.flights} />
      </div>

      <div className="relative w-full flex justify-center">
        <Separator className="w-full max-w-[1207px]" />
      </div>

      <div className="w-full max-w-[1207px] mx-auto px-4 py-8">
        <FeaturedItemsSection hotels={data?.hotelBookings} />
      </div>

      <div className="relative w-full flex justify-center">
        <Separator className="w-full max-w-[1207px]" />
      </div>

      <section className="relative w-full py-8">
        <CompanyFooter imageSrc="/group-111-2.png" />
      </section>

      <div className="relative w-full flex justify-center">
        <Separator className="w-full max-w-[1207px]" />
      </div>

      <div className="w-full max-w-[1207px] mx-auto px-4 py-8">
        <ItemDetailsSection services={data?.scopeOfService} />
      </div>

      <div className="relative w-full flex justify-center">
        <Separator className="w-full max-w-[1207px]" />
      </div>

      <div className="w-full max-w-[1207px] mx-auto px-4 py-8">
        <PricingTableSection notes={data?.importantNotes} />
      </div>

      <div className="relative w-full flex justify-center">
        <Separator className="w-full max-w-[1207px]" />
      </div>

      <div className="w-full max-w-[1207px] mx-auto px-4 py-8">
        <TestimonialsSection inclusions={data?.inclusions} />
      </div>

      <div className="relative w-full flex justify-center">
        <Separator className="w-full max-w-[1207px]" />
      </div>

      <section className="relative w-full py-8">
        <CompanyFooter imageSrc="/group-111-1.png" />
      </section>

      <div className="relative w-full flex justify-center">
        <Separator className="w-full max-w-[1207px]" />
      </div>

      <div className="w-full max-w-[1207px] mx-auto px-4 py-8">
        <FAQSection activities={data?.activities} />
      </div>

      <div className="relative w-full flex justify-center">
        <Separator className="w-full max-w-[1207px]" />
      </div>

      <section className="relative w-full py-8">
        <div className="w-full max-w-[1200px] mx-auto px-4">
          {/* Desktop */}
          <h2 className="hidden md:block [font-family:'Roboto',Helvetica] font-bold text-[34px] tracking-[0] leading-8 mb-4">
            <span className="text-black">Terms and </span>
            <span className="text-[#670098]">Conditions</span>
          </h2>
          <a
            href="#"
            className="hidden md:inline [font-family:'Roboto',Helvetica] font-medium text-[#2f80ed] text-[26px] tracking-[0] leading-8 underline"
          >
            View all terms and conditions
          </a>
          
          {/* Mobile */}
          <h2 className="md:hidden [font-family:'Roboto',Helvetica] font-bold text-2xl tracking-[0] leading-7 mb-3">
            <span className="text-black">Terms and </span>
            <span className="text-[#670098]">Conditions</span>
          </h2>
          <a
            href="#"
            className="md:hidden [font-family:'Roboto',Helvetica] font-medium text-[#2f80ed] text-lg tracking-[0] leading-6 underline"
          >
            View all terms and conditions
          </a>
        </div>
      </section>

      <div className="relative w-full flex justify-center">
        <Separator className="w-full max-w-[1207px]" />
      </div>

      <section className="relative w-full py-8">
        <CompanyFooter imageSrc="/group-111-3.png" />
      </section>

      <div className="relative w-full flex justify-center">
        <Separator className="w-full max-w-[1207px]" />
      </div>

      <div className="w-full max-w-[1207px] mx-auto px-4 py-8">
        <ContactFormSection paymentPlan={data?.paymentPlan} />
      </div>

      <div className="w-full max-w-[1207px] mx-auto px-4 py-8">
        <NewsletterSection visaDetails={data?.visaDetails} />
      </div>

      <div className="relative w-full flex justify-center">
        <Separator className="w-full max-w-[1207px]" />
      </div>

      <section className="relative w-full py-12 flex justify-center">
        {/* Desktop */}
        <div className="hidden md:flex flex-col items-center gap-8">
          <div className="text-5xl tracking-[0.72px] [font-family:'Red_Hat_Text',Helvetica] font-medium text-[#321e5d] leading-[normal]">
            PLAN.PACK.GO!
          </div>
          <Button
            className="bg-[#541b9b] hover:bg-[#541b9b]/90 rounded-[52px] px-16 py-6 h-auto"
            size="lg"
          >
            <span className="[font-family:'Roboto',Helvetica] font-semibold text-white text-[26px] tracking-[0] leading-[27px]">
              Book Now
            </span>
          </Button>
        </div>
        
        {/* Mobile */}
        <div className="flex md:hidden flex-col items-center gap-6">
          <div className="text-3xl tracking-[0.54px] [font-family:'Red_Hat_Text',Helvetica] font-medium text-[#321e5d] leading-[normal]">
            PLAN.PACK.GO!
          </div>
          <Button
            className="bg-[#541b9b] hover:bg-[#541b9b]/90 rounded-[52px] px-10 py-4 h-auto"
            size="lg"
          >
            <span className="[font-family:'Roboto',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[22px]">
              Book Now
            </span>
          </Button>
        </div>
      </section>

      <div className="relative w-full flex justify-center">
        <Separator className="w-full max-w-[1207px]" />
      </div>

      <section className="relative w-full py-8">
        <CompanyFooter imageSrc="/group-111-5.png" />
      </section>
    </div>
  );
};
