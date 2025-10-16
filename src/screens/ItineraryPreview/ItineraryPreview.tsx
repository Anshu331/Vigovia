import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useItinerary } from '../../context/ItineraryContext';
import { Button } from '../../components/ui/button';
import { BriefItinerary } from '../BriefItinerary';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const ItineraryPreview = (): JSX.Element => {
  const { itineraryData } = useItinerary();
  const navigate = useNavigate();
  const previewRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = React.useState(false);

  const handleGeneratePDF = async () => {
    if (!previewRef.current) return;

    setIsGenerating(true);
    try {
      const element = previewRef.current;
      
      // Get the full height of the content
      const canvas = await html2canvas(element, {
        scale: 2, // Higher quality
        useCORS: true,
        logging: false,
        windowHeight: element.scrollHeight,
      });

      const imgData = canvas.toDataURL('image/png');
      
      // A4 size in mm
      const pdfWidth = 210;
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      const pdf = new jsPDF({
        orientation: pdfHeight > pdfWidth ? 'portrait' : 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      // If content is taller than one page, we need to add multiple pages
      let position = 0;
      const pageHeight = 297; // A4 height in mm
      
      while (position < pdfHeight) {
        if (position > 0) {
          pdf.addPage();
        }
        
        pdf.addImage(
          imgData,
          'PNG',
          0,
          -position,
          pdfWidth,
          pdfHeight
        );
        
        position += pageHeight;
      }

      pdf.save('vigovia-itinerary.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Fixed Header with Actions */}
      <div className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4">
          {/* Desktop Header */}
          <div className="hidden md:flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-[#321e5d]">Itinerary Preview</h1>
              <p className="text-sm text-gray-600">Review your itinerary before generating PDF</p>
            </div>
            <div className="flex gap-4">
              <Button
                onClick={() => navigate('/form')}
                variant="outline"
              >
                ← Edit Itinerary
              </Button>
              <Button
                onClick={handleGeneratePDF}
                disabled={isGenerating}
                className="bg-[#541b9b] hover:bg-[#541b9b]/90"
              >
                {isGenerating ? 'Generating PDF...' : '📄 Download PDF'}
              </Button>
            </div>
          </div>

          {/* Mobile Header */}
          <div className="md:hidden flex flex-col gap-3">
            <div className="text-center">
              <h1 className="text-xl font-bold text-[#321e5d]">Itinerary Preview</h1>
              <p className="text-xs text-gray-600">Review before generating PDF</p>
            </div>
            <div className="flex flex-col gap-2">
              <Button
                onClick={handleGeneratePDF}
                disabled={isGenerating}
                className="bg-[#541b9b] hover:bg-[#541b9b]/90 w-full"
              >
                {isGenerating ? 'Generating PDF...' : '📄 Download PDF'}
              </Button>
              <Button
                onClick={() => navigate('/form')}
                variant="outline"
                className="w-full"
                size="sm"
              >
                ← Edit Itinerary
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Content */}
      <div className="py-8">
        <div ref={previewRef} className="bg-white">
          <BriefItinerary data={itineraryData} />
        </div>
      </div>
    </div>
  );
};

