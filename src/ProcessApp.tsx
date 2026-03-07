import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  Mail, 
  CheckCircle, 
  Truck, 
  FileSearch, 
  Users, 
  ArrowRight,
  ChevronDown
} from 'lucide-react';

const steps = [
  {
    id: 1,
    title: "Submit a Quote",
    preview: "You send us your product specs, images or technical drawings and we acknowledge within 24 hours.",
    description: "You'll immediately receive a confirmation with a dedicated contact assigned to your case. We review every submission manually to ensure we have all the details needed to provide an accurate sourcing feasibility study.",
    icon: <Mail className="w-6 h-6" />,
    communication: "You'll immediately receive a confirmation."
  },
  {
    id: 2,
    title: "Consultation & Review",
    preview: "Your dedicated contact will reach out to walk through your requirements, volumes and timelines.",
    description: "Your dedicated contact will reach out to walk through your requirements, volumes and timelines at a time that suits you. You'll receive a written summary and a clear outline of next steps so you always know exactly where things stand. We ensure your expectations are aligned with manufacturing reality.",
    icon: <Users className="w-6 h-6" />,
    communication: "Expect to hear from your dedicated contact."
  },
  {
    id: 3,
    title: "Factory Matching & Negotiation",
    preview: "We shortlist factories from our exclusive non-public network and share them with you.",
    description: "We shortlist factories from our exclusive non-public network and share them with you before proceeding. You see who we're working with, the prices we've negotiated, and you approve the supplier before any commitment is made. Nothing moves without your sign-off. You're copied on all major negotiation points.",
    icon: <FileSearch className="w-6 h-6" />,
    communication: "We'll be in touch with a shortlist."
  },
  {
    id: 4,
    title: "Sample & Approval",
    preview: "Physical samples are inspected at source and shipped directly to you with a full report.",
    description: "Physical samples are inspected at source and shipped directly to you with a full inspection report. You evaluate the sample yourself and only when you give written approval do we proceed to production. You are fully in control at this stage. We keep you informed of the sample's transit status at every mile.",
    icon: <CheckCircle className="w-6 h-6" />,
    communication: "You'll hear from us when the sample is ready."
  },
  {
    id: 5,
    title: "Production & Quality Control",
    preview: "You receive regular production milestone updates throughout the manufacturing run.",
    description: "You receive regular production milestone updates throughout the manufacturing run. Before anything leaves the factory, we conduct a rigorous pre-shipment inspection and send you the full report with photos and test results for your records. You'll receive a comprehensive data pack before we authorize shipment.",
    icon: <Bell className="w-6 h-6" />,
    communication: "We'll reach out with milestone updates."
  },
  {
    id: 6,
    title: "Freight & Delivery",
    preview: "You receive live shipment tracking from the moment goods leave China.",
    description: "You receive live shipment tracking from the moment goods leave China. We handle all customs clearance and duty payments and keep you updated at every stage. Your goods arrive duty-paid, on time, with full documentation handed over to you. We'll contact you to confirm final delivery.",
    icon: <Truck className="w-6 h-6" />,
    communication: "We'll contact you to confirm final delivery."
  }
];

