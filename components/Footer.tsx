import React from 'react';

const Footer: React.FC = () => {
  const links = {
    Product: ['Features', 'Pricing', 'Industries'],
    Company: ['About Us', 'Contact', 'Careers'],
    Legal: ['Privacy Policy', 'Terms of Service']
  };

  return (
    <footer className="border-t border-white/10 mt-16 bg-background-dark">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="size-6 text-primary">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path clipRule="evenodd" d="M24 4H6V17.3333V30.6667H24V44H42V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
                </svg>
              </div>
              <h2 className="text-white text-lg font-bold">SatisPro</h2>
            </div>
            <p className="text-sm text-gray-400">AI-powered review management.</p>
          </div>
          
          {Object.entries(links).map(([category, items]) => (
            <div key={category} className="flex flex-col gap-4">
              <h3 className="font-semibold text-white">{category}</h3>
              {items.map((item) => (
                <a key={item} className="text-sm text-gray-400 hover:text-white transition-colors" href="#">
                  {item}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
          <p>© 2024 SatisPro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;