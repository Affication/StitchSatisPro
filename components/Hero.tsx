import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="py-16 sm:py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 items-center">
        <div className="flex flex-col gap-6 text-center lg:text-left items-center lg:items-start animate-in slide-in-from-bottom-8 fade-in duration-700">
          <div className="flex flex-col gap-4">
            <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl lg:text-6xl text-balance">
              AI-Powered Google Review Management for Local Businesses
            </h1>
            <h2 className="text-gray-300 text-base font-normal leading-normal sm:text-lg max-w-xl mx-auto lg:mx-0">
              Automatically respond to reviews, analyze sentiment, and grow your reputation with SatisPro.
            </h2>
          </div>
          <button className="flex w-fit min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity shadow-lg shadow-primary/25 hover:shadow-primary/40">
            <span className="truncate">Try for Free</span>
          </button>
        </div>
        
        <div className="relative group w-full h-64 sm:h-80 lg:h-96 rounded-xl overflow-hidden shadow-2xl shadow-primary/10 animate-in slide-in-from-right-8 fade-in duration-1000 delay-200">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"></div>
          <div 
            className="w-full h-full bg-cover bg-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
            role="img"
            aria-label="A dashboard with colorful charts and graphs showing business analytics and positive trends."
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC-BEGekSJyJAnTiqN_JWA_eSXCQM5K-zV7EngkdWFTdt3S6kYFSa2ZRc2MlMJj8_TAPhfXMtFFbq0uzjTeQPBJjWfn3Z4dqrfrA0lo0x0KdqKfX5IxcN3xi7CsXZtC_njs48OzvlnldG3w0BthbGgAqnGFOtCD5dtTe3HGUHAwsLQ13koIaF1xdC7p-z64n8pWyylEG5I6dJDl7RZYl2j2rinSvURLfTe-an3yrWsXDiRmIAncs74SOPfJDa4A2lnn63jOtHp_S9c')" }}
          >
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;