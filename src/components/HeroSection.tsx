import { Calendar, Clock, AlertTriangle, Car, CreditCard, Sparkles, Phone, Mail } from "lucide-react";
import { CLOSURE_NOTICES } from "../data";
import { motion } from "motion/react";

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section 
      id="welcome" 
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-stone-950"
    >
      {/* Background Image with Dark & Emerald Overlay */}
      <div className="absolute inset-0 z-0 select-none">
        <img 
          src="/src/assets/images/orchard_green_dining_room_1782679350465.jpg" 
          alt="Orchard Green Luxurious Dining Room"
          className="w-full h-full object-cover object-center opacity-40 scale-102 filter brightness-90 animate-fade-in"
          referrerPolicy="no-referrer"
        />
        {/* Radial and Linear Gradients to make text highly legible */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-stone-950/80" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-stone-950/50 to-stone-950" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
        {/* Left Column: Title & Subtitle */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-deep/60 border border-emerald-gold/30 text-emerald-gold backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-emerald-gold animate-pulse" />
            <span className="text-[10px] md:text-xs font-semibold uppercase tracking-widest">
              Award-Winning American-Mediterranean Fine Dining
            </span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
            Orchard Green: <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-gold via-emerald-gold-light to-white">
              Fine Dining Cuisine
            </span>
          </h1>

          <p className="text-stone-300 text-sm md:text-base leading-relaxed max-w-2xl font-light">
            Premier fine dining in Iowa City, featuring gourmet classics and innovative 
            American-Mediterranean cuisine, masterfully created by Owner and Executive Chef <strong>Bryan Herzic</strong>.
          </p>

          {/* Quick Info Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-stone-900/60 border border-stone-800/80 backdrop-blur-sm">
              <Car className="w-5 h-5 text-emerald-gold shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-stone-200 uppercase tracking-wider">Complimentary Valet</h4>
                <p className="text-xs text-stone-400 mt-0.5">Professional valet services available everyday!</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-stone-900/60 border border-stone-800/80 backdrop-blur-sm">
              <CreditCard className="w-5 h-5 text-emerald-gold shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-stone-200 uppercase tracking-wider">Gift Card Policy</h4>
                <p className="text-xs text-stone-400 mt-0.5">We do not accept Iowa City Downtown District or Visa gift cards. Contact us directly to purchase official gift cards.</p>
              </div>
            </div>
          </div>

          {/* Booking call-to-actions */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button 
              onClick={onOpenBooking}
              className="py-3.5 px-8 rounded-full bg-emerald-gold text-stone-950 font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-stone-950 hover:scale-103 shadow-lg hover:shadow-emerald-gold/10 transition-all duration-300 cursor-pointer"
            >
              Book Table Online
            </button>
            <a 
              href="mailto:orchardgreenrestaurant@gmail.com"
              className="py-3.5 px-6 rounded-full border border-stone-700 hover:border-emerald-gold bg-stone-900/40 text-stone-200 hover:text-white font-bold text-xs uppercase tracking-widest transition-all duration-300"
            >
              Email Party Inquiry
            </a>
          </div>

          <div className="pt-2 text-xs text-stone-400 flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-emerald-gold" />
              319-354-1642
            </span>
            <span className="hidden sm:inline text-stone-700">•</span>
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-emerald-gold" />
              orchardgreenrestaurant@gmail.com
            </span>
          </div>
        </div>

        {/* Right Column: Operating Hours & Event Closures Panel */}
        <div className="lg:col-span-5 space-y-6">
          {/* Operating Hours Card */}
          <div className="p-6 md:p-8 rounded-2xl bg-stone-900/95 border border-emerald-gold/20 shadow-2xl backdrop-blur-md relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-deep/10 rounded-full filter blur-xl" />
            
            <div className="flex items-center gap-2 border-b border-stone-800 pb-4 mb-4">
              <Clock className="w-5 h-5 text-emerald-gold" />
              <h3 className="font-serif text-xl font-bold text-white">Operating Hours</h3>
            </div>

            <div className="space-y-4">
              {/* Lounge Hours */}
              <div>
                <h4 className="text-xs uppercase tracking-widest text-emerald-gold font-bold mb-1">Downstairs Lounge</h4>
                <div className="grid grid-cols-2 text-xs text-stone-300 gap-2">
                  <span>Sunday - Thursday:</span>
                  <span className="text-right font-medium text-white">3:00 PM - 9:00 PM</span>
                  <span>Friday & Saturday:</span>
                  <span className="text-right font-medium text-white">3:00 PM - 10:00 PM</span>
                </div>
              </div>

              {/* Dining Room Hours */}
              <div>
                <h4 className="text-xs uppercase tracking-widest text-emerald-gold font-bold mb-1">Main Dining Room</h4>
                <div className="grid grid-cols-2 text-xs text-stone-300 gap-2">
                  <span>Sunday - Thursday:</span>
                  <span className="text-right font-medium text-white">5:00 PM - 9:00 PM</span>
                  <span>Friday & Saturday:</span>
                  <span className="text-right font-medium text-white">5:00 PM - 10:00 PM</span>
                </div>
              </div>

              {/* Last Seating note */}
              <div className="pt-2 border-t border-stone-800/80 text-[11px] text-stone-400 italic">
                <p>Last Seating Reservations: <br />
                  Sunday - Thursday at <strong>8:45 PM</strong> | Friday & Saturday at <strong>9:45 PM</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Closure / Private Events Notices */}
          <div className="p-5 md:p-6 rounded-2xl bg-stone-950/90 border border-red-950/50 shadow-2xl backdrop-blur-md">
            <div className="flex items-center gap-2 border-b border-stone-900 pb-3 mb-3 text-red-400">
              <AlertTriangle className="w-4.5 h-4.5" />
              <h3 className="font-sans text-xs uppercase tracking-widest font-bold">Upcoming Private Event Closures</h3>
            </div>

            <div className="space-y-2.5">
              {CLOSURE_NOTICES.map((notice, idx) => (
                <div 
                  key={idx} 
                  className="p-3 rounded-lg bg-stone-900/60 border border-stone-800 flex items-center justify-between text-xs transition-colors duration-200 hover:bg-stone-900"
                >
                  <div>
                    <span className="font-semibold text-white block">{notice.date}</span>
                    <span className="text-stone-400 block text-[10px] mt-0.5">Due to booked private celebration</span>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-red-950/40 text-red-400 font-bold border border-red-900/30 text-[10px] uppercase">
                    {notice.facility} Closed
                  </span>
                </div>
              ))}
            </div>

            <p className="text-[10px] text-stone-500 mt-3 text-center">
              Interested in hosting your own private celebration? Check our weddings & private events section below.
            </p>
          </div>
        </div>
      </div>
      
      {/* Decorative Elegant Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="text-[9px] uppercase tracking-widest text-stone-400 font-mono">Scroll to explore</span>
        <div className="w-1.5 h-6 rounded-full bg-stone-800 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-2 bg-emerald-gold rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
