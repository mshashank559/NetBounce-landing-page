import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowLeft, Mail, Phone, ShieldCheck, Sparkles } from 'lucide-react';
import SkyBackground from './SkyBackground';

export default function ThankYouView({ leadData, onReset }) {
  return (
    <div className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center justify-center">
      {/* Moving Sky Background */}
      <SkyBackground />

      <div className="container mx-auto px-4 relative z-10 max-w-3xl">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white/95 backdrop-blur-2xl border border-white/80 rounded-3xl p-8 sm:p-12 text-center shadow-2xl relative overflow-hidden"
        >
          {/* Top Gold Accent */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-blue via-amber-400 to-blue-600" />

          {/* Success Check Icon */}
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-md border-4 border-emerald-50 animate-bounce" style={{ animationDuration: '3s' }}>
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-700 font-extrabold text-xs uppercase tracking-wider mb-3">
            <Sparkles className="w-4 h-4 text-emerald-600" /> Lead Submission Confirmed
          </span>

          <h1 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 mb-4">
            Thank You, {leadData?.fullName || 'Candidate'}!
          </h1>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            We have successfully received your placement request. A dedicated NetBounce recruiter will review your profile and contact you within <strong>24 business hours</strong>.
          </p>

          {/* Submitted Summary Pill */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-8 text-left text-sm max-w-lg mx-auto">
            <div className="font-extrabold text-slate-900 mb-3 uppercase tracking-wider text-xs border-b border-slate-200 pb-2">
              Submission Summary
            </div>
            <div className="space-y-2 text-slate-700">
              <div><strong>Service:</strong> {leadData?.serviceInterest || 'Job Placement'}</div>
              <div><strong>Account Type:</strong> {leadData?.userType || 'Individual'}</div>
              {leadData?.visaStatus && (
                <div><strong>Visa Status:</strong> {leadData.visaStatus}</div>
              )}
              <div><strong>Contact Email:</strong> {leadData?.email}</div>
              <div><strong>Contact Phone:</strong> {leadData?.phone}</div>
            </div>
          </div>

          {/* Direct Support Contacts */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8 text-sm">
            <a href="mailto:hello@netbounceplacement.com" className="flex items-center gap-2 text-brand-blue font-bold hover:underline">
              <Mail className="w-4 h-4" /> hello@netbounceplacement.com
            </a>
            <a href="tel:+18005550199" className="flex items-center gap-2 text-brand-blue font-bold hover:underline">
              <Phone className="w-4 h-4" /> +1 (800) 555-0199
            </a>
          </div>

          <button
            onClick={onReset}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-blue text-white font-black text-sm shadow-lg hover:bg-blue-600 hover:scale-105 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Submit Another Lead / Return Home</span>
          </button>

        </motion.div>
      </div>
    </div>
  );
}