export default function ProcessApp() {
  const [activeStep, setActiveStep] = useState(1);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleStepClick = (id: number) => {
    setActiveStep(id);
    const element = document.getElementById(`step-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isMenuOpen]);

  return (
    <div className="min-h-screen bg-[#0F172A] text-[#E2E8F0] font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isMenuOpen ? 'bg-[#080c16]' : 'bg-[#0F172A]/95 backdrop-blur-md'} border-b border-[#D4AF37]/20 py-4`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center relative z-[70]">
          <a href="/" className="flex items-center gap-3 no-underline">
            <div className="w-8 h-8 text-[#D4AF37]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                <circle cx="12" cy="12" r="10" strokeOpacity="0.2"/>
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-xl font-bold text-[#D4AF37] tracking-widest">M&D</span>
              <span className="text-[10px] text-[#94A3B8] tracking-[0.2em]">SUPPLY SOLUTIONS</span>
            </div>
          </a>
          
          {/* Desktop Links */}
          <ul className="hidden md:flex gap-10 list-none m-0 p-0">
            <li><a href="/#how-it-works" className="text-sm font-medium uppercase tracking-wider text-[#E2E8F0] hover:text-[#D4AF37] no-underline transition-colors">How It Works</a></li>
            <li><a href="/process.html" className="text-sm font-medium uppercase tracking-wider text-[#D4AF37] no-underline transition-colors">Our Process</a></li>
            <li><a href="/#why-choose-us" className="text-sm font-medium uppercase tracking-wider text-[#E2E8F0] hover:text-[#D4AF37] no-underline transition-colors">Why Choose Us</a></li>
            <li><a href="/#get-a-quote" className="text-sm font-medium uppercase tracking-wider text-[#E2E8F0] hover:text-[#D4AF37] no-underline transition-colors">Get a Quote</a></li>
          </ul>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden flex flex-col gap-1.5 bg-transparent border-none cursor-pointer p-2"
          >
            <motion.span 
              animate={{ rotate: isMenuOpen ? 45 : 0, y: isMenuOpen ? 8 : 0 }}
              className="w-6 h-0.5 bg-[#D4AF37] block"
            />
            <motion.span 
              animate={{ opacity: isMenuOpen ? 0 : 1 }}
              className="w-6 h-0.5 bg-[#D4AF37] block"
            />
            <motion.span 
              animate={{ rotate: isMenuOpen ? -45 : 0, y: isMenuOpen ? -8 : 0 }}
              className="w-6 h-0.5 bg-[#D4AF37] block"
            />
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#080c16] z-[60] flex flex-col items-center justify-center gap-8 md:hidden"
            >
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="flex flex-col items-center gap-8"
              >
                <a href="/#how-it-works" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif text-white no-underline uppercase tracking-widest hover:text-[#D4AF37]">How It Works</a>
                <a href="/process.html" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif text-[#D4AF37] no-underline uppercase tracking-widest">Our Process</a>
                <a href="/#why-choose-us" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif text-white no-underline uppercase tracking-widest hover:text-[#D4AF37]">Why Choose Us</a>
                <a href="/#get-a-quote" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif text-white no-underline uppercase tracking-widest hover:text-[#D4AF37]">Get a Quote</a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
        {/* Reassurance Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#1E293B] border border-[#D4AF37]/30 rounded-2xl p-8 mb-16 text-center shadow-2xl"
        >
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">Full visibility at every stage.</h2>
          <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto">
            You are never left waiting or wondering. We've built our reputation on radical transparency and constant communication.
          </p>
        </motion.div>

        {/* Progress Indicator */}
        <div className="mb-12">
          <div className="flex justify-between mb-2 px-2">
            <span className="text-xs uppercase tracking-widest text-[#94A3B8]">Process Progress</span>
            <span className="text-xs font-bold text-[#D4AF37]">{Math.round((activeStep / steps.length) * 100)}% Complete</span>
          </div>
          <div className="h-1 w-full bg-[#1E293B] rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-[#D4AF37]"
              initial={{ width: 0 }}
              animate={{ width: `${(activeStep / steps.length) * 100}%` }}
              transition={{ type: "spring", stiffness: 50, damping: 20 }}
            />
          </div>
        </div>

        {/* Timeline */}
        <div className="relative space-y-8">
          {/* Vertical Line */}
          <div className="absolute left-[27px] top-8 bottom-8 w-[2px] bg-[#1E293B] hidden md:block" />

          {steps.map((step) => {
            const isActive = activeStep === step.id;
            return (
              <motion.div
                key={step.id}
                id={`step-${step.id}`}
                onClick={() => handleStepClick(step.id)}
                initial={false}
                animate={{ 
                  opacity: isActive ? 1 : 0.3,
                  scale: isActive ? 1 : 0.97,
                }}
                className={`relative group cursor-pointer transition-all duration-500 rounded-2xl p-6 md:p-8 
                  ${isActive ? 'bg-[#1E293B] shadow-2xl border-l-4 border-[#D4AF37] ring-1 ring-[#D4AF37]/20' : 'bg-transparent border-l-4 border-transparent'}
                `}
              >
                <div className="flex gap-6 items-start">
                  {/* Step Number Circle */}
                  <div className={`flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center font-serif text-2xl font-bold transition-all duration-500 z-10
                    ${isActive ? 'bg-[#D4AF37] text-[#0F172A] shadow-[0_0_20px_rgba(212,175,55,0.4)]' : 'bg-[#1E293B] text-[#94A3B8]'}
                  `}>
                    {step.id}
                  </div>

                  <div className="flex-grow">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className={`text-xl md:text-2xl font-serif transition-colors duration-500 ${isActive ? 'text-white font-bold' : 'text-[#94A3B8]'}`}>
                        {step.title}
                      </h3>
                      <div className={`transition-colors duration-500 ${isActive ? 'text-[#D4AF37]' : 'text-[#94A3B8]'}`}>
                        {step.icon}
                      </div>
                    </div>

                    <p className={`text-sm md:text-base mb-4 transition-colors duration-500 ${isActive ? 'text-[#E2E8F0]' : 'text-[#94A3B8]'}`}>
                      {step.preview}
                    </p>

                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 border-t border-white/10 space-y-4">
                            <p className="text-[#94A3B8] leading-relaxed">
                              {step.description}
                            </p>
                            <div className="flex items-center gap-2 text-[#D4AF37] text-sm font-semibold italic">
                              <ArrowRight className="w-4 h-4" />
                              <span>{step.communication}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 text-center space-y-8"
        >
          <div className="h-px w-24 bg-[#D4AF37]/30 mx-auto" />
          <h2 className="font-serif text-3xl text-white">Ready to start your journey?</h2>
          <p className="text-[#94A3B8] max-w-lg mx-auto">
            Experience the peace of mind that comes with a sourcing partner who keeps you in control.
          </p>
          <a 
            href="/#get-a-quote" 
            className="inline-flex items-center gap-3 bg-[#D4AF37] hover:bg-[#F59E0B] text-[#0F172A] px-10 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-xl no-underline"
          >
            Request Your Quote
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-[#080c16] pt-24 pb-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:grid md:grid-cols-3 gap-12 md:gap-16 mb-16">
            <div className="order-1">
              <a href="/" className="flex items-center gap-3 no-underline mb-6">
                <div className="w-8 h-8 text-[#D4AF37]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                    <circle cx="12" cy="12" r="10" strokeOpacity="0.2"/>
                  </svg>
                </div>
                <div className="flex flex-col leading-none">
                  <span className="font-serif text-xl font-bold text-[#D4AF37] tracking-widest">M&D</span>
                  <span className="text-[10px] text-[#94A3B8] tracking-[0.2em]">SUPPLY SOLUTIONS</span>
                </div>
              </a>
              <p className="text-[#94A3B8] max-w-xs">Your trusted partner for global sourcing and logistics excellence. Connecting European businesses with Chinese manufacturing power.</p>
            </div>
            <div className="order-3 md:order-2">
              <h4 className="font-serif text-xl text-white mb-4 md:mb-6">Quick Links</h4>
              <ul className="flex flex-wrap md:flex-col gap-3 md:gap-4 list-none p-0">
                <li><a href="/#how-it-works" className="text-[#94A3B8] hover:text-[#D4AF37] no-underline transition-colors text-sm md:text-base bg-white/5 md:bg-transparent px-3 py-1.5 md:p-0 rounded-md md:rounded-none inline-block">How It Works</a></li>
                <li><a href="/process.html" className="text-[#D4AF37] no-underline transition-colors text-sm md:text-base bg-white/5 md:bg-transparent px-3 py-1.5 md:p-0 rounded-md md:rounded-none inline-block">Our Process</a></li>
                <li><a href="/#why-choose-us" className="text-[#94A3B8] hover:text-[#D4AF37] no-underline transition-colors text-sm md:text-base bg-white/5 md:bg-transparent px-3 py-1.5 md:p-0 rounded-md md:rounded-none inline-block">Why Choose Us</a></li>
                <li><a href="/#get-a-quote" className="text-[#94A3B8] hover:text-[#D4AF37] no-underline transition-colors text-sm md:text-base bg-white/5 md:bg-transparent px-3 py-1.5 md:p-0 rounded-md md:rounded-none inline-block">Get a Quote</a></li>
              </ul>
            </div>
            <div className="order-2 md:order-3">
              <h4 className="font-serif text-xl text-white mb-4 md:mb-6">Contact</h4>
              <ul className="space-y-3 md:space-y-4 list-none p-0">
                <li><a href="mailto:info@mdsupplysolutions.com" className="text-[#94A3B8] hover:text-[#D4AF37] no-underline transition-colors">info@mdsupplysolutions.com</a></li>
                <li><a href="#" className="text-[#94A3B8] hover:text-[#D4AF37] no-underline transition-colors">LinkedIn</a></li>
                <li><a href="/privacy.html" className="text-[#94A3B8] hover:text-[#D4AF37] no-underline transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 text-center text-[#94A3B8] text-sm">
            &copy; 2026 M&D Supply Solutions. All rights reserved.
            <div className="mt-2 text-[10px] opacity-60 leading-relaxed">
              M&D Supply Solutions Limited. Registered in Scotland. Company No. SC593537. Registered office: 46 Colinton Mains Crescent, Edinburgh, EH13 9DD.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
