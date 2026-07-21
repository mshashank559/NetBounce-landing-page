import React from 'react';
import { motion } from 'framer-motion';
import { Star, CheckCircle2, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Finding an OPT-friendly software engineering role felt overwhelming until NetBounce stepped in. My assigned recruiter landed me three direct interviews in 10 days!",
    name: "Priya Sharma",
    role: "Full Stack Software Engineer",
    visa: "F1-OPT Candidate",
    company: "Placed at Enterprise Tech Firm",
    rating: 5,
    avatarBg: "bg-brand-blue",
    initial: "P",
  },
  {
    quote: "The 1-on-1 dedicated recruiter guidance made all the difference. My resume was overhauled to match ATS standards, and I secured an H1B sponsored role.",
    name: "Rajesh Kumar",
    role: "Senior Data Engineer",
    visa: "H1B Professional",
    company: "Placed at Healthcare Corp",
    rating: 5,
    avatarBg: "bg-slate-900",
    initial: "R",
  },
  {
    quote: "NetBounce Placement eliminated all the middleman noise. They scheduled direct hiring manager interviews and managed salary negotiations flawlessly.",
    name: "Michael Vance",
    role: "Cloud Systems Architect",
    visa: "US Citizen",
    company: "Placed at Global Financials",
    rating: 5,
    avatarBg: "bg-amber-500 text-slate-950",
    initial: "M",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 text-brand-blue font-extrabold text-xs uppercase tracking-widest mb-3">
            Real Candidate Success
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 leading-tight mb-4">
            Trusted by Thousands of <span className="text-brand-blue">Placed Professionals</span>
          </h2>
          <p className="text-slate-600 text-lg">
            See how NetBounce Placement connects candidates with top U.S. hiring managers.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:border-brand-blue transition-all duration-300 flex flex-col justify-between relative group"
            >
              <div>
                {/* Rating */}
                <div className="flex gap-1 text-amber-400 mb-5">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <Quote className="w-8 h-8 text-brand-blue/20 mb-3" />

                <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic mb-6">
                  "{item.quote}"
                </p>
              </div>

              <div className="border-t border-slate-100 pt-5 flex items-center gap-3">
                <div className={`w-11 h-11 rounded-full ${item.avatarBg} text-white font-extrabold text-base flex items-center justify-center shadow-md`}>
                  {item.initial}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-slate-900">
                    {item.name}
                  </h4>
                  <div className="text-xs font-bold text-brand-blue flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{item.role}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium">
                    {item.visa} • {item.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
