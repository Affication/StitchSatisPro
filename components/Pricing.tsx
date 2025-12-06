import React from 'react';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  const plans = [
    {
      name: "Starter",
      price: "$29",
      description: "Perfect for single-location businesses just getting started.",
      features: [
        "1 Business Location",
        "50 AI Replies / mo",
        "Basic Sentiment Analysis",
        "Email Support"
      ],
      highlighted: false,
      cta: "Start Free Trial"
    },
    {
      name: "Growth",
      price: "$79",
      description: "Everything growing businesses need to dominate their market.",
      features: [
        "Up to 5 Locations",
        "Unlimited AI Replies",
        "Advanced Sentiment & Trends",
        "Review Generation Campaigns",
        "Priority Support"
      ],
      highlighted: true,
      cta: "Get Started"
    },
    {
      name: "Agency",
      price: "$199",
      description: "For agencies and franchises managing multiple brands.",
      features: [
        "Unlimited Locations",
        "White-label Reports",
        "API Access",
        "Dedicated Account Manager",
        "Custom Integrations"
      ],
      highlighted: false,
      cta: "Contact Sales"
    }
  ];

  return (
    <section className="py-16 sm:py-24" id="pricing">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-4 max-w-3xl mx-auto text-center">
          <h2 className="text-white tracking-light text-3xl font-bold leading-tight sm:text-4xl sm:font-black sm:tracking-[-0.033em]">
            Simple, Transparent Pricing
          </h2>
          <p className="text-gray-300 text-base font-normal leading-normal">
            Choose the plan that fits your business needs. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`flex flex-col rounded-2xl p-8 relative transition-all duration-300 ${
                plan.highlighted 
                  ? 'bg-primary/10 border-2 border-primary shadow-2xl shadow-primary/20 scale-105 z-10' 
                  : 'bg-[#1F2937]/50 border border-white/10 hover:border-white/20'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                  Most Popular
                </div>
              )}
              
              <div className="flex flex-col gap-2 mb-6">
                <h3 className="text-white text-xl font-bold">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-white">{plan.price}</span>
                  <span className="text-gray-400">/month</span>
                </div>
                <p className="text-gray-400 text-sm mt-2">{plan.description}</p>
              </div>

              <div className="h-px w-full bg-white/10 mb-6"></div>

              <ul className="flex flex-col gap-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                    <Check className="size-5 text-primary shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                className={`w-full py-3 rounded-lg font-bold transition-all ${
                  plan.highlighted
                    ? 'bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/25'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;