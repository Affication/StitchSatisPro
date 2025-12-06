import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Owner, The Daily Grind Cafe",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
      content: "SatisPro saved me hours every week. The AI responses sound just like me, and customers appreciate the quick replies. It's like having a dedicated reputation manager.",
      stars: 5
    },
    {
      name: "Mike Rossi",
      role: "Manager, Rossi's Italian Bistro",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150",
      content: "Our rating went from 4.2 to 4.8 in just two months. The sentiment analysis is a game changer for understanding what dishes our customers really love.",
      stars: 5
    },
    {
      name: "Emily Chen",
      role: "Director, Luxe Salon",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150",
      content: "Finally, a tool that handles both positive and negative reviews with grace. The review generation campaigns have helped us gather 50+ new 5-star reviews.",
      stars: 5
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-background-dark/50" id="testimonials">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-4 max-w-3xl mx-auto text-center">
          <h2 className="text-white tracking-light text-3xl font-bold leading-tight sm:text-4xl sm:font-black sm:tracking-[-0.033em]">
            Trusted by Local Businesses
          </h2>
          <p className="text-gray-300 text-base font-normal leading-normal">
            Don't just take our word for it. Here's what business owners are saying about SatisPro.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <div key={index} className="flex flex-col gap-6 rounded-xl border border-white/10 bg-[#1F2937]/50 p-8 relative hover:bg-[#1F2937]/80 transition-colors">
              <Quote className="absolute top-8 right-8 text-primary/20 size-10" />
              
              <div className="flex gap-1">
                {[...Array(item.stars)].map((_, i) => (
                  <Star key={i} className="size-5 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              
              <p className="text-gray-300 text-base italic leading-relaxed flex-grow">
                "{item.content}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="size-12 rounded-full object-cover border-2 border-primary/20"
                />
                <div className="flex flex-col">
                  <span className="text-white font-bold text-sm">{item.name}</span>
                  <span className="text-gray-400 text-xs">{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;