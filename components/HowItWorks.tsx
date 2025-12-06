import React from 'react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      step: 1,
      title: "Connect Account",
      desc: "Securely link your Google Business Profile with a single click."
    },
    {
      step: 2,
      title: "Configure AI",
      desc: "Set your desired tone and let our AI learn about your business."
    },
    {
      step: 3,
      title: "Watch it Grow",
      desc: "Our AI works 24/7 to manage reviews and boost your online reputation."
    }
  ];

  return (
    <section className="py-16 sm:py-24">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-4 max-w-3xl mx-auto text-center">
          <h2 className="text-white tracking-light text-3xl font-bold leading-tight sm:text-4xl sm:font-black sm:tracking-[-0.033em]">
            Get Started in 3 Simple Steps
          </h2>
          <p className="text-gray-300 text-base font-normal leading-normal">
            Launch SatisPro in minutes and start seeing results almost immediately.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((item) => (
            <div key={item.step} className="flex flex-col items-center text-center gap-4 group">
              <div className="flex items-center justify-center size-12 rounded-full bg-primary text-white font-bold text-xl shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform duration-300">
                {item.step}
              </div>
              <h3 className="text-white text-lg font-bold">{item.title}</h3>
              <p className="text-gray-400 text-sm max-w-xs">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;