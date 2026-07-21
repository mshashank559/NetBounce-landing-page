import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowLeft, Mail, Phone } from 'lucide-react';

export default function ThankYouModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl animate-in fade-in duration-300">
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-3xl max-w-xl w-full p-8 sm:p-10 text-center shadow-2xl relative overflow-hidden border border-slate-200"
      >
        <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-md">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h2 className="font-heading font-black text-3xl text-slate-900 mb-3">
          Thank You for Reaching Out!
        </h2>

        <p className="text-slate-600 text-base leading-relaxed mb-6">
          We have successfully received your information. A dedicated NetBounce talent specialist will review your request and contact you within <strong>24 business hours</strong>.
        </p>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-8 text-left text-sm">
          <div className="font-bold text-slate-900 mb-2">Need Urgent Assistance?</div>
          <div className="flex flex-col sm:flex-row gap-4 text-slate-600">
            <a href="mailto:hello@netbounceplacement.com" className="flex items-center gap-2 text-brand-blue font-semibold hover:underline">
              <Mail className="w-4 h-4" /> hello@netbounceplacement.com
            </a>
            <a href="tel:+18005550199" className="flex items-center gap-2 text-brand-blue font-semibold hover:underline">
              <Phone className="w-4 h-4" /> +1 (800) 555-0199
            </a>
          </div>
        </div>

        <button
          onClick={onClose}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-blue text-white font-extrabold text-sm shadow-lg hover:bg-blue-600 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Landing Page</span>
        </button>
      </motion.div>

    </div>
  );
}
