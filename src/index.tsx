import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ItineraryProvider } from "./context/ItineraryContext";
import { Home } from "./screens/Home";
import { ItineraryForm } from "./screens/ItineraryForm";
import { ItineraryPreview } from "./screens/ItineraryPreview";
import { BriefItinerary } from "./screens/BriefItinerary";
import "./index.css";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <ItineraryProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/form" element={<ItineraryForm />} />
          <Route path="/preview" element={<ItineraryPreview />} />
          <Route path="/itinerary" element={<BriefItinerary staticMode={true} />} />
        </Routes>
      </BrowserRouter>
    </ItineraryProvider>
  </StrictMode>,
);
