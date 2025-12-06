import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How does the AI response generation work?",
      answer: "SatisPro drafts AI replies to Google reviews using advanced Large Language Models to analyze the context, sentiment, and specific details. It then generates a professional, personalized response that aligns with your brand voice, which you can approve manually or set to auto-post."
    },
    {
      question: "Can I use SatisPro for platforms other than Google?",
      answer: "Currently, SatisPro connects to your Google Business Profile directly, as this platform drives the majority of local search traffic. We are actively working on integrations for Yelp, Facebook, and TripAdvisor to be released soon."
    },
    {
      question: "How does SatisPro help improve my reputation?",
      answer: "SatisPro helps you get more 5-star Google reviews by automating responses and running review generation campaigns. These campaigns encourage your happiest customers to leave positive feedback, directly elevating your local SEO and business rating."
    },
    {
      question: "Is there a limit to how many reviews I can manage?",
      answer: "Our Starter plan includes 50 AI replies per month. The Growth and Agency plans offer unlimited review responses, so you never have to worry about hitting a cap during busy seasons."
    },
    {
      question: "Do I need to enter my credit card to try it?",
      answer: "No! We offer a 14-day free trial that gives you full access to the Growth plan features. You only need to add payment details if you decide to continue using SatisPro after the trial."
    }
  ];

  return (
    <section className="py-16 sm:py-24 max-w-3xl mx-auto w-full" id="faq">
      <div className="flex flex-col gap-12">
        <div className="text-center flex flex-col gap-4">
          <h2 className="text-white text-3xl font-bold leading-tight sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-300">
            Everything you need to know about the product and billing.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-white/10 rounded-xl bg-[#1F2937]/30 overflow-hidden transition-all duration-200"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex items-center justify-between w-full p-6 text-left"
              >
                <span className="text-white font-semibold text-lg pr-4">{faq.question}</span>
                <ChevronDown 
                  className={`text-gray-400 transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              
              <div 
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  openIndex === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-transparent">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;