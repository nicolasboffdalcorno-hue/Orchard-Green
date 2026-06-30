import { Mail, Shield, Award, Users, Compass, CalendarCheck } from "lucide-react";
import { EVENTS } from "../data";

export default function EventsSection() {
  return (
    <section id="events" className="py-24 bg-stone-50 text-stone-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-emerald-deep font-bold font-mono">
            Unforgettable Celebrations
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-stone-950 mt-1">
            Weddings & Private Events
          </h2>
          <div className="h-1 w-20 bg-emerald-deep mx-auto mt-4" />
          <p className="text-stone-600 text-sm mt-3 font-light">
            Orchard Green offers a breathtaking backdrop for wedding receptions, rehearsal dinners, corporate events, and milestone celebrations in Iowa City.
          </p>
        </div>

        {/* Configurations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {EVENTS.map((event, idx) => (
            <div 
              key={event.id}
              className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Photo Gallery slot with lazy loading */}
                <div className="relative aspect-4/5 overflow-hidden bg-stone-100 border-b border-stone-100">
                  <img 
                    src={event.images[0]} 
                    alt={event.title}
                    className="w-full h-full object-cover object-center filter hover:brightness-105 transition-all duration-500"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-transparent" />
                  
                  {/* Subtle capacity tag */}
                  <div className="absolute bottom-4 left-4 bg-stone-900/90 backdrop-blur text-white text-[10px] uppercase font-mono tracking-widest px-3 py-1.5 rounded-full font-bold">
                    {event.id === "full-venue" ? "Up to 150 guests" : event.id === "private-lounge" ? "Up to 60 guests" : "Up to 30 guests"}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 space-y-3">
                  <span className="text-[10px] uppercase tracking-widest font-mono text-emerald-deep font-bold">
                    {event.subtitle}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-stone-900">
                    {event.title}
                  </h3>
                  <p className="text-stone-600 text-xs md:text-sm leading-relaxed font-light">
                    {event.description}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <a 
                  href="mailto:orchardgreenrestaurant@gmail.com?subject=Private%20Event%20Inquiry%20-%20Orchard%20Green"
                  className="w-full py-2.5 px-4 rounded-lg bg-stone-900 hover:bg-emerald-deep text-white hover:text-white font-semibold text-xs uppercase tracking-widest text-center block transition-all"
                >
                  Request Proposal
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Points Panel */}
        <div className="mt-16 p-6 md:p-8 rounded-2xl bg-stone-900 text-white border border-emerald-gold/20 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-deep/10 rounded-full filter blur-xl" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-deep text-emerald-gold flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-semibold text-white">Bespoke Guest Experience</h4>
                <p className="text-xs text-stone-400 mt-1 font-light leading-relaxed">
                  Tailored setup, tablescapes, customized floral elements, and custom floor planning for every venue reservation.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-deep text-emerald-gold flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-semibold text-white">Curated Custom Tasting Menus</h4>
                <p className="text-xs text-stone-400 mt-1 font-light leading-relaxed">
                  Executive Chef Bryan Herzic designs bespoke multi-course menus that sync perfectly with your party's palate.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-deep text-emerald-gold flex items-center justify-center shrink-0">
                <CalendarCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-semibold text-white">Full Event Coordination</h4>
                <p className="text-xs text-stone-400 mt-1 font-light leading-relaxed">
                  Our professional managers partner with your decorators and coordinators to direct a flawless service.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-stone-800 text-center text-xs text-stone-400">
            For booking rates, structural capabilities, or physical tours, contact our event team directly at:{" "}
            <a 
              href="mailto:orchardgreenrestaurant@gmail.com"
              className="text-emerald-gold font-semibold underline hover:text-emerald-gold-light transition-colors"
            >
              orchardgreenrestaurant@gmail.com
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
