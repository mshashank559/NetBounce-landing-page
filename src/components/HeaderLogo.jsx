import React from 'react';

export default function HeaderLogo() {
  return (
    <div className="absolute top-6 left-6 sm:left-10 md:left-14 z-40 flex items-center">
      <a href="#" aria-label="NetBounce Placement Home" className="block group">
        <img 
          src="/assets/logo.png" 
          alt="NetBounce Placement LLC" 
          className="h-10 sm:h-12 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105 filter drop-shadow-lg"
        />
      </a>
    </div>
  );
}
