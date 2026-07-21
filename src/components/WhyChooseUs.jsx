import React from 'react';
import { motion } from 'framer-motion';
import { Users, CheckCircle, UserCheck, Zap, Shield, Building2 } from 'lucide-react';

const benefits = [
  {
    icon: Users,
    title: 'Industry Experts',
    description: 'Seasoned talent acquisition specialists and recruiters with deep knowledge of U.S. labor dynamics and compliance requirements.',
    bg: 'bg-[#EDF5FF]',
    iconBg: 'bg-blue-500/10 text-brand-blue',
  },
  {
    icon: CheckCircle,
    title: 'Verified Opportunities',
    description: 'Access direct, pre-screened job openings with vetted employers offering real career growth and visa-friendly policies.',
    bg: 'bg-[#FFF9E6]',
    iconBg: 'bg-amber-500/10 text-amber-600',
  },
  {
    icon: UserCheck,
    title: 'Dedicated Recruiters',
    description: 'Receive 1-on-1 personalized recruiter assignment to craft your profile, manage submissions, and advocate for your candidature.',
    bg: 'bg-[#FFF3EB]',
    iconBg: 'bg-orange-500/10 text-orange-600',
  },
  {
    icon: Zap,
    title: 'Fast Hiring Process',
    description: 'Accelerate your employment timeline with prioritized application reviews and direct hiring manager introductions.',
    bg: 'bg-[#FDF0F6]',
    iconBg: 'bg-pink-500/10 text-pink-600',
  },
  {
    icon: Shield,
    title: 'Personalized Support',
    description: 'End-to-end guidance including resume optimization, technical interview prep, and offer negotiation support.',
    bg: 'bg-[#EBF8F4]',
    iconBg: 'bg-emerald-500/10 text-emerald-600',
  },
  {
    icon: Building2,
    title: 'Vast Employer Network',
    description: 'Direct hiring relationships with top technology firms, healthcare systems, financial institutions, and corporate enterprises.',
    bg: 'bg-[#F3EFFF]',
    iconBg: 'bg-purple-500/10 text-purple-600',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 text-brand-blue font-extrabold text-xs uppercase tracking-widest mb-3">
            Why Choose Us
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 leading-tight mb-4">
            Your Trusted Partner in <span className="text-brand-blue">Career Success</span>
          </h2>
          <p className="text-slate-600 text-lg">
            We bridge the gap between skilled job seekers and top U.S. employers through personalized guidance and a direct recruitment network.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className={`${item.bg} rounded-3xl p-8 border border-black/5 shadow-sm hover:shadow-xl transition-all duration-300 relative group`}
              >
                <div className={`w-14 h-14 rounded-2xl bg-white ${item.iconBg} flex items-center justify-center mb-6 shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-heading font-bold text-xl text-slate-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
