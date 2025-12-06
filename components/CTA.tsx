import React from 'react';

const CTA: React.FC = () => {
  return (
    <section className="py-16 sm:py-24">
      <div className="bg-[#1F2937]/50 rounded-xl p-8 sm:p-12 text-center flex flex-col items-center gap-6 border border-white/5 relative overflow-hidden">
        {/* Abstract decoration */}
        <div className="absolute top-0 right-0 -mr-12 -mt-12 size-48 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-12 -mb-12 size-48 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>

        <h2 className="text-white text-3xl font-bold tracking-tight relative z-10">Ready to Grow Your Business?</h2>
        <p className="text-gray-300 max-w-xl relative z-10">
          Join hundreds of local businesses who trust SatisPro to manage their online reputation. Get started today and turn your reviews into revenue.
        </p>
        <button className="flex relative z-10 w-fit min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity shadow-lg shadow-primary/25">
          <span className="truncate">Start Your Free Trial</span>
        </button>
      </div>
    </section>
  );
};

export default CTA;