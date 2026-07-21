import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    num: '1',
    title: 'Submit Details',
    desc: 'Fill out our simple "Get Started" form with your contact info, background, and work authorization status.',
  },
  {
    num: '2',
    title: 'Our Team Reviews',
    desc: 'Our talent specialists evaluate your qualifications and align your profile with active employer openings.',
  },
  {
    num: '3',
    title: 'Connect With Recruiters',
    desc: 'Get matched 1-on-1 with a dedicated recruiter who schedules direct employer interviews for you.',
  },
  {
    num: '4',
    title: 'Get Placed',
    desc: 'Secure your target job offer with full salary negotiation and onboarding guidance from our expert team.',
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 text-brand-blue font-extrabold text-xs uppercase tracking-widest mb-3">
            How It Works
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 leading-tight mb-4">
            Simple 4-Step <span className="text-brand-blue">Placement Process</span>
          </h2>
          <p className="text-slate-600 text-lg">
            Our streamlined workflow gets you placed in verified roles faster than traditional job boards.
          </p>
        </div>

        {/* 4 Process Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:border-brand-blue transition-all duration-300 relative pt-12"
            >
              {/* Step Number Circle */}
              <div className="absolute -top-6 left-8 w-12 h-12 rounded-full bg-gradient-to-r from-brand-navy to-brand-blue text-white font-heading font-black text-lg flex items-center justify-center shadow-lg">
                {step.num}
              </div>

              <h3 className="font-heading font-bold text-xl text-slate-900 mb-3">
                {step.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
