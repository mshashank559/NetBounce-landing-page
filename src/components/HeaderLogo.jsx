import React from 'react';
import { motion } from 'framer-motion';

export default function HeaderLogo() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ 
        opacity: 1, 
        y: [0, -5, 0] 
      }}
      transition={{ 
        y: {
          duration: 5,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut"
        },
        opacity: { duration: 0.8 }
      }}
      className="absolute top-6 left-6 sm:left-10 md:left-14 z-40 flex items-center"
    >
      <a href="#" aria-label="NetBounce Placement Home" className="block group">
        <img 
          src="/assets/logo.png" 
          alt="NetBounce Placement LLC" 
          className="h-10 sm:h-12 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105 filter drop-shadow-lg"
        />
      </a>
    </motion.div>
  );
}
