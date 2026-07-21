import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, ArrowRight, UserPlus, FileText, Compass, Award } from 'lucide-react';

const standardServices = [
  {
    icon: UserPlus,
    title: 'Recruitment Solutions',
    description: 'End-to-end talent acquisition and staff augmentation services for companies seeking pre-vetted, highly skilled professionals.',
    cta: 'Hire Talent Now',
  },
  {
    icon: FileText,
    title: 'Resume Support',
    description: 'Transform your resume with ATS-compliant formatting, industry keyword targeting, and professional recruiter review.',
    cta: 'Get Resume Review',
  },
  {
    icon: Compass,
    title: 'Career Guidance',
    description: 'Strategic consultation regarding U.S. employment markets, salary benchmarking, and career trajectory mapping.',
    cta: 'Schedule Session',
  },
  {
    icon: Award,
    title: 'Talent Acquisition',
    description: 'Custom staffing models, executive search, and high-volume recruiting for rapidly scaling enterprises.',
    cta: 'Partner With Us',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 text-brand-blue font-extrabold text-xs uppercase tracking-widest mb-3">
            Our Offerings
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 leading-tight mb-4">
            Comprehensive <span className="text-brand-blue">Placement & Hiring</span> Services
          </h2>
          <p className="text-slate-600 text-lg">
            Tailored recruitment solutions built to power candidates and businesses alike.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* FEATURED PRIMARY SERVICE CARD: Job Placement */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-2 bg-gradient-to-br from-[#07264E] via-[#0B4F9A] to-[#2A2566] text-white rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden flex flex-col justify-between"
          >
            {/* Featured Gold Badge */}
            <div className="absolute top-6 right-6 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-300 to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg">
              ⭐ Primary Service
            </div>

            <div>
              <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-md text-white flex items-center justify-center mb-6 border border-white/20">
                <Briefcase className="w-7 h-7" />
              </div>

              <h3 className="font-heading font-black text-2xl sm:text-3xl mb-4">
                Job Placement (Primary Service)
              </h3>

              <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-6 max-w-2xl">
                Our core end-to-end job placement service designed specifically for candidate success in the U.S. job market. We match candidates with verified corporate roles, manage application workflows, and facilitate direct interviews.
              </p>

              {/* Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-white/95">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>1-on-1 Dedicated Recruiter Match</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-white/95">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>OPT / CPT / H1B Work Authorization Support</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-white/95">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>Guaranteed Direct Employer Interviews</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-white/95">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>Resume Optimization & Portfolio Review</span>
                </div>
              </div>
            </div>

            <a 
              href="#lead-form"
              className="inline-flex items-center gap-2 self-start px-7 py-3.5 rounded-full bg-white text-slate-900 font-extrabold text-sm hover:bg-slate-100 hover:scale-105 transition-all shadow-xl"
            >
              <span>Apply For Job Placement</span>
              <ArrowRight className="w-4 h-4 text-brand-blue" />
            </a>

          </motion.div>

          {/* Standard Service Cards */}
          {standardServices.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:border-brand-blue transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 text-brand-blue flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-slate-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <a 
                  href="#lead-form"
                  className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-blue hover:gap-3 transition-all"
                >
                  <span>{item.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
