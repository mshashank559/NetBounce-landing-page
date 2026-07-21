import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Lock, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function LeadFormSection({ onSuccess }) {
  const [userType, setUserType] = useState('Individual');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    serviceInterest: 'Job Placement',
    visaStatus: '',
    contactMethod: 'Phone',
    requirement: '',
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    const phoneRegex = /^[\d\s\+\-\(\)]{7,20}$/;
    if (!phoneRegex.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number.';
    }
    if (userType === 'Individual' && !formData.visaStatus) {
      newErrors.visaStatus = 'Please select your visa status.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Trigger Confetti Blast
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      console.log('Form Lead Data:', { ...formData, userType });
      
      // Trigger Thank You Callback
      if (onSuccess) onSuccess();
    }
  };

  return (
    <section id="lead-form" className="py-24 bg-gradient-to-b from-slate-50 to-blue-50 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-200 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Top Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-blue via-amber-400 to-blue-600" />

          {/* Left Column: Value Prop */}
          <div className="lg:col-span-5">
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 text-brand-blue font-extrabold text-xs uppercase tracking-widest mb-3">
              Get Started Today
            </span>
            
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 leading-tight mb-4">
              Ready to Accelerate Your <span className="text-brand-blue">Career Journey?</span>
            </h2>

            <p className="text-slate-600 text-base leading-relaxed mb-8">
              Fill out the form to connect directly with our expert job placement team and access verified U.S. employment opportunities.
            </p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-slate-800 font-semibold text-sm">
                <div className="w-7 h-7 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center flex-shrink-0 font-bold">✓</div>
                <span>100% Free Initial Placement Consultation</span>
              </li>
              <li className="flex items-center gap-3 text-slate-800 font-semibold text-sm">
                <div className="w-7 h-7 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center flex-shrink-0 font-bold">✓</div>
                <span>Dedicated Recruiter Assigned Within 24 Hours</span>
              </li>
              <li className="flex items-center gap-3 text-slate-800 font-semibold text-sm">
                <div className="w-7 h-7 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center flex-shrink-0 font-bold">✓</div>
                <span>Access to Pre-Screened & Visa-Friendly Employers</span>
              </li>
              <li className="flex items-center gap-3 text-slate-800 font-semibold text-sm">
                <div className="w-7 h-7 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center flex-shrink-0 font-bold">✓</div>
                <span>Strict Privacy — Your Data Is Kept Confidential</span>
              </li>
            </ul>
          </div>

          {/* Right Column: Dynamic Form */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5" noValidate>
              
              {/* Full Name */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-900 mb-1.5 uppercase tracking-wider">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className={`w-full px-4 py-3.5 rounded-xl bg-white border ${
                    errors.fullName ? 'border-red-500 bg-red-50/50' : 'border-slate-300 focus:border-brand-blue'
                  } focus:ring-4 focus:ring-brand-blue/15 text-sm transition-all`}
                />
                {errors.fullName && (
                  <div className="flex items-center gap-1 text-xs text-red-500 font-semibold mt-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
                  </div>
                )}
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1.5 uppercase tracking-wider">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input 
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. john@example.com"
                  className={`w-full px-4 py-3.5 rounded-xl bg-white border ${
                    errors.email ? 'border-red-500 bg-red-50/50' : 'border-slate-300 focus:border-brand-blue'
                  } focus:ring-4 focus:ring-brand-blue/15 text-sm transition-all`}
                />
                {errors.email && (
                  <div className="flex items-center gap-1 text-xs text-red-500 font-semibold mt-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                  </div>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1.5 uppercase tracking-wider">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input 
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. (555) 000-0000"
                  className={`w-full px-4 py-3.5 rounded-xl bg-white border ${
                    errors.phone ? 'border-red-500 bg-red-50/50' : 'border-slate-300 focus:border-brand-blue'
                  } focus:ring-4 focus:ring-brand-blue/15 text-sm transition-all`}
                />
                {errors.phone && (
                  <div className="flex items-center gap-1 text-xs text-red-500 font-semibold mt-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                  </div>
                )}
              </div>

              {/* Individual or Business */}
              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1.5 uppercase tracking-wider">
                  Individual or Business? <span className="text-red-500">*</span>
                </label>
                <select 
                  value={userType}
                  onChange={(e) => {
                    setUserType(e.target.value);
                    if (e.target.value === 'Business') {
                      setFormData((prev) => ({ ...prev, visaStatus: '' }));
                    }
                  }}
                  className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-300 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 text-sm transition-all"
                >
                  <option value="Individual">Individual</option>
                  <option value="Business">Business</option>
                </select>
              </div>

              {/* Service Interest */}
              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1.5 uppercase tracking-wider">
                  Service Interested In <span className="text-red-500">*</span>
                </label>
                <select 
                  name="serviceInterest"
                  value={formData.serviceInterest}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-300 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 text-sm transition-all font-semibold text-brand-blue"
                >
                  <option value="Job Placement">✔ Job Placement</option>
                  <option value="Recruitment Solutions">Recruitment Solutions</option>
                  <option value="Resume Support">Resume Support</option>
                  <option value="Career Guidance">Career Guidance</option>
                  <option value="Talent Acquisition">Talent Acquisition</option>
                </select>
              </div>

              {/* CONDITIONAL FIELD: Visa Status (ONLY FOR INDIVIDUALS) */}
              <AnimatePresence>
                {userType === 'Individual' && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="sm:col-span-2 overflow-hidden"
                  >
                    <label className="block text-xs font-bold text-slate-900 mb-1.5 uppercase tracking-wider">
                      Current Visa Status <span className="text-red-500">*</span>
                    </label>
                    <select 
                      name="visaStatus"
                      value={formData.visaStatus}
                      onChange={handleChange}
                      className={`w-full px-4 py-3.5 rounded-xl bg-white border ${
                        errors.visaStatus ? 'border-red-500 bg-red-50/50' : 'border-slate-300 focus:border-brand-blue'
                      } focus:ring-4 focus:ring-brand-blue/15 text-sm transition-all`}
                    >
                      <option value="" disabled>-- Select Your Current Status --</option>
                      <option value="F1-OPT">F1-OPT</option>
                      <option value="CPT">CPT</option>
                      <option value="H1B">H1B</option>
                      <option value="Green Card">Green Card</option>
                      <option value="US Citizen">US Citizen</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.visaStatus && (
                      <div className="flex items-center gap-1 text-xs text-red-500 font-semibold mt-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.visaStatus}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Preferred Contact Method */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-900 mb-1.5 uppercase tracking-wider">
                  Preferred Contact Method
                </label>
                <select 
                  name="contactMethod"
                  value={formData.contactMethod}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-300 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 text-sm transition-all"
                >
                  <option value="Phone">Phone</option>
                  <option value="Email">Email</option>
                  <option value="WhatsApp">WhatsApp</option>
                </select>
              </div>

              {/* Requirement Details */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-900 mb-1.5 uppercase tracking-wider">
                  Tell Us About Your Requirement <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <textarea 
                  name="requirement"
                  value={formData.requirement}
                  onChange={handleChange}
                  placeholder="Share any specific roles, skills, target location, or hiring needs..."
                  rows={3}
                  className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-300 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 text-sm transition-all resize-y"
                />
              </div>

              {/* Submit CTA */}
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-blue to-blue-600 text-white font-extrabold text-base shadow-lg hover:shadow-blue-500/40 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
                >
                  <span>Get Started Now</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-slate-500 font-medium mt-3 text-center">
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                  <span>🔒 100% Confidential • No Spam Guarantee • Dedicated Recruiter Assigned in 24 Hours</span>
                </div>
              </div>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
