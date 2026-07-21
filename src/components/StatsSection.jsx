import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: '1,500+', label: 'Successful Placements' },
  { value: '98%', label: 'Placement Success Rate' },
  { value: '300+', label: 'Partner Employers' },
  { value: '8+', label: 'Years of Excellence' },
];

export default function StatsSection() {
  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="bg-slate-950/80 backdrop-blur-2xl border border-white/15 rounded-3xl p-10 sm:p-14 shadow-2xl relative">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white font-bold text-xs uppercase tracking-widest mb-3 border border-white/20">
              Proven Track Record
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-4xl text-white">
              Why Candidates & Employers Trust NetBounce
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="p-4"
              >
                <div className="font-heading font-black text-4xl sm:text-5xl text-brand-blue mb-2 drop-shadow-md">
                  {stat.value}
                </div>
                <div className="text-sm sm:text-base font-semibold text-slate-300">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
