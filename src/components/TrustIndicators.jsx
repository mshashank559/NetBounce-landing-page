import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Building2, Zap } from 'lucide-react';

const trustMetrics = [
  { icon: Award, value: '1,500+', label: 'Successful Placements', sub: 'Across Top U.S. Companies' },
  { icon: Building2, value: '300+', label: 'Hiring Partners', sub: 'Fortune 500 & Tech Firms' },
  { icon: Users, value: '98%', label: 'Placement Success Rate', sub: 'Verified Direct Roles' },
  { icon: Zap, value: '24 Hours', label: 'Fast Recruiter Match', sub: '1-on-1 Dedicated Support' },
];

export default function TrustIndicators() {
  return (
    <section className="py-16 bg-slate-900 text-white relative z-10 border-t border-b border-white/10">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {trustMetrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
              >
                <div className="w-10 h-10 rounded-full bg-brand-blue/20 text-brand-blue flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="font-heading font-black text-3xl sm:text-4xl text-white mb-1">
                  {item.value}
                </div>
                <div className="text-sm font-bold text-slate-200">
                  {item.label}
                </div>
                <div className="text-xs text-slate-400 mt-1 font-medium">
                  {item.sub}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
