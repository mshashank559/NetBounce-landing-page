import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, Lock, AlertCircle, Award, Star, GraduationCap, Briefcase, CheckCircle2 } from 'lucide-react';
import SkyBackground from './SkyBackground';
import confetti from 'canvas-confetti';

export default function HeroSection({ onFormSubmit }) {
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
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Full Name is required.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Valid Email Address is required.';
    }
    const phoneRegex = /^[\d\s\+\-\(\)]{7,20}$/;
    if (!phoneRegex.test(formData.phone.trim())) {
      newErrors.phone = 'Valid Phone Number is required.';
    }
    if (userType === 'Individual' && !formData.visaStatus) {
      newErrors.visaStatus = 'Please select your current visa status.';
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
      setIsSubmitting(true);
      
      // Celebrate with Confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.55 }
      });

      setTimeout(() => {
        setIsSubmitting(false);
        if (onFormSubmit) {
          onFormSubmit({ ...formData, userType });
        }
      }, 700);
    }
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center justify-center">
      {/* Cinematic 3D Moving Sky Background */}
      <SkyBackground />

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        
        {/* Asymmetrical Masterpiece Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center max-w-6xl mx-auto">
          
          {/* Left Column: Editorial Headline & Floating Visual Badges */}
          <div className="lg:col-span-6 text-left text-white relative">
            
            {/* Top Badge Pill */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold text-xs uppercase tracking-widest shadow-md mb-5"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: '8s' }} />
              <span>USA's #1 Preferred Placement Agency</span>
            </motion.div>

            {/* Dominant Editorial Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-tight text-white mb-6 text-glow"
            >
              Your Dream Job Starts Here. <span className="text-white underline decoration-brand-blue/60 decoration-wavy">Get Placed Faster</span> With NetBounce.
            </motion.h1>

            {/* Supporting Paragraph */}
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-lg text-white/95 leading-relaxed font-medium mb-8 max-w-lg text-glow"
            >
              Connecting OPT, CPT, H1B candidates, Green Card holders, US Citizens & corporate recruiters with top-tier hiring opportunities across North America.
            </motion.p>

            {/* Floating Graduate & Candidate Visual Cards */}
            <div className="space-y-4 mb-8">
              
              {/* Graduate Visual Pill 1 */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="glass-card-dark rounded-2xl p-3.5 max-w-md animate-float-slow hidden sm:flex items-center gap-3.5 border border-white/30 shadow-xl"
              >
                <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-brand-blue to-blue-400 text-white font-extrabold flex items-center justify-center text-lg flex-shrink-0 shadow-lg border-2 border-white">
                  🎓
                </div>
                <div>
                  <div className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5" /> F1-OPT / CPT Graduate Specialist
                  </div>
                  <div className="text-sm font-extrabold text-white">Anu • Software Engineer</div>
                  <div className="text-xs text-white/80">Placed at Fortune 500 firm in 22 days</div>
                </div>
              </motion.div>

              {/* Candidate Visual Pill 2 */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="glass-card-dark rounded-2xl p-3.5 max-w-md animate-float-reverse hidden sm:flex items-center gap-3.5 border border-white/30 shadow-xl"
              >
                <div className="w-11 h-11 rounded-full bg-slate-900 text-white font-extrabold flex items-center justify-center text-sm flex-shrink-0 shadow-lg border-2 border-white">
                  R
                </div>
                <div>
                  <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Direct Employer Placement
                  </div>
                  <div className="text-sm font-extrabold text-white">Rajesh Kumar • Data Engineer</div>
                  <div className="text-xs text-white/80">H1B Sponsorship Verified & Approved</div>
                </div>
              </motion.div>

            </div>

            {/* Trust Rating Bar */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="pt-6 border-t border-white/25 flex flex-wrap items-center gap-6"
            >
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full bg-brand-blue border-2 border-white flex items-center justify-center font-bold text-white text-xs shadow-md">A</div>
                <div className="w-10 h-10 rounded-full bg-slate-900 border-2 border-white flex items-center justify-center font-bold text-white text-xs shadow-md">R</div>
                <div className="w-10 h-10 rounded-full bg-amber-400 border-2 border-white flex items-center justify-center font-bold text-slate-950 text-xs shadow-md">S</div>
                <div className="w-10 h-10 rounded-full bg-blue-900 border-2 border-white flex items-center justify-center font-bold text-white text-xs shadow-md">M</div>
              </div>

              <div>
                <div className="flex items-center gap-1 text-amber-300 font-bold text-xs">
                  <Star className="w-3.5 h-3.5 fill-amber-300" />
                  <Star className="w-3.5 h-3.5 fill-amber-300" />
                  <Star className="w-3.5 h-3.5 fill-amber-300" />
                  <Star className="w-3.5 h-3.5 fill-amber-300" />
                  <Star className="w-3.5 h-3.5 fill-amber-300" />
                  <span className="ml-1 text-white">4.9 / 5.0 Rating</span>
                </div>
                <p className="text-xs text-white/90 font-medium">Over <strong>1,500+ Candidates Placed</strong> across Fortune 500 network</p>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Centerpiece Lead Generation Glass Card with Gentle Floating Motion */}
          <div className="lg:col-span-6 relative">
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                y: [0, -6, 0]
              }}
              transition={{
                y: {
                  duration: 6,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut"
                },
                opacity: { duration: 0.8, delay: 0.2 },
                scale: { duration: 0.8, delay: 0.2 }
              }}
              className="bg-white/95 backdrop-blur-2xl border border-white/80 rounded-3xl p-6 sm:p-8 shadow-2xl relative z-20 text-slate-900 hover:shadow-blue-900/30 transition-all duration-300"
            >
              
              {/* Form Title Header */}
              <div className="mb-5 border-b border-slate-200 pb-3.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue/10 text-brand-blue font-extrabold text-[11px] uppercase tracking-wider mb-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-blue" /> Direct Lead Application
                </span>
                <h3 className="font-heading font-black text-2xl text-slate-900">
                  Connect With A Dedicated Recruiter
                </h3>
              </div>

              {/* Form Element */}
              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4" noValidate>
                
                {/* Full Name */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1 uppercase tracking-wider">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. John Doe"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border ${
                      errors.fullName ? 'border-red-500 bg-red-50/50' : 'border-slate-300 focus:border-brand-blue'
                    } focus:ring-4 focus:ring-brand-blue/15 text-sm transition-all`}
                  />
                  {errors.fullName && (
                    <div className="flex items-center gap-1 text-[11px] text-red-500 font-semibold mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.fullName}
                    </div>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1 uppercase tracking-wider">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border ${
                      errors.email ? 'border-red-500 bg-red-50/50' : 'border-slate-300 focus:border-brand-blue'
                    } focus:ring-4 focus:ring-brand-blue/15 text-sm transition-all`}
                  />
                  {errors.email && (
                    <div className="flex items-center gap-1 text-[11px] text-red-500 font-semibold mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.email}
                    </div>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1 uppercase tracking-wider">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(555) 000-0000"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border ${
                      errors.phone ? 'border-red-500 bg-red-50/50' : 'border-slate-300 focus:border-brand-blue'
                    } focus:ring-4 focus:ring-brand-blue/15 text-sm transition-all`}
                  />
                  {errors.phone && (
                    <div className="flex items-center gap-1 text-[11px] text-red-500 font-semibold mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.phone}
                    </div>
                  )}
                </div>

                {/* Individual or Business */}
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1 uppercase tracking-wider">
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
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 text-sm transition-all font-semibold"
                  >
                    <option value="Individual">Individual</option>
                    <option value="Business">Business</option>
                  </select>
                </div>

                {/* Service Interest */}
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1 uppercase tracking-wider">
                    Service Interested In <span className="text-red-500">*</span>
                  </label>
                  <select 
                    name="serviceInterest"
                    value={formData.serviceInterest}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 text-sm transition-all font-bold text-brand-blue"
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
                      <label className="block text-xs font-bold text-slate-900 mb-1 uppercase tracking-wider">
                        Current Visa Status <span className="text-red-500">*</span>
                      </label>
                      <select 
                        name="visaStatus"
                        value={formData.visaStatus}
                        onChange={handleChange}
                        className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border ${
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
                        <div className="flex items-center gap-1 text-[11px] text-red-500 font-semibold mt-1">
                          <AlertCircle className="w-3 h-3" /> {errors.visaStatus}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Preferred Contact Method */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1 uppercase tracking-wider">
                    Preferred Contact Method
                  </label>
                  <select 
                    name="contactMethod"
                    value={formData.contactMethod}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 text-sm transition-all"
                  >
                    <option value="Phone">Phone</option>
                    <option value="Email">Email</option>
                    <option value="WhatsApp">WhatsApp</option>
                  </select>
                </div>

                {/* Requirement Details */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1 uppercase tracking-wider">
                    Tell Us About Your Requirement <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <textarea 
                    name="requirement"
                    value={formData.requirement}
                    onChange={handleChange}
                    placeholder="Share target roles, skills, or hiring timeline..."
                    rows={2}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 text-sm transition-all resize-y"
                  />
                </div>

                {/* Submit CTA Button */}
                <div className="sm:col-span-2 mt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-blue to-blue-600 text-white font-black text-base shadow-glow hover:shadow-blue-500/50 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 animate-pulse-glow"
                  >
                    {isSubmitting ? (
                      <span>Submitting Details...</span>
                    ) : (
                      <>
                        <span>Get Started Now</span>
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 font-medium mt-3 text-center">
                    <Lock className="w-3 h-3 text-slate-400" />
                    <span>🔒 100% Confidential • Dedicated Recruiter Assigned in 24 Hours</span>
                  </div>
                </div>

              </form>

            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
