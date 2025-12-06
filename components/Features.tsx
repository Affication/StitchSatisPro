import React from 'react';
import { Bot, Smile, Megaphone } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <Bot className="size-8" />,
      title: "AI-Powered Responses",
      description: "Instantly generate smart, personalized replies to every Google review."
    },
    {
      icon: <Smile className="size-8" />,
      title: "Sentiment Analysis",
      description: "Understand customer feedback at a glance with powerful sentiment tracking."
    },
    {
      icon: <Megaphone className="size-8" />,
      title: "Review Generation",
      description: "Launch campaigns to encourage your happiest customers to leave positive reviews."
    }
  ];

  return (
    <section className="py-16 sm:py-24" id="features">
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-4 max-w-3xl mx-auto text-center">
          <h2 className="text-white tracking-light text-3xl font-bold leading-tight sm:text-4xl sm:font-black sm:tracking-[-0.033em]">
            Powerful Features to Boost Your Reputation
          </h2>
          <p className="text-gray-300 text-base font-normal leading-normal">
            SatisPro provides everything you need to take control of your online reviews and turn them into a growth engine.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col flex-1 gap-4 rounded-xl border border-white/10 bg-[#1F2937]/50 p-6 hover:bg-[#1F2937]/80 transition-colors duration-300 group">
              <div className="text-primary group-hover:scale-110 transition-transform duration-300 origin-left">
                {feature.icon}
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-white text-lg font-bold leading-tight">{feature.title}</h3>
                <p className="text-gray-400 text-sm font-normal leading-normal">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;