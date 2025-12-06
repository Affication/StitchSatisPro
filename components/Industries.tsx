import React, { useState } from 'react';
import { Check } from 'lucide-react';

type IndustryKey = 'Restaurants' | 'Salons' | 'Retail' | 'Healthcare';

const Industries: React.FC = () => {
  const [activeTab, setActiveTab] = useState<IndustryKey>('Restaurants');

  const industryData: Record<IndustryKey, { image: string, points: string[] }> = {
    Restaurants: {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDog0WOZ4ioa4sO_s3UieV53isy37IbHQSuln44WmCtRN-olROFKwjBSP4sfwWeSdCxnFix1JcJjuR3SZZbwy52k3Z_1E6X4ToDuR56koFLbgthDxPHbU5lSLPqkIgpSLVleKkAECqIaveGrXLsl5ufsQ-yHmP3sXYPx2eMU7oKUOvan24i-EIyjolIpiRtm8-iN7TNc55BB9lIuNe5vQkwwnW40jkdSsF3sfEkBmOeurrMFt5KEbqcoZIZyzNRmtNtphCquxpuy9g",
      points: [
        "Respond to diner feedback in seconds.",
        "Highlight positive reviews on social media.",
        "Identify menu items people love or hate."
      ]
    },
    Salons: {
      image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1600",
      points: [
        "Manage stylist reputation individually.",
        "Automate appointment follow-ups.",
        "Showcase customer transformations."
      ]
    },
    Retail: {
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1600",
      points: [
        "Address product availability complaints.",
        "Drive foot traffic with positive sentiment.",
        "Monitor multi-location performance."
      ]
    },
    Healthcare: {
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1600",
      points: [
        "Maintain patient trust and confidentiality.",
        "Improve clinic operational efficiency.",
        "Filter feedback by department."
      ]
    }
  };

  const tabs: IndustryKey[] = ['Restaurants', 'Salons', 'Retail', 'Healthcare'];

  return (
    <section className="py-16 sm:py-24" id="industries">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2 max-w-3xl mx-auto text-center">
          <h2 className="text-white text-3xl font-bold leading-tight tracking-[-0.015em] sm:text-4xl">Built for Your Industry</h2>
          <p className="text-gray-300 text-base font-normal leading-normal">See how SatisPro helps businesses just like yours succeed.</p>
        </div>
        
        <div>
          <div className="border-b border-white/10 flex justify-center gap-4 sm:gap-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex flex-col items-center justify-center border-b-[3px] pb-3 pt-4 px-2 transition-colors duration-200 outline-none ${
                  activeTab === tab 
                    ? 'border-b-primary text-white' 
                    : 'border-b-transparent text-gray-400 hover:text-white'
                }`}
              >
                <p className="text-sm font-bold leading-normal tracking-[0.015em] whitespace-nowrap">{tab}</p>
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 items-center lg:grid-cols-2 animate-in fade-in slide-in-from-bottom-4 duration-500 key={activeTab}">
            <div 
              className="w-full h-80 rounded-xl bg-gray-800/50 bg-cover bg-center shadow-lg shadow-black/20"
              style={{ backgroundImage: `url('${industryData[activeTab].image}')` }}
              role="img"
              aria-label={`${activeTab} environment`}
            />
            <div className="flex flex-col gap-4">
               {industryData[activeTab].points.map((point, index) => (
                 <div key={index} className="flex items-center gap-3">
                   <div className="bg-primary/20 text-primary rounded-full p-2 flex-shrink-0">
                     <Check className="size-5" />
                   </div>
                   <p className="text-white font-medium">{point}</p>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Industries;