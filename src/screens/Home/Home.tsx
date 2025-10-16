import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';

export const Home = (): JSX.Element => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <Card className="shadow-2xl border-2 border-[#541b9b]/20">
          <CardContent className="p-8 md:p-12">
            {/* Logo */}
            <div className="text-center mb-8">
              <div className="flex flex-col items-center gap-4 mb-6">
                <div className="text-6xl md:text-7xl [text-shadow:1.51px_2.01px_1.06px_#00000087] [font-family:'Red_Rose',Helvetica] font-normal">
                  <span className="text-[#321e5d]">vi</span>
                  <span className="text-[#936fe0]">go</span>
                  <span className="text-[#321e5d]">via</span>
                </div>
                <div className="[font-family:'Red_Hat_Text',Helvetica] font-medium text-[#321e5d] text-lg">
                  PLAN.PACK.GO
                </div>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#321e5d] mb-4">
                Itinerary Builder
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-2">
                Create Professional Travel Itineraries
              </p>
              <p className="text-sm md:text-base text-gray-500">
                Build custom itineraries and generate beautiful PDFs in minutes
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-purple-50 p-6 rounded-lg border-2 border-[#541b9b]/20">
                <div className="text-3xl mb-3">📝</div>
                <h3 className="font-bold text-lg text-[#321e5d] mb-2">Dynamic Form Builder</h3>
                <p className="text-gray-600 text-sm">
                  Add/remove days, flights, hotels, and activities with ease
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg border-2 border-[#541b9b]/20">
                <div className="text-3xl mb-3">📄</div>
                <h3 className="font-bold text-lg text-[#321e5d] mb-2">PDF Generation</h3>
                <p className="text-gray-600 text-sm">
                  Generate professional PDFs matching the design exactly
                </p>
              </div>

              <div className="bg-purple-50 p-6 rounded-lg border-2 border-[#541b9b]/20">
                <div className="text-3xl mb-3">📱</div>
                <h3 className="font-bold text-lg text-[#321e5d] mb-2">Fully Responsive</h3>
                <p className="text-gray-600 text-sm">
                  Works perfectly on desktop, tablet, and mobile devices
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg border-2 border-[#541b9b]/20">
                <div className="text-3xl mb-3">⚡</div>
                <h3 className="font-bold text-lg text-[#321e5d] mb-2">No Backend Needed</h3>
                <p className="text-gray-600 text-sm">
                  Everything runs in your browser - fast and secure
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => navigate('/form')}
                className="bg-[#541b9b] hover:bg-[#541b9b]/90 text-white px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                size="lg"
              >
                🚀 Start Building
              </Button>

              <Button
                onClick={() => navigate('/itinerary')}
                variant="outline"
                className="border-2 border-[#541b9b] text-[#541b9b] hover:bg-[#541b9b] hover:text-white px-8 py-6 text-lg font-semibold rounded-xl transition-all"
                size="lg"
              >
                👁️ View Sample
              </Button>
            </div>

            {/* Quick Info */}
            <div className="mt-8 pt-8 border-t-2 border-gray-200">
              <h3 className="font-bold text-center text-lg text-[#321e5d] mb-4">How It Works</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-[#541b9b] mb-2">1</div>
                  <p className="text-sm text-gray-600">Fill in your trip details and itinerary</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#541b9b] mb-2">2</div>
                  <p className="text-sm text-gray-600">Preview your beautiful itinerary</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#541b9b] mb-2">3</div>
                  <p className="text-sm text-gray-600">Download as professional PDF</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-600">
          <p className="text-sm">
            © 2024 Vigovia Tech Pvt. Ltd. | PLAN.PACK.GO
          </p>
        </div>
      </div>
    </div>
  );
};

