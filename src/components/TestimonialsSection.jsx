import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ArrowRight, Award, Sparkles, CheckCircle2 } from 'lucide-react';

const testimonials = [
  {
    headline: "From F-1 OPT Visa Pressure to Top Tech Offer — Arita's Journey",
    story: "Arita's journey proves that the right resume optimization and targeted 1-on-1 recruiter outreach completely changes the outcome. He secured a full-time Senior Data Engineer role in under 3 weeks.",
    name: "Arita Shom",
    role: "Senior Data Engineer",
    company: "Enterprise Cloud Systems",
    visa: "F1-OPT Candidate",
    rating: 5,
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    bgGradient: "from-blue-600 to-indigo-700",
  },
  {
    headline: "Secured Full-Time Data Analyst Role in 18 Days — Mehraaz's Story",
    story: "Mehraaz's story is a testament to finding direct hiring managers. NetBounce assigned a dedicated recruiter who scheduled 4 direct interview loops and handled salary negotiations.",
    name: "Mehraaz Inu",
    role: "Lead Data Analyst",
    company: "Healthcare Analytics Corp",
    visa: "H1B Sponsored",
    rating: 5,
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    bgGradient: "from-emerald-600 to-teal-700",
  },
  {
    headline: "Landed Senior Project Engineer Position — Shiva's Career Breakthrough",
    story: "Shiva's hard work paired with NetBounce's direct partner network resulted in a full-time Project Engineer role with complete visa sponsorship support.",
    name: "Shiva Mandari",
    role: "Senior Project Engineer",
    company: "Global Infrastructure LLC",
    visa: "Green Card Candidate",
    rating: 5,
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    bgGradient: "from-amber-500 to-orange-600",
  },
  {
    headline: "From OPT Extension to Full-Time Software Engineer — Priya's Story",
    story: "Priya landed her dream software engineering role at a Fortune 500 financial firm within 14 days of connecting with her dedicated NetBounce recruiter.",
    name: "Priya Sharma",
    role: "Full Stack Developer",
    company: "Financial Systems Inc",
    visa: "F1-OPT Extension",
    rating: 5,
    photoUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80",
    bgGradient: "from-purple-600 to-indigo-800",
  },
];

// Duplicate list for seamless infinite marquee loop
const marqueeTestimonials = [...testimonials, ...testimonials];

export default function TestimonialsSection() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      
      {/* Background Glow Beams */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-brand-blue/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-6xl mb-12 text-center relative z-10">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 text-amber-300 font-extrabold text-xs uppercase tracking-widest mb-3 backdrop-blur-md border border-white/15">
          <Sparkles className="w-3.5 h-3.5" /> Proven Placement Success Stories
        </span>
        <h2 className="font-heading font-black text-3xl sm:text-5xl text-white leading-tight mb-4">
          Trusted By Thousands Of <span className="text-brand-blue underline decoration-amber-400 decoration-wavy">Placed Professionals</span>
        </h2>
        <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
          See how NetBounce Placement connects candidates with top U.S. employers through dedicated 1-on-1 recruiters.
        </p>
      </div>

      {/* Infinite Horizontal Marquee Container */}
      <div 
        className="relative w-full overflow-hidden py-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div 
          className="flex gap-6 w-max"
          animate={{ x: isPaused ? undefined : ['0%', '-50%'] }}
          transition={{ 
            ease: 'linear', 
            duration: 35, 
            repeat: Infinity 
          }}
          style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
        >
          {marqueeTestimonials.map((item, idx) => (
            <div 
              key={idx}
              className="w-[360px] sm:w-[420px] bg-white text-slate-900 rounded-3xl p-6 shadow-2xl border border-white/80 flex flex-col justify-between flex-shrink-0 group hover:shadow-brand-blue/30 transition-all duration-300 hover:-translate-y-2 cursor-pointer"
            >
              <div>
                {/* Taller Portrait Image Container (h-64 sm:h-72) with object-center framing */}
                <div className={`relative h-64 sm:h-72 rounded-2xl bg-gradient-to-tr ${item.bgGradient} overflow-hidden mb-5 shadow-md`}>
                  <img 
                    src={item.photoUrl} 
                    alt={item.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Overlapping Badge Pill */}
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full text-[11px] font-extrabold text-slate-900 shadow-md flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-brand-blue" /> Success Story
                  </div>
                </div>

                {/* Card Title Headline */}
                <h3 className="font-heading font-black text-lg text-slate-900 leading-snug mb-3 group-hover:text-brand-blue transition-colors">
                  {item.headline}
                </h3>

                {/* Short Narrative Copy */}
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                  {item.story}
                </p>
              </div>

              {/* Bottom Footer Info & CTA */}
              <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                <div>
                  <div className="font-heading font-extrabold text-sm text-slate-900">
                    {item.name}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-brand-blue font-bold">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" /> {item.role}
                  </div>
                  
                  {/* 5-Star Rating */}
                  <div className="flex text-amber-400 gap-0.5 mt-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Read Full Story Button */}
                <button className="px-3.5 py-1.5 rounded-full bg-slate-100 group-hover:bg-brand-blue group-hover:text-white text-slate-700 font-bold text-xs transition-all flex items-center gap-1 shadow-sm">
                  <span>Read Full Story</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

            </div>
          ))}
        </motion.div>
      </div>

    </section>
  );
}
