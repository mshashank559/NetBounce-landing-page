import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          
          {/* Brand Info */}
          <div>
            <div className="mb-4">
              <img src="/assets/logo.svg" alt="NetBounce Placement LLC" className="h-10 w-auto" />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              USA's premier job placement and recruitment agency matching candidates with verified employers and visa-friendly opportunities.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white font-bold text-xs hover:bg-brand-blue transition-all" aria-label="LinkedIn">
                in
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white font-bold text-xs hover:bg-brand-blue transition-all" aria-label="Facebook">
                fb
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white font-bold text-xs hover:bg-brand-blue transition-all" aria-label="YouTube">
                yt
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white font-bold text-xs hover:bg-brand-blue transition-all" aria-label="Twitter">
                x
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-4">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="#services" className="hover:text-brand-blue transition-colors">Job Placement</a></li>
              <li><a href="#services" className="hover:text-brand-blue transition-colors">Recruitment Solutions</a></li>
              <li><a href="#services" className="hover:text-brand-blue transition-colors">Resume Support</a></li>
              <li><a href="#services" className="hover:text-brand-blue transition-colors">Career Guidance</a></li>
              <li><a href="#services" className="hover:text-brand-blue transition-colors">Talent Acquisition</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-4">
              Contact & Location
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-brand-blue flex-shrink-0" />
                <span>Plano, TX & Nationwide USA</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-blue flex-shrink-0" />
                <a href="mailto:hello@netbounceplacement.com" className="hover:text-white transition-colors">hello@netbounceplacement.com</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-blue flex-shrink-0" />
                <a href="tel:+18005550199" className="hover:text-white transition-colors">+1 (800) 555-0199</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-4">
              Stay Updated
            </h4>
            <p className="text-slate-400 text-xs mb-4">
              Subscribe for weekly job market insights and hiring trends.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); }} className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email..." 
                required
                className="w-full px-4 py-2.5 rounded-full bg-white/10 border border-white/15 text-white text-xs focus:outline-none focus:border-brand-blue"
              />
              <button 
                type="submit"
                className="px-5 py-2.5 rounded-full bg-brand-blue text-white font-bold text-xs hover:bg-blue-600 transition-all flex-shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>© 2026 NetBounce Placement LLC. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Cookie Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
